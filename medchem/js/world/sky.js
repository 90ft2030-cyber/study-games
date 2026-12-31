import * as THREE from "../../vendor/three/build/three.module.js";
import { ATMOS, lerp, clamp, smooth, rng } from "./util.js";
const K = (e, z, m, h, g, s, i, a, ai, disc = 1) => ({ e, z, m, h, g, s, i, a, ai, disc });
const EVE = [
  K(-20, [35e-4, 75e-4, 0.024], [8e-3, 0.02, 0.055], [0.022, 0.048, 0.095], [0.1, 0.13, 0.19], [0.55, 0.7, 1], 1.25, [0.1, 0.17, 0.34], 1),
  K(-9, [8e-3, 0.016, 0.055], [0.03, 0.045, 0.13], [0.15, 0.115, 0.19], [0.3, 0.15, 0.12], [0.62, 0.66, 1], 0.9, [0.15, 0.19, 0.38], 1),
  K(-2, [0.024, 0.042, 0.15], [0.1, 0.09, 0.23], [0.46, 0.18, 0.13], [0.85, 0.25, 0.06], [1, 0.48, 0.28], 1.2, [0.3, 0.28, 0.44], 1),
  K(4, [0.045, 0.085, 0.26], [0.15, 0.125, 0.29], [0.5, 0.19, 0.105], [1.25, 0.36, 0.055], [1, 0.47, 0.18], 3.5, [0.2, 0.215, 0.38], 1),
  K(13, [0.05, 0.15, 0.42], [0.18, 0.32, 0.55], [0.55, 0.5, 0.46], [0.95, 0.52, 0.2], [1, 0.74, 0.48], 3.7, [0.42, 0.47, 0.58], 1),
  K(30, [0.03, 0.135, 0.43], [0.1, 0.31, 0.63], [0.33, 0.55, 0.75], [0.42, 0.38, 0.28], [1, 0.9, 0.72], 4.1, [0.36, 0.47, 0.64], 1),
  K(60, [0.024, 0.12, 0.41], [0.085, 0.29, 0.63], [0.3, 0.55, 0.78], [0.3, 0.3, 0.26], [1, 0.94, 0.82], 4.3, [0.36, 0.49, 0.67], 1)
];
const DAWN = EVE.map((k) => ({ ...k }));
Object.assign(DAWN[2], { z: [0.04, 0.075, 0.19], m: [0.18, 0.18, 0.33], h: [0.5, 0.25, 0.26], g: [0.8, 0.3, 0.14], s: [1, 0.6, 0.46] });
Object.assign(DAWN[3], { z: [0.055, 0.13, 0.33], m: [0.17, 0.2, 0.4], h: [0.46, 0.255, 0.25], g: [0.92, 0.36, 0.15], s: [1, 0.6, 0.36], a: [0.24, 0.27, 0.43] });
Object.assign(DAWN[4], { h: [0.56, 0.54, 0.55], g: [0.85, 0.56, 0.33], s: [1, 0.8, 0.6] });
const mix3 = (a, b, t, c) => c.setRGB(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t));
const SUNRISE = 6.5, SUNSET = 17.25;
export const FIXED = { dawn: 7, day: 10.6, sunset: 16.78, night: 21.2 };
export class Sky {
  constructor(U, bin, tex, scene) {
    this.U = U;
    this.keyI = 1;
    this.ambI = 1;
    this.night = 0;
    const dome = new THREE.Mesh(bin.add(new THREE.IcosahedronGeometry(1, 3)), bin.add(new THREE.ShaderMaterial({
      uniforms: { ...U, tCloud: { value: tex.cloud } },
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*900.,1.); gl_Position=p.xyww; }`,
      fragmentShader: `${ATMOS} varying vec3 vD; uniform sampler2D tCloud; uniform float uDisc;
      void main(){ vec3 d=normalize(vD); vec3 c=skyBase(d); float mu=dot(d,uSunDir);
        // sun disc with limb falloff (the moon is a separate sprite)
        float day=1.-uNight; c+=uGlow*day*uDisc*(smoothstep(.99955,.99985,mu)*9.+pow(max(mu,0.),2600.)*1.6);
        if(d.y>.0){ vec2 uv=d.xz/(d.y+.13); vec2 w=vec2(uTime*.0032,uTime*.0011);
          float hi=texture2D(tCloud,uv*.055+w*.6).g; float hi2=texture2D(tCloud,uv*.021+w*.25+.3).g;
          float ci=smoothstep(.45,1.15,hi*.65+hi2*.6+uCover*.35)*smoothstep(.0,.16,d.y);
          float lo=texture2D(tCloud,uv*.10+w).r, lo2=texture2D(tCloud,uv*.21-w*.7+.5).b; float den=lo+lo2*.35;
          float th=mix(1.32,.28,clamp(uCover,0.,1.)); float cu=smoothstep(th,th+.42,den)*smoothstep(.02,.22,d.y);
          float lit=texture2D(tCloud,uv*.10+w+uKeyDir.xz*.02).r; float shade=clamp(.62+(lo-lit)*2.2,.2,1.25);
          vec3 sun=uSunCol*(.35+.75*pow(max(mu,0.),6.))+uGlow*.25*pow(max(mu,0.),4.); vec3 amb=mix(uMid,uAmb,.6);
          vec3 cc=amb*.75+sun*.30; c=mix(c,cc+c*.25,ci*.42*(1.-uCover*.5));
          vec3 cl=amb*mix(1.15,.55,uCover)+sun*shade*mix(.42,.10,uCover); c=mix(c,cl+uFlash*vec3(.7,.75,.9),cu*mix(.72,.93,uCover)); }
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })));
    dome.frustumCulled = false;
    dome.renderOrder = 5;
    scene.add(dome);
    this.dome = dome;
    const r = rng(11), n = 950, p = new Float32Array(n * 3), a = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const y = Math.pow(r(), 1.25) * 0.98 + 0.015, t = r() * 6.283, q2 = Math.sqrt(1 - y * y);
      p.set([q2 * Math.cos(t), y, q2 * Math.sin(t)], i * 3);
      const b = Math.pow(r(), 5), h = r();
      a.set([h > 0.7 ? 1 : 0.78, 0.86, h > 0.7 ? 0.82 : 1, 0.8 + b * 2.4], i * 4);
    }
    const sg = bin.add(new THREE.BufferGeometry());
    sg.setAttribute("position", new THREE.BufferAttribute(p, 3));
    sg.setAttribute("a", new THREE.BufferAttribute(a, 4));
    this.stars = new THREE.Points(sg, bin.add(new THREE.ShaderMaterial({
      uniforms: { ...U, uPx: { value: 2 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 a; uniform float uTime,uPx,uNight,uCover; varying vec4 v; void main(){ float h=fract(sin(dot(position.xy,vec2(91.7,37.3)))*4375.5);
        float tw=.65+.35*sin(uTime*(1.2+3.*h)+h*40.); v=vec4(a.rgb,tw*smoothstep(.5,1.,uNight)*(1.-uCover*.9)*smoothstep(.01,.18,position.y)*min(1.,a.w*.62));
        vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*900.,1.); gl_Position=q.xyww; gl_PointSize=uPx*(.7+a.w*.75); }`,
      fragmentShader: `varying vec4 v; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=dot(p,p); gl_FragColor=vec4(v.rgb*1.5,v.a*exp(-d*4.)*smoothstep(1.,.6,d)); 
        #include <colorspace_fragment>
      }`
    })));
    this.stars.frustumCulled = false;
    this.stars.renderOrder = 6;
    scene.add(this.stars);
    this.moon = new THREE.Mesh(bin.add(new THREE.PlaneGeometry(1, 1)), bin.add(new THREE.ShaderMaterial({
      uniforms: { ...U, tMoon: { value: tex.moon } },
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `${ATMOS} varying vec2 vU; void main(){ vU=uv*2.-1.; vec3 f=uSunDir; vec3 r=normalize(cross(vec3(0.,1.,0.),-f)); vec3 u=cross(-f,r); vec3 p=f*800.+(r*vU.x+u*vU.y)*200.;
        vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(p,1.); gl_Position=q.xyww; }`,
      fragmentShader: `${ATMOS} varying vec2 vU; uniform sampler2D tMoon; void main(){ float r=length(vU); vec2 m=vU/.135; float on=smoothstep(.35,.9,uNight)*(1.-uCover*.55);
        vec4 t=dot(m,m)<1.05?texture2D(tMoon,m*.5+.5):vec4(0.); vec3 c=pow(t.rgb,vec3(2.2))*vec3(1.05,1.,.92)*2.1*t.a; float a=t.a;
        c+=vec3(.42,.52,.72)*(.34*exp(-max(r-.13,0.)*13.)+.07*exp(-r*3.8)*smoothstep(1.,.6,r))*(1.-a*.9); gl_FragColor=vec4(c*on,a*on);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })));
    this.moon.frustumCulled = false;
    this.moon.renderOrder = 7;
    this.moon.layers.enable(1);
    scene.add(this.moon);
    const c = 34, g = bin.add(new THREE.InstancedBufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = new Float32Array(c * 4), B = new Float32Array(c * 4), q = rng(23);
    const rows = [...Array(c).keys()].map((i) => ({ az: (i + q() * 0.85) / c * 6.283, d: i % 3 === 0 ? 0.55 : i % 3 === 1 ? 0.8 : 1, s: q() })).sort((x, y) => y.d - x.d);
    rows.forEach((o, i) => {
      A.set([o.az, o.d, 0.1 + 0.17 * o.s, -0.014 + q() * 0.012], i * 4);
      B.set([i % 6, q() > 0.5 ? 1 : -1, 0.8 + q() * 0.55, q()], i * 4);
    });
    g.setAttribute("a", new THREE.InstancedBufferAttribute(A, 4));
    g.setAttribute("b", new THREE.InstancedBufferAttribute(B, 4));
    g.instanceCount = c;
    this.cum = new THREE.Mesh(g, bin.add(new THREE.ShaderMaterial({
      uniforms: { ...U, tCum: { value: tex.cumulus }, tCloud: { value: tex.cloud } },
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      side: THREE.DoubleSide,
      vertexShader: `${ATMOS} attribute vec4 a,b; varying vec2 vU,vL; varying vec3 vD,vK; varying float vF; void main(){
        float az=a.x+uTime*.00042*(1.6-a.y); vec3 f=vec3(sin(az),0.,-cos(az)); vec3 r=vec3(-f.z,0.,f.x); float w=a.z*2.;
        vec3 p=f+r*position.x*w; p.y=a.w+position.y*w*.5*b.z; vD=p; vL=vec2(position.x+.5,position.y);
        vec2 cell=vec2(mod(b.x,2.),floor(b.x/2.)); vec2 q=vec2(position.x*b.y+.5,position.y); vU=(cell+vec2(q.x,1.-q.y))/vec2(2.,3.); vU.y=1.-vU.y;
        vK=vec3(dot(uKeyDir,r)*b.y,uKeyDir.y,dot(uKeyDir,f)); vF=a.y; vec4 g=projectionMatrix*mat4(mat3(viewMatrix))*vec4(p*850.,1.); gl_Position=g.xyww; }`,
      fragmentShader: `${ATMOS} varying vec2 vU,vL; varying vec3 vD,vK; varying float vF; uniform sampler2D tCum,tCloud; void main(){
        vec2 n=texture2D(tCloud,vL*vec2(.5,.25)+vF+uTime*.004).rb-.5; vec4 t=texture2D(tCum,vU+n*vec2(.010,.007)*vL.y); float a=t.a*smoothstep(0.,.10,vL.y); if(a<.004)discard;
        vec3 d=normalize(vD); float mu=max(dot(d,uSunDir),0.);
        float l=t.r*max(vK.x,0.)+t.g*max(-vK.x,0.)+t.b*max(vK.y,0.)*1.1+max(-vK.z,0.)*.62*(.5+.5*t.b);
        vec3 c=mix(uMid,uAmb,.55)*(.34+.62*t.b)+uSunCol*l*.34;
        c+=(uSunCol*.30+uGlow*.55)*pow(mu,7.)*pow(1.-t.a*.93,1.4)*2.2; c*=mix(1.,.55,uCover*uCover); c+=uFlash*vec3(.8,.85,1.)*t.b*1.6;
        float hz=exp(-max(d.y,0.)*mix(17.,8.,vF)); c=mix(c,skyBase(d),clamp(hz*.72+.16*vF,0.,.94)); a*=.96; gl_FragColor=vec4(c*a,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })));
    this.cum.frustumCulled = false;
    this.cum.renderOrder = 8;
    this.cum.layers.enable(1);
    scene.add(this.cum);
    this.sun = new THREE.Vector3();
    this.tmp = [new THREE.Color(), new THREE.Color()];
  }
  // hour: 0..24 local time; w: weather {cover,dark}
  set(hour, w) {
    const U = this.U, day = (hour - SUNRISE) / (SUNSET - SUNRISE);
    let el, th;
    if (day >= 0 && day <= 1) {
      th = Math.PI * day;
      el = Math.sin(th) * 47;
    } else {
      const nl = 24 - (SUNSET - SUNRISE), t2 = hour > SUNSET ? hour - SUNSET : hour + 24 - SUNSET;
      el = -Math.sin(Math.PI * t2 / nl) * 48;
      th = day < 0 ? 0 : Math.PI;
    }
    const am = hour > 2 && hour < 12, T = am ? DAWN : EVE;
    let i = 0;
    while (i < T.length - 2 && el > T[i + 1].e) i++;
    const t = clamp((el - T[i].e) / (T[i + 1].e - T[i].e)), a = T[i], b = T[i + 1];
    mix3(a.z, b.z, t, U.uZenith.value);
    mix3(a.m, b.m, t, U.uMid.value);
    mix3(a.h, b.h, t, U.uHorizon.value);
    mix3(a.g, b.g, t, U.uGlow.value);
    mix3(a.s, b.s, t, U.uSunCol.value);
    mix3(a.a, b.a, t, U.uAmb.value);
    let ki = lerp(a.i, b.i, t);
    const night = smooth(-3.5, -9, el);
    this.ambI = lerp(a.ai, b.ai, t);
    const d = this.sun, e = el * Math.PI / 180, side = am ? 1 : -1, low = 1 - smooth(4, 34, el);
    if (night < 0.5) {
      const x = am ? lerp(0.62, 0.15, low) : lerp(-0.62, -0.15, low), z = lerp(0.42, -0.95, low);
      const l = Math.hypot(x, z);
      d.set(x / l * Math.cos(e), Math.sin(e), z / l * Math.cos(e));
      ki *= smooth(-5, 1, el) * 0.9 + 0.1;
    } else {
      const m = (hour + 24 - SUNSET) % 24 / 13.25, ax = lerp(0.3, -0.3, m);
      const me = 0.085 + 0.055 * Math.sin(Math.PI * m);
      d.set(Math.sin(ax) * Math.cos(me), Math.sin(me), -Math.cos(ax) * Math.cos(me));
      ki *= smooth(-3.5, -12, el);
    }
    U.uSunDir.value.copy(d).normalize();
    const k = U.uKeyDir.value.copy(d);
    k.y = Math.max(k.y + (night > 0.5 ? 0.55 : 0.1), 0.24);
    if (night > 0.5) {
      k.x -= 0.35;
    }
    k.normalize();
    U.uNight.value = night;
    this.night = night;
    this.el = el;
    void side;
    const c = w.cover, dk = 1 - w.dark * 0.74, gr = this.tmp[0], base = lerp(0.4, 0.012, night) * (smooth(-8, 10, el) * 0.8 + 0.2 * (1 - night));
    gr.setRGB(base * 0.8, base * 0.93, base * 1.06);
    const g = clamp((c - 0.35) / 0.55);
    U.uZenith.value.lerp(gr, g * 0.86).multiplyScalar(dk);
    U.uMid.value.lerp(gr, g * 0.84).multiplyScalar(lerp(1, dk, 0.9));
    this.tmp[1].copy(gr).multiplyScalar(1.45);
    U.uHorizon.value.lerp(this.tmp[1], g * 0.72).multiplyScalar(lerp(1, dk, 0.92));
    U.uGlow.value.multiplyScalar(1 - g * 0.88);
    this.tmp[1].copy(gr).multiplyScalar(1.3);
    U.uAmb.value.lerp(this.tmp[1], g * 0.5).multiplyScalar(lerp(1, dk, 0.6));
    ki *= 1 - g * 0.8;
    U.uDisc.value = 1 - g * 0.97;
    U.uCover.value = c;
    this.keyI = ki;
    U.uSunCol.value.multiplyScalar(ki);
    U.uDeep.value.setRGB(4e-3, 0.026, 0.042).lerp(U.uZenith.value, 0.1).multiplyScalar(lerp(1, 0.28, night));
    U.uTeal.value.setRGB(0.01, 0.155, 0.165).multiplyScalar(clamp(0.1 + ki * 0.27, 0.05, 1.1));
    U.uHazeD.value = 1 / lerp(lerp(620, 430, low), 250, clamp(w.dark * 0.9 + g * 0.25));
  }
  resize(dpr) {
    this.stars.material.uniforms.uPx.value = 2.2 * dpr;
  }
}
