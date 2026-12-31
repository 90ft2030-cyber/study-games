import * as THREE from "../../vendor/three/build/three.module.js";
import { ATMOS, rng, damp, lerp } from "./util.js";
const NOISE = `float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y); }`;
const HGT = {
  // ground height; dips to a soft skirt around each island through the shore map
  desert: `float hgt(vec2 p){ vec2 q=p*.021; q.x+=vn(p*.012)*1.4; float n=vn(q); float r=1.-abs(2.*n-1.); r=r*r; float m=vn(p*.0065+7.); return -1.0+r*mix(2.4,9.5,m)*smoothstep(8.,70.,abs(p.x)+max(0.,-p.y-uEnd)*.8)+vn(p*.085)*1.0; }`,
  snow: `float hgt(vec2 p){ float m=vn(p*.011+3.); float n=vn(p*.034)*1.6+vn(p*.12)*.35; return -.9+n+pow(m,2.)*22.*smoothstep(26.,120.,abs(p.x)+max(0.,-p.y-uEnd)*.8); }`,
  forest: `float hgt(vec2 p){ float d=length(vec2(max(abs(p.x)-30.,0.),max(-p.y-uEnd-16.,0.)))+min(max(abs(p.x)-30.,-p.y-uEnd-16.),0.)*.4; float n=vn(p*.05)*5.+vn(p*.16)*1.2; float m=pow(vn(p*.013+1.),1.3)*58.*(.40+.9*(1.-abs(2.*vn(p*.027+3.)-1.)))*smoothstep(50.,260.,d); return min(-1.6+d*.22+n*smoothstep(0.,18.,d),30.)+m; }`
};
const CONF = { ocean: { wet: true, wave: 1, cover: 1 }, desert: { wet: false, wave: 0, cover: 0.35, dust: "#d8b27c" }, space: { wet: false, wave: 0, cover: 0, dust: "#8fd6ff" }, forest: { wet: true, wave: 0.26, cover: 1.1 }, snow: { wet: false, wave: 0, cover: 1, dust: "#f4f8ff" } };
export class Scenes {
  constructor(ctx) {
    this.ctx = ctx;
    this.name = "ocean";
    this.k = {};
    this.made = {};
    Object.assign(this, CONF.ocean);
    this.snowing = 0;
    this.uEnd = { value: 140 };
    this.tmp = new THREE.Color();
    this.hills();
  }
  // far coast in the haze so that the horizon is never empty
  hills() {
    const { bin, U, scene } = this.ctx, P = [], N = [], I = [], n = 260, r = rng(4), ph = [...Array(8)].map(() => r() * 6.28);
    let b = 0;
    for (const [R, H, c0, c1, o] of [[620, 46, 0.35, 1.5, 0], [470, 30, 1.9, 2.75, 2], [560, 52, -1.35, -0.42, 4], [430, 22, -2.6, -1.7, 1]]) {
      for (let i = 0; i <= n; i++) {
        const t = i / n, a = c0 + (c1 - c0) * t, e = Math.pow(Math.sin(Math.PI * t), 0.7);
        let h = 0;
        for (let k = 0; k < 6; k++) h += Math.abs(Math.sin(t * (5 + k * 9.7) + ph[(k + o) % 8])) * Math.pow(0.56, k);
        h = H * e * (0.25 + 0.42 * h);
        P.push(Math.sin(a) * R, -3, -Math.cos(a) * R, Math.sin(a) * (R + 40), h, -Math.cos(a) * (R + 40));
        N.push(t, 0, t, 1);
        if (i < n) {
          const q = b + i * 2;
          I.push(q, q + 2, q + 1, q + 1, q + 2, q + 3);
        }
      }
      b += (n + 1) * 2;
    }
    const g = bin.add(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(N, 2));
    g.setIndex(I);
    this.hill = new THREE.Mesh(g, bin.add(new THREE.ShaderMaterial({ uniforms: { ...U, tD: { value: this.ctx.tex.cloud } }, side: THREE.DoubleSide, vertexShader: "varying vec2 u; varying vec3 w; void main(){ u=uv; vec4 q=vec4(position+vec3(cameraPosition.x,0.,cameraPosition.z),1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }", fragmentShader: `${ATMOS} varying vec2 u; varying vec3 w; uniform sampler2D tD; void main(){ float n=texture2D(tD,vec2(u.x*7.,u.y*.35)).b; float l=.55+.6*(n-.4); vec3 c=mix(vec3(.10,.15,.10),vec3(.30,.27,.21),n)*(uAmb+uSunCol*.22*l); vec3 v=normalize(w-cameraPosition); vec3 h=hazeCol(v); c=mix(c,h,mix(.93,.70,smoothstep(.0,.9,u.y))); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })));
    this.hill.frustumCulled = false;
    this.hill.renderOrder = 9;
    this.hill.layers.enable(1);
    scene.add(this.hill);
  }
  ground(kind, frag) {
    const { bin, U, water, tex } = this.ctx, NA = 96, NR = 92, P = [], I = [];
    for (let j = 0; j <= NR; j++) for (let i = 0; i <= NA; i++) P.push(i / NA * 2 - 1, j / NR, 0);
    for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) {
      const a = j * (NA + 1) + i, b = a + NA + 1;
      I.push(a, a + 1, b, b, a + 1, b + 1);
    }
    const g = bin.add(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    const w = water.u;
    const m = new THREE.Mesh(g, bin.add(new THREE.ShaderMaterial({
      uniforms: { ...U, uFan: w.uFan, uR0: w.uR0, tShore: w.tShore, uShoreBox: w.uShoreBox, uEnd: this.uEnd, tD: { value: tex.detail }, tO: { value: tex.ocean } },
      vertexShader: `uniform float uTime,uR0,uEnd; uniform vec4 uFan,uShoreBox; uniform sampler2D tShore; varying vec3 vP; varying float vS; ${NOISE} ${HGT[kind]} void main(){ float t=position.y; float r=uR0*.8+(exp(t*5.4)-1.)/(exp(5.4)-1.)*620.; float a=uFan.z+position.x*(uFan.w+.05); vec2 p=uFan.xy+vec2(sin(a),-cos(a))*r; vec2 s=(p-uShoreBox.xy)*uShoreBox.zw; vec2 e=step(vec2(0.),s)*step(s,vec2(1.)); float sh=mix(1.,texture2D(tShore,s).r,e.x*e.y); vS=sh; float h=hgt(p); ${kind === "forest" ? "" : "h=mix(-.25+h*.12,h,smoothstep(.0,.75,sh));"} vP=vec3(p.x,h,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: `${ATMOS} uniform float uEnd; uniform sampler2D tD,tO; varying vec3 vP; varying float vS; ${NOISE} ${HGT[kind]} void main(){ vec3 V=cameraPosition-vP; float dist=length(V); V/=dist; float e=.25+dist*.012; float h0=hgt(vP.xz); vec3 N=normalize(vec3(h0-hgt(vP.xz+vec2(e,0.)),e,h0-hgt(vP.xz+vec2(0.,e)))); vec3 c=vec3(0.); float near=exp(-dist*.02); ${frag} gl_FragColor=vec4(applyHaze(c,vP,cameraPosition),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })));
    m.frustumCulled = false;
    return m;
  }
  trees(n, geo, place, snow) {
    const { islands: I } = this.ctx, m = I.inst(I.geo[geo], snow ? this.ctx.bin.add(this.ctx.mk("plant", { uSnowK: { value: 0.95 } })) : I.mat.plant, n), D = new THREE.Object3D(), C = new THREE.Color(), r = rng(n + 3);
    for (let k = 0; k < n; k++) {
      const p = place(r, k);
      D.position.set(p[0], p[1], p[2]);
      D.rotation.set(0, r() * 6.28, 0);
      D.scale.set(p[3], p[3] * (0.85 + r() * 0.4), p[3]);
      D.updateMatrix();
      m.setMatrixAt(k, D.matrix);
      const j = 0.85 + r() * 0.3;
      C.setRGB(j, j, j * 0.95);
      m.setColorAt(k, C);
    }
    m.castShadow = false;
    return m;
  }
  make(n) {
    const G = new THREE.Group(), { bin, U, tex, islands: I } = this.ctx, h = {};
    if (n === "desert") {
      G.add(this.ground("desert", `vec2 w=vP.xz+vec2(vn(vP.xz*.25),vn(vP.xz*.21+4.))*1.6; float rp=sin(dot(w,vec2(2.7,1.1))*1.5); N=normalize(N+vec3(.16,0.,.07)*cos(dot(w,vec2(2.7,1.1))*1.5)*near); float k=max(dot(N,uKeyDir),0.); vec3 al=mix(vec3(.60,.33,.14),vec3(.80,.52,.27),vn(vP.xz*.05)*.7+.3*N.y)*(.94+.06*rp*near); float gr=h2(floor(vP.xz*42.)); c=al*(uSunCol*k*.42+uAmb*(.42+.3*N.y)); c+=uSunCol*pow(max(dot(reflect(-uKeyDir,N),V),0.),6.)*.03+uSunCol*step(.985,gr)*near*.25*k; vec3 g=vec3(1.,.55,.2)*exp(-length(vP.xz-vec2(-1.,14.))*.16); c+=al*g*uNight*1.2; float wind=smoothstep(.55,1.,vn(vP.xz*vec2(.05,.4)+vec2(-uTime*.9,uTime*.2)))*.10*near; c+=al*wind*uAmb;`));
      G.add(this.trees(26, "palm", (r, k) => {
        const s = k % 2 ? 1 : -1;
        return [s * (19 + r() * 26), -0.6, 10 - r() * 150, 0.9 + r() * 0.7];
      }));
    }
    if (n === "snow") {
      G.add(this.ground("snow", `N=normalize(N+(texture2D(tD,vP.xz*.06).xyx-.5)*vec3(.30,0.,.30)*near); float k=max(dot(N,uKeyDir),0.); float ice=smoothstep(.62,.40,vn(vP.xz*.045+11.))*smoothstep(.9,.2,vP.y+1.)*step(abs(vP.x),40.); vec3 al=mix(vec3(.80,.86,.93),vec3(.93,.95,.97),k); c=al*(uSunCol*k*.165+uAmb*(.34+.24*N.y)); c+=vec3(.25,.45,.75)*uAmb*.22*(1.-k); float gl=step(.992,h2(floor(vP.xz*26.)))*pow(max(dot(N,normalize(V+uKeyDir)),0.),4.); c+=uSunCol*gl*near*1.6; float cr=smoothstep(.55,.85,texture2D(tO,vP.xz*.05).b); vec3 R=reflect(-V,vec3(0.,1.,0.)); vec3 ic=mix(vec3(.05,.22,.30)*(uAmb+uSunCol*.2),skyBase(R),.15+.7*pow(1.-max(V.y,0.),4.))+cr*.22*uAmb; c=mix(c,ic,ice*.8);`));
      G.add(this.trees(90, "pine", (r, k) => {
        const s = k % 2 ? 1 : -1;
        return [s * (18 + r() * 34), -0.7, 12 - r() * 165, 0.9 + r() * 1.1];
      }, true));
      const au = new THREE.Mesh(bin.add(new THREE.CylinderGeometry(700, 760, 260, 60, 6, true, 2.1, 2.1)), bin.add(new THREE.ShaderMaterial({ uniforms: { ...U, t: { value: tex.cloud } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: "uniform float uTime; varying vec2 u; void main(){ u=uv; vec3 p=position; p.xz*=1.+.06*sin(uv.x*21.+uTime*.15); p.y+=150.+30.*sin(uv.x*9.+uTime*.1); vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(p,1.); gl_Position=q.xyww; }", fragmentShader: `uniform float uTime,uNight,uCover; uniform sampler2D t; varying vec2 u; void main(){ float n=texture2D(t,vec2(u.x*2.2+uTime*.006,uTime*.004)).r; float r=texture2D(t,vec2(u.x*9.-uTime*.01,.3)).b; float a=pow(n,1.6)*(.5+.8*r)*smoothstep(0.,.12,u.y)*pow(1.-u.y,1.7)*smoothstep(0.,.2,u.x)*smoothstep(1.,.8,u.x); vec3 c=mix(vec3(.10,.95,.50),vec3(.35,.25,.95),smoothstep(.05,.7,u.y)); gl_FragColor=vec4(c*a*1.5*uNight*(1.-uCover*.6),1.);
        #include <colorspace_fragment>
      }` })));
      au.renderOrder = 6;
      au.frustumCulled = false;
      au.rotation.y = Math.PI;
      G.add(au);
    }
    if (n === "forest") {
      G.add(this.ground("forest", `N=normalize(N+(texture2D(tD,vP.xz*.09).xyx-.5)*vec3(.5,0.,.5)*near); float k=max(dot(N,uKeyDir),0.); float s=smoothstep(.55,.85,N.y); vec3 al=mix(vec3(.17,.16,.145),mix(vec3(.055,.10,.03),vec3(.14,.17,.05),vn(vP.xz*.11)),s*smoothstep(55.,30.,vP.y)); al=mix(al,vec3(.75,.8,.86),smoothstep(40.,60.,vP.y+vn(vP.xz*.1)*8.)); al=mix(vec3(.26,.21,.14),al,smoothstep(-.1,.7,vP.y)); c=al*(uSunCol*k*.36+uAmb*(.45+.4*N.y)); float mi=exp(-max(vP.y,0.)*.10)*smoothstep(30.,140.,dist); c=mix(c,hazeCol(-V)*1.02,mi*.5);`));
      G.add(this.trees(96, "pine", (r, k) => {
        const back = k % 4 === 0, s = k % 2 ? 1 : -1, d = Math.pow(r(), 1.4) * 46;
        const x = back ? (r() - 0.5) * 90 : s * (41 + d), z = back ? -this.uEnd.value - 28 - d : 14 - r() * (this.uEnd.value + 40);
        return [x, 1 + d * 0.19, z, 1.6 + r() * 1.7];
      }));
    }
    if (n === "space") {
      const m = new THREE.Mesh(bin.add(new THREE.IcosahedronGeometry(1, 3)), bin.add(new THREE.ShaderMaterial({ uniforms: { ...U, t: { value: tex.cloud } }, side: THREE.BackSide, depthWrite: false, vertexShader: "varying vec3 d; void main(){ d=position; vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*900.,1.); gl_Position=q.xyww; }", fragmentShader: `${NOISE} uniform float uTime; uniform sampler2D t; varying vec3 d; vec3 tri(vec3 p){ vec3 w=pow(abs(p),vec3(3.)); w/=w.x+w.y+w.z; return texture2D(t,p.yz).rgb*w.x+texture2D(t,p.xz).rgb*w.y+texture2D(t,p.xy).rgb*w.z; }
        void main(){ vec3 n=normalize(d); vec3 a=tri(n*.42+uTime*.0004), b=tri(n*.95+.3); float band=exp(-pow(dot(n,normalize(vec3(.35,.72,.45)))*2.6,2.)); float f=pow(a.r*.65+b.r*.5,2.4)*band; float g=pow(a.b*.6+b.b*.5,3.)*band; vec3 c=vec3(.0025,.0035,.010)+vec3(.30,.085,.17)*f*.62+vec3(.05,.17,.30)*g*.75+vec3(.40,.28,.20)*pow(f,2.)*.5; c*=1.-.75*smoothstep(.45,.75,b.b*band);
        for(int k=0;k<3;k++){ float s=90.+float(k)*85.; vec3 q=n*s; vec3 i=floor(q); float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5); if(h>.982){ vec3 o=fract(q)-.5; float tw=.7+.3*sin(uTime*(1.+h*3.)+h*900.); c+=mix(vec3(.75,.85,1.),vec3(1.,.8,.6),fract(h*91.))*exp(-dot(o,o)*34.)*tw*(1.6-float(k)*.4); } }
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })));
      m.frustumCulled = false;
      m.renderOrder = 5;
      G.add(m);
      const pl = (R, pos, a2, b, c, band, ring) => {
        const g = new THREE.Mesh(bin.add(new THREE.SphereGeometry(R, 48, 32)), bin.add(new THREE.ShaderMaterial({ uniforms: { ...U, t: { value: tex.cloud }, a: { value: new THREE.Color(a2) }, b: { value: new THREE.Color(b) }, k: { value: new THREE.Color(c) }, band: { value: band } }, vertexShader: "varying vec3 n,p; varying vec2 u; void main(){ u=uv; n=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); p=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }", fragmentShader: `uniform vec3 a,b,k; uniform float band,uTime; uniform sampler2D t; varying vec3 n,p; varying vec2 u; void main(){ vec3 N=normalize(n),V=normalize(cameraPosition-p),L=normalize(vec3(-.62,.42,.55)); vec2 q=vec2(u.x*3.-uTime*.002,u.y*(1.5+band*3.)); float s=texture2D(t,q+texture2D(t,q*.5).b*.06*(1.+band)).r; float bb=mix(s,.5+.5*sin(u.y*44.+s*3.),band*.7); vec3 c=mix(a,b,smoothstep(.25,.75,bb)); float d=smoothstep(-.12,.95,dot(N,L)); float f=pow(1.-max(dot(N,V),0.),3.); c=c*(d*2.1+.012)+k*f*(d*1.5+.05); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })));
        g.position.set(...pos);
        G.add(g);
        if (ring) {
          const q = new THREE.Mesh(bin.add(new THREE.RingGeometry(R * 1.35, R * 2.2, 96, 1)), bin.add(new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { r: { value: R } }, vertexShader: "varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `uniform float r; varying vec2 v; void main(){ float x=(length(v)/r-1.35)/.85; float s=.55+.45*sin(x*60.)*sin(x*23.+1.); gl_FragColor=vec4(vec3(.78,.62,.44)*(.35+.5*s),smoothstep(0.,.05,x)*smoothstep(1.,.92,x)*(.25+.6*s)*(1.-.8*smoothstep(.03,.0,abs(x-.62))));
        #include <colorspace_fragment>
      }` })));
          q.rotation.set(1.25, 0.22, 0);
          q.position.copy(g.position);
          G.add(q);
        }
        return g;
      };
      h.p1 = pl(64, [-58, 62, -330], "#6b3d22", "#d9a873", "#e8b98a", 1, true);
      h.p2 = pl(24, [92, 26, -300], "#0c2f4f", "#cfe2ea", "#5fb0ff", 0, false);
      h.follow = [];
      const n2 = 90, a = h.rocks = I.inst(I.geo.rock, bin.add(this.ctx.mk("still")), n2), r = rng(77);
      h.R = [...Array(n2)].map(() => ({ x: (r() - 0.5) * 120, y: -26 + r() * 40, z: 14 - r() * 190, s: 0.4 + Math.pow(r(), 3) * 4.2, a: r() * 6, w: (r() - 0.5) * 0.5 })).map((o) => {
        if (Math.abs(o.x) < 20 && o.y > -9) o.x += Math.sign(o.x || 1) * 22;
        return o;
      });
      G.add(a);
      h.belly = I.inst(I.geo.belly, bin.add(this.ctx.mk("still")), 12);
      G.add(h.belly);
      const D = this.D = new THREE.Object3D();
      void D;
    }
    G.userData = h;
    this.ctx.scene.add(G);
    return G;
  }
  set(n) {
    if (!CONF[n]) n = "ocean";
    if (n !== "ocean" && !this.made[n]) this.made[n] = this.make(n);
    this.name = n;
    this.dust = null;
    Object.assign(this, CONF[n]);
    for (const k in this.made) this.made[k].visible = k === n;
    const { life, water, islands: I } = this.ctx;
    life.setSea(n === "ocean");
    if (n === "forest") {
      life.dol.visible = false;
      life.whale.visible = false;
      life.boat.visible = true;
      life.fish.visible = true;
      life.sea = true;
    }
    this.hill.visible = n === "ocean" || n === "desert";
    const sky = this.ctx.sky;
    if (sky) {
      sky.dome.visible = n !== "space";
      sky.cum.visible = n !== "space";
      sky.stars.visible = n !== "space";
      sky.moon.visible = n !== "space";
    }
    life.noBirds = n === "space" || n === "snow";
    this.snowing = n === "snow" ? 0.55 : 0;
    this.hour = n === "space" ? 21.2 : n === "desert" ? 20.6 : void 0;
    water.u.uCalm.value = n === "forest" ? 0.8 : 0;
    water.u.uTint.value.set(n === "forest" ? "#cfe6cf" : "#ffffff");
    for (const i of I.list) if (i.u) this.dress(i);
    this.fit(I);
    I.mat.plant.userData.u.uSnowK.value = n === "snow" ? 0.7 : 0;
    I.cullK = "";
    return n;
  }
  dress(i) {
    const n = this.name;
    i.u.uCaus.value = CONF[n].wet && !i.floating ? 1 : 0;
    i.u.uCut.value = n === "space" ? 1 : 0;
    i.u.uSnowK.value = n === "snow" ? 0.8 : 0;
  }
  fit(I) {
    this.uEnd.value = I.list.length ? -I.bounds.z0 + 6 : 60;
    const G = this.made.space, h = G?.userData;
    if (h) {
      const D = this.D;
      I.list.forEach((i, k) => {
        if (k >= 12) return;
        D.position.set(i.x, i.floating ? -999 : -0.42, i.z);
        D.rotation.set(0, k, 0);
        D.scale.set(8.4, 9, 8.4);
        D.updateMatrix();
        h.belly.setMatrixAt(k, D.matrix);
      });
      h.belly.count = Math.max(1, Math.min(12, I.list.length));
      h.belly.instanceMatrix.needsUpdate = true;
    }
  }
  grade(U) {
    if (this.name === "space") {
      U.uHorizon.value.setRGB(0.012, 0.014, 0.03);
      U.uMid.value.setRGB(6e-3, 8e-3, 0.02);
      U.uZenith.value.setRGB(4e-3, 5e-3, 0.014);
      U.uGlow.value.setRGB(0.02, 0.02, 0.03);
      U.uSunCol.value.setRGB(3.3, 3, 2.6);
      U.uKeyDir.value.set(-0.62, 0.52, 0.55).normalize();
      U.uAmb.value.setRGB(0.16, 0.19, 0.3);
      U.uHazeD.value = 1 / 2600;
    } else if (this.name === "desert") {
      U.uAmb.value.multiplyScalar(1.25);
      U.uHazeD.value *= 1.15;
    } else if (this.name === "snow") {
      U.uAmb.value.multiplyScalar(1.1);
      U.uHazeD.value *= 1.35;
    } else if (this.name === "forest") {
      U.uHazeD.value *= 1.5;
      U.uDeep.value.multiplyScalar(0.8);
      U.uTeal.value.multiplyScalar(0.55);
    }
  }
  update(dt, t, c) {
    const G = this.made.space;
    if (G?.visible) {
      const h = G.userData, D = this.D;
      h.R.forEach((o, k) => {
        D.position.set(o.x, o.y + Math.sin(t * 0.2 + k) * 0.5, o.z);
        D.rotation.set(o.a + t * o.w, o.a * 2 + t * o.w * 0.7, 0);
        D.scale.setScalar(o.s);
        D.updateMatrix();
        h.rocks.setMatrixAt(k, D.matrix);
      });
      h.rocks.instanceMatrix.needsUpdate = true;
      h.p1.rotation.y = t * 0.01;
      G.position.set(0, 0, 0);
    }
    void dt;
    void c;
    void damp;
    void lerp;
  }
  dispose() {
    for (const k in this.made) this.ctx.scene.remove(this.made[k]);
    this.ctx.scene.remove(this.hill);
    this.made = {};
  }
}
