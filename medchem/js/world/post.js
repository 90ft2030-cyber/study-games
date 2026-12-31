import * as THREE from "../../vendor/three/build/three.module.js";
const VS = "varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }";
export class Post {
  constructor(bin) {
    this.bin = bin;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.scene = new THREE.Scene();
    const g = bin.add(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    this.quad = new THREE.Mesh(g);
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    const mat = (fs, u) => bin.add(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false }));
    this.bright = mat(`varying vec2 vU; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.)*px; c+=min(texture2D(t,vU+o).rgb,vec3(12.)); } c*=.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(1.05,3.2,l),1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.blur = mat(`varying vec2 vU; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,vU).rgb*.227; c+=(texture2D(t,vU+px*1.385).rgb+texture2D(t,vU-px*1.385).rgb)*.316; c+=(texture2D(t,vU+px*3.231).rgb+texture2D(t,vU-px*3.231).rgb)*.0702; gl_FragColor=vec4(c,1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.rays = mat(`varying vec2 vU; uniform sampler2D t; uniform vec2 s; uniform float k; void main(){ vec2 d=(s-vU)/14.*.85; vec2 u=vU+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5); vec3 c=vec3(0.); float w=1.; for(int i=0;i<14;i++){ c+=min(texture2D(t,u).rgb,vec3(3.))*w; w*=.92; u+=d; } gl_FragColor=vec4(c*k/9.,1.); }`, { t: { value: null }, s: { value: new THREE.Vector2() }, k: { value: 0 } });
    this.out = mat(`varying vec2 vU; uniform sampler2D t,b1,b2,b3; uniform float bloom,vig,sat,flash; uniform vec3 tint; void main(){ vec3 c=texture2D(t,vU).rgb; c+=(texture2D(b1,vU).rgb*.55+texture2D(b2,vU).rgb*.65)*bloom+texture2D(b3,vU).rgb;
      vec2 q=vU-.5; c*=1.-vig*smoothstep(.18,.95,dot(q,q)*2.); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(l),c,sat),0.)*tint; c+=flash; gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/170.; }`, { t: { value: null }, b1: { value: null }, b2: { value: null }, b3: { value: null }, bloom: { value: 0.5 }, vig: { value: 0.32 }, sat: { value: 1.06 }, flash: { value: 0 }, tint: { value: new THREE.Color(1, 1, 1) } });
    this.sun = new THREE.Vector3();
    this.black = bin.add(new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1));
    this.black.needsUpdate = true;
  }
  // lite: colour only (no bloom, no shafts) for the low quality level; blending still happens in linear light
  size(w, h, lite = false) {
    this.free();
    this.lite = lite;
    const t = (a, b, s = 0, d = false) => new THREE.WebGLRenderTarget(Math.max(1, Math.round(a)), Math.max(1, Math.round(b)), { type: THREE.HalfFloatType, samples: s, depthBuffer: d, generateMipmaps: false });
    this.main = t(w, h, lite ? 2 : 4, true);
    if (lite) {
      this.all = [this.main];
      return;
    }
    this.q1 = t(w / 4, h / 4);
    this.q2 = t(w / 4, h / 4);
    this.e1 = t(w / 8, h / 8);
    this.e2 = t(w / 8, h / 8);
    this.r = t(w / 8, h / 8);
    this.all = [this.main, this.q1, this.q2, this.e1, this.e2, this.r];
  }
  free() {
    for (const x of this.all || []) x.dispose();
    this.all = null;
    this.main = null;
  }
  pass(R, m, to) {
    this.quad.material = m;
    R.setRenderTarget(to);
    R.render(this.scene, this.cam);
  }
  render(R, scene, camera, U) {
    R.setRenderTarget(this.main);
    R.render(scene, camera);
    if (this.lite) {
      const o2 = this.out.uniforms;
      o2.t.value = this.main.texture;
      o2.b1.value = o2.b2.value = o2.b3.value = this.black;
      this.pass(R, this.out, null);
      return;
    }
    const { q1, q2, e1, e2 } = this, B = this.blur.uniforms;
    this.bright.uniforms.t.value = this.main.texture;
    this.bright.uniforms.px.value.set(1 / this.main.width, 1 / this.main.height);
    this.pass(R, this.bright, q1);
    const bl = (a, b, x, y) => {
      B.t.value = a.texture;
      B.px.value.set(x / a.width, y / a.height);
      this.pass(R, this.blur, b);
    };
    bl(q1, q2, 1, 0);
    bl(q2, q1, 0, 1);
    bl(q1, e1, 1.6, 0);
    bl(e1, e2, 0, 1.6);
    bl(e2, e1, 2.4, 0);
    bl(e1, e2, 0, 2.4);
    const s = this.sun.copy(U.uSunDir.value).multiplyScalar(500).add(camera.position).project(camera), vis = s.z < 1 && U.uNight.value < 0.5 ? Math.max(0, 1 - Math.max(0, Math.max(Math.abs(s.x), Math.abs(s.y)) - 1) * 1.6) : 0;
    this.rays.uniforms.t.value = q1.texture;
    this.rays.uniforms.s.value.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5);
    this.rays.uniforms.k.value = vis * 0.16;
    this.pass(R, this.rays, this.r);
    const o = this.out.uniforms;
    o.t.value = this.main.texture;
    o.b1.value = q1.texture;
    o.b2.value = e2.texture;
    o.b3.value = this.r.texture;
    this.pass(R, this.out, null);
  }
}
