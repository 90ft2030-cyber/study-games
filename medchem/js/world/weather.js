import * as THREE from "../../vendor/three/build/three.module.js";
import { ATMOS, rng } from "./util.js";
const W = { clear: { cover: 0.1, dark: 0, rain: 0, wave: 0.92, wind: 1 }, cloudy: { cover: 0.8, dark: 0.22, rain: 0, wave: 1.12, wind: 1.35 }, rain: { cover: 0.95, dark: 0.55, rain: 0.62, wave: 1.3, wind: 1.7 }, storm: { cover: 1, dark: 0.95, rain: 1, wave: 2, wind: 2.6 } };
export class Weather {
  constructor(ctx) {
    this.ctx = ctx;
    this.flash = 0;
    this.next = 4;
    this.set("clear");
    const { bin, U, scene } = ctx, n = 850, r = rng(5), g = bin.add(new THREE.InstancedBufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const a = new Float32Array(n * 4);
    for (let i = 0; i < a.length; i++) a[i] = r();
    g.setAttribute("a", new THREE.InstancedBufferAttribute(a, 4));
    g.instanceCount = n;
    this.u = { ...U, uC: { value: new THREE.Vector3() }, uSnow: { value: 0 }, uAmt: { value: 0 } };
    this.rain = new THREE.Mesh(g, bin.add(new THREE.ShaderMaterial({
      uniforms: this.u,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `${ATMOS} uniform vec3 uC; uniform float uSnow,uAmt,uWind; attribute vec4 a; varying vec2 v; varying float vA; void main(){ v=position.xy; vec3 B=mix(vec3(34.,26.,34.),vec3(30.,20.,30.),uSnow); float sp=mix(30.+a.w*12.,1.5+a.w*1.3,uSnow);
        vec3 vel=vec3(mix(3.2*uWind,.9*uWind,uSnow),-sp,mix(1.,.2,uSnow)); vec3 p=a.xyz*B; p+=vel*uTime; if(uSnow>.5) p.xz+=vec2(sin(uTime*.9+a.w*30.),cos(uTime*.7+a.w*21.))*.7; vec3 lo=uC-vec3(B.x*.5,uC.y+.0,B.z*.5+7.); p=mod(p-lo,B)+lo;
        vec4 q=viewMatrix*vec4(p,1.); if(uSnow>.5){ q.xy+=(position.xy*vec2(1.,2.)-vec2(0.,1.))*(.045+.05*a.w); } else { vec3 d=normalize((viewMatrix*vec4(vel,0.)).xyz); vec2 s=normalize(vec2(-d.y,d.x)+1e-4); q.xyz-=d*position.y*(.9+.7*a.w); q.xy+=s*position.x*.017; }
        vA=step(a.w*.98,uAmt)*smoothstep(1.,4.,-q.z)*smoothstep(48.,20.,-q.z); gl_Position=projectionMatrix*q; }`,
      fragmentShader: `${ATMOS} uniform float uSnow; varying vec2 v; varying float vA; void main(){ float f=uSnow>.5?smoothstep(1.,.15,length(vec2(v.x,v.y*2.-1.))):(1.-abs(v.x))*sin(v.y*3.14)*.62; gl_FragColor=vec4(uAmb*.9+uSunCol*.12+uFlash*.5,f*vA);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })));
    this.rain.frustumCulled = false;
    this.rain.renderOrder = 25;
    this.rain.visible = false;
    scene.add(this.rain);
    const bg = bin.add(new THREE.BufferGeometry());
    bg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(44 * 4 * 3), 3));
    bg.setAttribute("s", new THREE.BufferAttribute(new Float32Array(44 * 4), 1));
    const I = [];
    for (let k = 0; k < 44; k++) I.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4 + 2, k * 4 + 1, k * 4 + 3);
    bg.setIndex(I);
    this.bolt = new THREE.Mesh(bg, bin.add(new THREE.ShaderMaterial({ uniforms: { k: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: "attribute float s; varying float v; void main(){ v=s; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }", fragmentShader: `uniform float k; varying float v; void main(){ float d=abs(v); gl_FragColor=vec4((vec3(.45,.6,1.)*exp(-d*3.5)*1.4+vec3(1.)*exp(-d*13.)*5.)*k,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })));
    this.bolt.frustumCulled = false;
    this.bolt.visible = false;
    this.bolt.renderOrder = 24;
    scene.add(this.bolt);
  }
  set(n) {
    this.name = W[n] ? n : "clear";
    this.target = W[this.name];
    this.next = 2.2;
    return this.name;
  }
  strike(x, z) {
    const g = this.bolt.geometry, P = g.attributes.position.array, S = g.attributes.s.array, cam = this.ctx.camera.position, dx = x - cam.x, dz = z - cam.z, l = Math.hypot(dx, dz) || 1, rx = -dz / l, rz = dx / l, w = 0.35 + l * 6e-3;
    let k = 0;
    const seg = (a, b, q) => {
      if (k >= 44) return;
      for (const [p, s] of [[a, -1], [a, 1], [b, -1], [b, 1]]) {
        const j = k * 4 + (p === b ? 2 : 0) + (s > 0 ? 1 : 0);
        P[j * 3] = p[0] + rx * s * q;
        P[j * 3 + 1] = p[1];
        P[j * 3 + 2] = p[2] + rz * s * q;
        S[j] = s;
      }
      k++;
    };
    const walk = (p, y1, n, spread, q) => {
      let c = p;
      const y0 = p[1];
      for (let i = 1; i <= n; i++) {
        const e = (Math.random() - 0.5) * spread, b = [c[0] + rx * e, y0 + (y1 - y0) * i / n, c[2] + rz * e];
        seg(c, b, q);
        if (q > 0.2 && Math.random() < 0.28) walk(b, b[1] - 9 - Math.random() * 6, 5, 5, q * 0.5);
        c = b;
      }
    };
    P.fill(0);
    walk([x + rx * 5, 46, z + rz * 5], 0, 17, 4.2, w);
    g.attributes.position.needsUpdate = g.attributes.s.needsUpdate = true;
    this.t = 0;
    this.bolt.visible = true;
    if (this.ctx.scenes?.wet) this.ctx.ripple(x, z, 1.5);
  }
  update(dt, t, c) {
    const U = this.ctx.U, sn = this.ctx.scenes.snowing || 0, amt = Math.max(U.uRain.value, sn);
    this.u.uSnow.value = sn > 0 ? 1 : 0;
    this.u.uAmt.value = amt;
    this.rain.visible = amt > 0.02;
    this.u.uC.value.copy(this.ctx.camera.position);
    if (this.name === "storm") {
      this.next -= dt;
      if (this.next < 0) {
        this.next = 3 + Math.random() * 5;
        const a = (Math.random() - 0.5) * 0.7;
        this.strike(c.x + Math.sin(a) * 70, c.z - 45 - Math.random() * 40);
      }
    }
    if (this.t != null) {
      this.t += dt;
      const e = this.t, f = e < 0.07 ? 1 : e < 0.13 ? 0.25 : e < 0.2 ? 0.9 : Math.max(0, 0.7 - (e - 0.2) * 1.9);
      this.flash = this.ctx.reduced ? f * 0.25 : f * 0.62;
      this.bolt.material.uniforms.k.value = e < 0.5 ? f : 0;
      if (e > 0.7) {
        this.t = null;
        this.flash = 0;
        this.bolt.visible = false;
      }
    }
  }
  dispose() {
    this.ctx.scene.remove(this.rain, this.bolt);
  }
}
