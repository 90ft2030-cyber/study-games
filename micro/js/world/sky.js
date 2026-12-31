// Sky: art-directed atmosphere keyed on the sun's height, drifting clouds, stars, moon, relightable cumulus.
import * as THREE from 'three';
import { ATMOS, lerp, clamp, smooth, rng } from './util.js';

// Linear-light colours per sun elevation (degrees). z zenith, m middle, h horizon, g glow round the sun, s key light, a ambient, i key intensity
const K = (e, z, m, h, g, s, i, a, ai, disc = 1) => ({ e, z, m, h, g, s, i, a, ai, disc });
const EVE = [
  K(-20, [.0035, .0075, .024], [.008, .020, .055], [.022, .048, .095], [.10, .13, .19], [.55, .70, 1.0], 1.25, [.10, .17, .34], 1.0),
  K(-9, [.008, .016, .055], [.030, .045, .13], [.15, .115, .19], [.30, .15, .12], [.62, .66, 1.0], .9, [.15, .19, .38], 1.0),
  K(-2, [.024, .042, .15], [.10, .09, .23], [.46, .18, .13], [.85, .25, .06], [1.0, .48, .28], 1.2, [.30, .28, .44], 1.0),
  K(4, [.045, .085, .26], [.15, .125, .29], [.50, .19, .105], [1.25, .36, .055], [1.0, .47, .18], 3.5, [.20, .215, .38], 1.0),
  K(13, [.050, .150, .42], [.18, .32, .55], [.55, .50, .46], [.95, .52, .20], [1.0, .74, .48], 3.7, [.42, .47, .58], 1.0),
  K(30, [.030, .135, .43], [.10, .31, .63], [.33, .55, .75], [.42, .38, .28], [1.0, .90, .72], 4.1, [.36, .47, .64], 1.0),
  K(60, [.024, .120, .41], [.085, .29, .63], [.30, .55, .78], [.30, .30, .26], [1.0, .94, .82], 4.3, [.36, .49, .67], 1.0)
];
const DAWN = EVE.map(k => ({ ...k })); // mornings are cooler and pinker than evenings
Object.assign(DAWN[2], { z: [.040, .075, .19], m: [.18, .18, .33], h: [.50, .25, .26], g: [.80, .30, .14], s: [1, .60, .46] });
Object.assign(DAWN[3], { z: [.055, .130, .33], m: [.17, .20, .40], h: [.46, .255, .25], g: [.92, .36, .15], s: [1, .60, .36], a: [.24, .27, .43] });
Object.assign(DAWN[4], { h: [.56, .54, .55], g: [.85, .56, .33], s: [1, .80, .60] });
const mix3 = (a, b, t, c) => c.setRGB(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t));

const SUNRISE = 6.5, SUNSET = 17.25; // Riyadh in winter
export const FIXED = { dawn: 7.0, day: 10.6, sunset: 16.78, night: 21.2 };

export class Sky {
  constructor(U, bin, tex, scene) {
    this.U = U; this.keyI = 1; this.ambI = 1; this.night = 0;
    const dome = new THREE.Mesh(bin.add(new THREE.IcosahedronGeometry(1, 3)), bin.add(new THREE.ShaderMaterial({
      uniforms: { ...U, tCloud: { value: tex.cloud } }, side: THREE.BackSide, depthWrite: false,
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
      }` })));
    dome.frustumCulled = false; dome.renderOrder = 5; scene.add(dome); this.dome = dome;

    // stars
    const r = rng(11), n = 950, p = new Float32Array(n * 3), a = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { const y = Math.pow(r(), 1.25) * .98 + .015, t = r() * 6.283, q = Math.sqrt(1 - y * y); p.set([q * Math.cos(t), y, q * Math.sin(t)], i * 3); const b = Math.pow(r(), 5), h = r(); a.set([h > .7 ? 1 : .78, .86, h > .7 ? .82 : 1, .8 + b * 2.4], i * 4); }
    const sg = bin.add(new THREE.BufferGeometry()); sg.setAttribute('position', new THREE.BufferAttribute(p, 3)); sg.setAttribute('a', new THREE.BufferAttribute(a, 4));
    this.stars = new THREE.Points(sg, bin.add(new THREE.ShaderMaterial({ uniforms: { ...U, uPx: { value: 2 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 a; uniform float uTime,uPx,uNight,uCover; varying vec4 v; void main(){ float h=fract(sin(dot(position.xy,vec2(91.7,37.3)))*4375.5);
        float tw=.65+.35*sin(uTime*(1.2+3.*h)+h*40.); v=vec4(a.rgb,tw*smoothstep(.5,1.,uNight)*(1.-uCover*.9)*smoothstep(.01,.18,position.y)*min(1.,a.w*.62));
        vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*900.,1.); gl_Position=q.xyww; gl_PointSize=uPx*(.7+a.w*.75); }`,
      fragmentShader: `varying vec4 v; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=dot(p,p); gl_FragColor=vec4(v.rgb*1.5,v.a*exp(-d*4.)*smoothstep(1.,.6,d)); 
        #include <colorspace_fragment>
      }` })));
    this.stars.frustumCulled = false; this.stars.renderOrder = 6; scene.add(this.stars);

    // moon with halo
    this.moon = new THREE.Mesh(bin.add(new THREE.PlaneGeometry(1, 1)), bin.add(new THREE.ShaderMaterial({ uniforms: { ...U, tMoon: { value: tex.moon } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `${ATMOS} varying vec2 vU; void main(){ vU=uv*2.-1.; vec3 f=uSunDir; vec3 r=normalize(cross(vec3(0.,1.,0.),-f)); vec3 u=cross(-f,r); vec3 p=f*800.+(r*vU.x+u*vU.y)*200.;
        vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(p,1.); gl_Position=q.xyww; }`,
      fragmentShader: `${ATMOS} varying vec2 vU; uniform sampler2D tMoon; void main(){ float r=length(vU); vec2 m=vU/.135; float on=smoothstep(.35,.9,uNight)*(1.-uCover*.55);
        vec4 t=dot(m,m)<1.05?texture2D(tMoon,m*.5+.5):vec4(0.); vec3 c=pow(t.rgb,vec3(2.2))*vec3(1.05,1.,.92)*2.1*t.a; float a=t.a;
        c+=vec3(.42,.52,.72)*(.34*exp(-max(r-.13,0.)*13.)+.07*exp(-r*3.8)*smoothstep(1.,.6,r))*(1.-a*.9); gl_FragColor=vec4(c*on,a*on);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })));
    this.moon.frustumCulled = false; this.moon.renderOrder = 7; this.moon.layers.enable(1); scene.add(this.moon);

    // cumulus banks round the horizon: the atlas stores light from right, left and above, so they relight at every hour
    const c = 34, g = bin.add(new THREE.InstancedBufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = new Float32Array(c * 4), B = new Float32Array(c * 4), q = rng(23);
    const rows = [...Array(c).keys()].map(i => ({ az: (i + q() * .85) / c * 6.283, d: i % 3 === 0 ? .55 : i % 3 === 1 ? .8 : 1, s: q() })).sort((x, y) => y.d - x.d);
    rows.forEach((o, i) => { A.set([o.az, o.d, .10 + .17 * o.s, -.014 + q() * .012], i * 4); B.set([i % 6, q() > .5 ? 1 : -1, .8 + q() * .55, q()], i * 4); });
    g.setAttribute('a', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('b', new THREE.InstancedBufferAttribute(B, 4)); g.instanceCount = c;
    this.cum = new THREE.Mesh(g, bin.add(new THREE.ShaderMaterial({ uniforms: { ...U, tCum: { value: tex.cumulus }, tCloud: { value: tex.cloud } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide,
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
      }` })));
    this.cum.frustumCulled = false; this.cum.renderOrder = 8; this.cum.layers.enable(1); scene.add(this.cum);
    this.sun = new THREE.Vector3(); this.tmp = [new THREE.Color(), new THREE.Color()];
  }
  // hour: 0..24 local time; w: weather {cover,dark}
  set(hour, w) {
    const U = this.U, day = (hour - SUNRISE) / (SUNSET - SUNRISE); let el, th;
    if (day >= 0 && day <= 1) { th = Math.PI * day; el = Math.sin(th) * 47; } else { const nl = 24 - (SUNSET - SUNRISE), t = hour > SUNSET ? hour - SUNSET : hour + 24 - SUNSET; el = -Math.sin(Math.PI * t / nl) * 48; th = day < 0 ? 0 : Math.PI; }
    const am = hour > 2 && hour < 12, T = am ? DAWN : EVE; let i = 0; while (i < T.length - 2 && el > T[i + 1].e) i++;
    const t = clamp((el - T[i].e) / (T[i + 1].e - T[i].e)), a = T[i], b = T[i + 1];
    mix3(a.z, b.z, t, U.uZenith.value); mix3(a.m, b.m, t, U.uMid.value); mix3(a.h, b.h, t, U.uHorizon.value); mix3(a.g, b.g, t, U.uGlow.value); mix3(a.s, b.s, t, U.uSunCol.value); mix3(a.a, b.a, t, U.uAmb.value);
    let ki = lerp(a.i, b.i, t); const night = smooth(-3.5, -9, el); this.ambI = lerp(a.ai, b.ai, t);
    // the visible path stays in front of the camera when low so that sun and moon make a glitter road
    const d = this.sun, e = el * Math.PI / 180, side = am ? 1 : -1, low = 1 - smooth(4, 34, el);
    if (night < .5) { const x = am ? lerp(.62, .15, low) : lerp(-.62, -.15, low), z = lerp(.42, -.95, low); const l = Math.hypot(x, z); d.set(x / l * Math.cos(e), Math.sin(e), z / l * Math.cos(e)); ki *= smooth(-5, 1, el) * .9 + .1; }
    else { const m = ((hour + 24 - SUNSET) % 24) / 13.25, ax = lerp(.30, -.30, m); const me = (.085 + .055 * Math.sin(Math.PI * m)); d.set(Math.sin(ax) * Math.cos(me), Math.sin(me), -Math.cos(ax) * Math.cos(me)); ki *= smooth(-3.5, -12, el); }
    U.uSunDir.value.copy(d).normalize();
    const k = U.uKeyDir.value.copy(d); k.y = Math.max(k.y + (night > .5 ? .55 : .10), .24); if (night > .5) { k.x -= .35; } k.normalize();
    U.uNight.value = night; this.night = night; this.el = el; void side;
    // weather greys the whole atmosphere
    const c = w.cover, dk = 1 - w.dark * .74, gr = this.tmp[0], base = lerp(.40, .012, night) * (smooth(-8, 10, el) * .8 + .2 * (1 - night)); gr.setRGB(base * .80, base * .93, base * 1.06);
    const g = clamp((c - .35) / .55); U.uZenith.value.lerp(gr, g * .86).multiplyScalar(dk); U.uMid.value.lerp(gr, g * .84).multiplyScalar(lerp(1, dk, .9)); this.tmp[1].copy(gr).multiplyScalar(1.45); U.uHorizon.value.lerp(this.tmp[1], g * .72).multiplyScalar(lerp(1, dk, .92)); U.uGlow.value.multiplyScalar(1 - g * .88);
    this.tmp[1].copy(gr).multiplyScalar(1.3); U.uAmb.value.lerp(this.tmp[1], g * .5).multiplyScalar(lerp(1, dk, .6)); ki *= 1 - g * .80; U.uDisc.value = 1 - g * .97; U.uCover.value = c; this.keyI = ki;
    U.uSunCol.value.multiplyScalar(ki); // shaders use the radiance; the three.js light divides it out again
    U.uDeep.value.setRGB(.004, .026, .042).lerp(U.uZenith.value, .10).multiplyScalar(lerp(1, .28, night)); U.uTeal.value.setRGB(.010, .155, .165).multiplyScalar(clamp(.10 + ki * .27, .05, 1.1));
    U.uHazeD.value = 1 / lerp(lerp(620, 430, low), 250, clamp(w.dark * .9 + g * .25));
  }
  resize(dpr) { this.stars.material.uniforms.uPx.value = 2.2 * dpr; }
}
