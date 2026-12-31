import * as THREE from "../../vendor/three/build/three.module.js";
import { ATMOS, WAVE_GLSL, clamp } from "./util.js";
const RIP = 10;
export class Water {
  constructor(U, bin, tex, scene) {
    this.U = U;
    this.bin = bin;
    this.k = 0;
    const NA = 92, NR = 96, P = [], I = [];
    for (let j = 0; j <= NR; j++) for (let i = 0; i <= NA; i++) P.push(i / NA * 2 - 1, j / NR, 0);
    for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) {
      const a = j * (NA + 1) + i, b = a + NA + 1;
      I.push(a, a + 1, b, b, a + 1, b + 1);
    }
    const g = bin.add(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    this.rip = Array.from({ length: RIP }, () => new THREE.Vector4(0, 0, -99, 0));
    this.blank = bin.add(new THREE.DataTexture(new Uint8Array([255, 0, 0, 255]), 1, 1));
    this.blank.needsUpdate = true;
    this.u = {
      ...U,
      tOcean: { value: tex.ocean },
      tCloud: { value: tex.cloud },
      tShore: { value: this.blank },
      uShoreBox: { value: new THREE.Vector4(0, 0, 1, 1) },
      tRefl: { value: null },
      uReflM: { value: new THREE.Matrix4() },
      uRefl: { value: 0 },
      uRip: { value: this.rip },
      uFan: { value: new THREE.Vector4(0, 0, 0, 0.6) },
      uR0: { value: 1 },
      uTint: { value: new THREE.Color(1, 1, 1) },
      uCalm: { value: 0 },
      uBoat: { value: new THREE.Vector4(0, 999, 0, 1) }
    };
    this.mesh = new THREE.Mesh(g, bin.add(new THREE.ShaderMaterial({
      uniforms: this.u,
      transparent: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `${WAVE_GLSL} uniform float uTime,uR0; uniform vec4 uFan,uShoreBox; uniform sampler2D tShore; varying vec3 vP,vN; varying float vC,vD; varying vec2 vS;
      void main(){ float t=position.y; float r=uR0+ (exp(t*6.6)-1.)/(exp(6.6)-1.)*1500.; float a=uFan.z+position.x*uFan.w; vec2 p=uFan.xy+vec2(sin(a),-cos(a))*r;
        vS=(p-uShoreBox.xy)*uShoreBox.zw; float sh=texture2D(tShore,vS).r; vec2 e=step(vec2(0.),vS)*step(vS,vec2(1.)); sh=mix(1.,sh,e.x*e.y);
        float amp=uWave*mix(.16,1.,smoothstep(0.,.62,sh))*(1.-smoothstep(130.,420.,r)); vec3 n; float c; vec3 o=waves(p,uTime,amp,1.-smoothstep(45.,150.,r),n,c);
        vP=vec3(p.x+o.x,o.y,p.y+o.z); vN=n; vC=c; vD=r; vS=(vP.xz-uShoreBox.xy)*uShoreBox.zw; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: `${ATMOS} uniform sampler2D tOcean,tCloud,tShore,tRefl; uniform mat4 uReflM; uniform float uRefl,uWave,uRain,uCalm; uniform vec4 uShoreBox,uRip[${RIP}],uBoat; uniform vec3 uDeep,uTeal,uTint;
      varying vec3 vP,vN; varying float vC,vD; varying vec2 vS;
      void main(){ vec3 V=cameraPosition-vP; float dist=length(V); V/=dist; vec2 p=vP.xz; float t=uTime;
        // three rolling octaves of the ocean tile, turned against one another so that the tiling never shows
        mat2 R=mat2(.80,-.60,.60,.80); vec2 w=vec2(.83,.55); float near=exp(-dist*.020), mid=exp(-dist*.0065);
        vec3 a=texture2D(tOcean,p*.0235+w*t*.0125).rgb, b=texture2D(tOcean,R*p*.071-w.yx*t*.021).rgb, c=texture2D(tOcean,p*.185+w*t*.052).rgb, l=texture2D(tOcean,R*p*.0067+w*t*.0036).rgb;
        vec2 d=(l.xy-.5)*.55+(a.xy-.5)*mix(.55,.95,mid)+(b.xy-.5)*.85*mid+(c.xy-.5)*.75*near; d*=mix(.42,.16,uCalm)*(.72+.28*uWave);
        // touch ripples: expanding rings with a few crests inside
        float rf=0.; for(int i=0;i<${RIP};i++){ vec4 q=uRip[i]; float age=t-q.z; if(age<0.||age>4.5) continue; vec2 e=p-q.xy; float r=length(e)+.001; float front=age*3.1; float x=r-front;
          float env=exp(-x*x*.55)*exp(-age*1.15)*q.w; d+=e/r*cos(x*3.6)*env*.9; rf+=smoothstep(.86,1.,sin(x*3.6+.6))*env*.42; }
        if(uRain>.01){ vec2 g=p*1.4; vec2 id=floor(g); vec2 f=fract(g)-.5; float h=fract(sin(dot(id,vec2(41.3,289.1)))*43758.5); float ph=fract(t*1.3+h); float r=length(f); d+=f/(r+.01)*sin((r-ph*.5)*40.)*smoothstep(.08,0.,abs(r-ph*.5))*(1.-ph)*.6*uRain*near; }
        // wake of the dhow: uBoat = position, heading
        vec2 bd=p-uBoat.xy; float al=dot(bd,-uBoat.zw), ac=dot(bd,vec2(-uBoat.w,uBoat.z)); float wake=0.; if(al>-1.5&&al<34.){ float wd=.55+max(al,0.)*.20; float arms=exp(-pow((abs(ac)-wd)*1.5,2.)); float core=exp(-pow(ac/(.5+al*.05),2.)); wake=(arms*.8+core*.8*exp(-al*.10))*exp(-max(al,0.)*.085)*smoothstep(-1.5,.2,al); d+=vec2(-uBoat.w,uBoat.z)*sign(ac)*arms*sin(al*2.2-t*3.)*.18*exp(-max(al,0.)*.07); }
        vec3 N=normalize(vec3(vN.x*1.15+d.x,vN.y,vN.z*1.15+d.y)); float ndv=max(dot(N,V),.02);
        if(dot(N,V)<.02) N=normalize(N+V*(.03-dot(N,V)));
        float rough=mix(.085,.30,1.-exp(-dist*.010)); // unresolved waves far away widen the glitter
        float F=.02+.98*pow(1.-ndv,5.)/(1.+3.2*rough*(1.-ndv)); F=min(F,.86);
        vec3 r=reflect(-V,N); r.y=abs(r.y)+.02+rough*.10; r=normalize(r); vec3 rc=skyBase(r);
        { vec2 uv=r.xz/(r.y+.13); float lo=texture2D(tCloud,uv*.10+vec2(t*.0032,t*.0011),2.).r; float th=mix(1.02,.05,uCover); rc=mix(rc,mix(uMid,uAmb,.6)*mix(1.2,.6,uCover)+uSunCol*.16,smoothstep(th-.35,th+.35,lo)*.55); }
        if(uRefl>.5){ vec4 q=uReflM*vec4(vP.x,0.,vP.z,1.); vec2 uv=q.xy/q.w+N.xz*vec2(.055,.10)*(1.-exp(-dist*.05)); vec4 m=texture2D(tRefl,uv); if(!(m.r>=0.&&m.r<30.&&m.g<30.&&m.a<=1.01)) m=vec4(0.); rc=rc*(1.-m.a)+m.rgb; }
        // body colour: deep blue-green, sunlit teal through the crests
        float s=texture2D(tShore,vS).r; vec2 e=step(vec2(0.),vS)*step(vS,vec2(1.)); s=mix(1.,s,e.x*e.y); float shd=s*14.; // distance to the shore in units
        float up=clamp(vC*.9+.35+(a.z-.3)*.12,0.,1.); vec3 L=uKeyDir; float back=pow(max(dot(-V,normalize(L*vec3(1.,.15,1.))),0.),3.); float key=max(L.y,0.);
        vec3 body=uDeep+uTeal*(.30+.55*up*up)*(.45+.55*key)+uTeal*vec3(1.2,1.25,.85)*back*up*up*1.3; body*=.80+.42*texture2D(tCloud,p*.0021+t*.0006).r;
        float sh=exp(-shd*.36); vec3 lag=vec3(.020,.47,.45)*(uAmb*.60+uSunCol*.23*key); body=mix(body,lag,sh*.88); body*=uTint;
        // sun / moon specular with sparkle
        vec3 H=normalize(uSunDir+V); float nh=max(dot(N,H),0.); float a2=rough*rough*.55; float den=nh*nh*(a2-1.)+1.; float D=a2/(3.14159*den*den); 
        vec3 spec=(uSunCol*.10+uGlow*.62)*min(D*.17,9.)*(.25+.75*F)*smoothstep(-.03,.03,uSunDir.y); spec*=1.-uCover*.80;
        vec3 Hk=normalize(uKeyDir+V); float gl=pow(max(dot(normalize(vec3(N.x*1.6,N.y,N.z*1.6)),Hk),0.),420.); spec+=uSunCol*gl*mix(1.1,.12,uNight)*near*(1.-uCover);
        // foam: whitecaps, two lapping shore lines, ripples, wake
        float lace=texture2D(tOcean,p*.115+w*t*.012).b, lace2=texture2D(tOcean,R*p*.27-w*t*.02).b; float fb=lace*.65+lace2*.45;
        float cap=smoothstep(.52,1.0,vC*.95+(a.x-.5)*.9+(uWave-1.)*.22)*smoothstep(.25,.8,fb+vC*.25)*mid;
        float lap=shd+(a.x-.5)*3.+ (l.y-.5)*3.; float ph=fract(lap*.30+t*.085); float band=smoothstep(.35,.94,ph)*smoothstep(1.,.95,ph)*exp(-shd*.46); float edge=exp(-max(shd-.35*sin(t*.55+p.x*.21)-.05+(a.y-.5)*1.4,0.)*4.6);
        float foam=cap*.75+(band*1.25*smoothstep(.34,.80,fb+band*.28)+edge*smoothstep(.22,.62,fb+edge*.30))+rf*smoothstep(.2,.8,fb)*1.1+wake*smoothstep(.15,.7,fb+wake*.3); foam=clamp(foam*(.50+.75*lace2+.25*lace),0.,1.);
        float alp=mix(.34,1.,smoothstep(.2,4.6,shd));
        vec3 fc=(uAmb*.80+uSunCol*(.12+.20*key))*mix(1.,.62,uNight); vec3 col=body*(1.-F)*alp+rc*F+spec; col=mix(col,fc,foam*.86); alp=max(alp+(1.-alp)*F,foam);
        vec3 hz=applyHaze(col,vP,cameraPosition); gl_FragColor=vec4(hz,alp);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 10;
    scene.add(this.mesh);
    this.rt = null;
    this.cam = new THREE.PerspectiveCamera();
    this.cam.layers.set(1);
    this.cam.matrixAutoUpdate = false;
    this.frame = 0;
    this._v = new THREE.Vector4();
    this._pl = new THREE.Plane();
    this._q = new THREE.Vector4();
    this._c = new THREE.Color();
  }
  setReflection(on, w, h) {
    if (this.rt) {
      this.rt.dispose();
      this.bin.set.delete(this.rt);
      this.rt = null;
    }
    this.u.uRefl.value = on ? 1 : 0;
    this.u.tRefl.value = null;
    if (!on) return;
    const s = 560 / Math.max(w, h);
    this.rt = this.bin.add(new THREE.WebGLRenderTarget(Math.round(w * s), Math.round(h * s), { type: THREE.HalfFloatType, generateMipmaps: false }));
    this.u.tRefl.value = this.rt.texture;
  }
  renderReflection(renderer, scene, camera) {
    if (!this.rt || !this.mesh.visible) return;
    const c = this.cam, S = this._S || (this._S = new THREE.Matrix4().makeScale(1, -1, 1));
    c.matrixWorld.copy(S).multiply(camera.matrixWorld).multiply(S);
    c.matrixWorldInverse.copy(c.matrixWorld).invert();
    c.projectionMatrix.copy(camera.projectionMatrix);
    c.matrixWorldAutoUpdate = false;
    this.u.uReflM.value.set(0.5, 0, 0, 0.5, 0, -0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse);
    const pl = this._pl.set(new THREE.Vector3(0, 1, 0), -0.02).applyMatrix4(c.matrixWorldInverse), cp = this._v.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), m = c.projectionMatrix.elements, q = this._q;
    q.set((Math.sign(cp.x) + m[8]) / m[0], (Math.sign(cp.y) + m[9]) / m[5], -1, (1 + m[10]) / m[14]);
    cp.multiplyScalar(2 / cp.dot(q));
    m[2] = cp.x;
    m[6] = cp.y;
    m[10] = cp.z + 1;
    m[14] = cp.w;
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    const old = renderer.getRenderTarget(), tm = renderer.toneMapping, ca = renderer.getClearAlpha();
    renderer.getClearColor(this._c);
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setRenderTarget(this.rt);
    renderer.setClearColor(0, 0);
    renderer.clear();
    this.mesh.visible = false;
    renderer.render(scene, c);
    this.mesh.visible = true;
    renderer.setRenderTarget(old);
    renderer.toneMapping = tm;
    renderer.setClearColor(this._c, ca);
  }
  // shore distance map from the islands' own outlines
  setShore(list) {
    if (this.shore) {
      this.shore.dispose();
      this.bin.set.delete(this.shore);
      this.shore = null;
      this.u.tShore.value = this.blank;
    }
    if (!list.length) return;
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (const s of list) {
      x0 = Math.min(x0, s.x - 30);
      x1 = Math.max(x1, s.x + 30);
      z0 = Math.min(z0, s.z - 30);
      z1 = Math.max(z1, s.z + 30);
    }
    const W = 256, H = 512, d = new Uint8Array(W * H * 4);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const x = x0 + (i + 0.5) / W * (x1 - x0), z = z0 + (j + 0.5) / H * (z1 - z0);
      let m = 14;
      for (const s of list) {
        const dx = x - s.x, dz = z - s.z, r = Math.hypot(dx, dz);
        if (r > 34) continue;
        const n = s.shore.length, a = ((Math.atan2(dz, dx) - (s.rot || 0)) / 6.28318 % 1 + 1) % 1 * n, k = Math.floor(a), f = a - k;
        m = Math.min(m, r - (s.shore[k % n] * (1 - f) + s.shore[(k + 1) % n] * f));
      }
      d[(j * W + i) * 4] = clamp(m / 14) * 255;
      d[(j * W + i) * 4 + 3] = 255;
    }
    const t = this.shore = this.bin.add(new THREE.DataTexture(d, W, H));
    t.magFilter = t.minFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    this.u.tShore.value = t;
    this.u.uShoreBox.value.set(x0, z0, 1 / (x1 - x0), 1 / (z1 - z0));
  }
  ripple(x, z, t, s = 1) {
    this.rip[this.k = (this.k + 1) % RIP].set(x, z, t, s);
  }
  update(camera, yaw) {
    const hv = Math.tan(camera.fov * Math.PI / 360), half = Math.atan(hv * camera.aspect);
    const e = this._e || (this._e = new THREE.Vector3());
    camera.getWorldDirection(e);
    const pitch = Math.max(0, -Math.asin(clamp(e.y, -1, 1)));
    const wide = Math.min(Math.PI, Math.atan(Math.tan(half) / Math.max(0.05, Math.cos(pitch + Math.atan(hv)))) + 0.1);
    const R0 = Math.max(0, camera.position.y / Math.tan(Math.min(1.5, pitch + Math.atan(hv))) * 0.55 - 3);
    this.u.uFan.value.set(camera.position.x, camera.position.z, Math.atan2(e.x, -e.z), pitch > 1 ? Math.PI : wide);
    this.u.uR0.value = R0;
  }
}
