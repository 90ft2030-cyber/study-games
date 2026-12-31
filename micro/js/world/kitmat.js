// The one lit material used by every mesh made with the modelling kit (islands, plants, creatures). Attributes:
// color.rgb albedo stored as sqrt, color.a baked occlusion, _fx = glow, sway, pulse, roughness, _fy = phase, metal, translucency, motion kind.
import * as THREE from 'three';
import { patch, WAVE_GLSL } from './util.js';

const MOVE = {
  // organs pulse, plants and flames sway, vessels beat, lungs breathe
  isl: `float W=_fx.z,K=_fy.w; vec3 wq=(modelMatrix*vec4(position,1.)).xyz; if(W>.004){ float a;
      if(K>.7) a=.20*(.5+.5*sin(uTime*1.25))*(1.+.12*sin(uTime*2.5)); else if(K>.4){ float b=fract(uTime*1.05-_fy.x*.9); a=.085*(exp(-b*9.)+.6*exp(-pow((b-.28)*10.,2.))); }
      else a=.105*sin(_fy.x*25.1-uTime*2.3)+.035*sin(uTime*1.3+position.y); transformed+=normalize(objectNormal)*(a*W*uAlive); }
    if(_fx.y>.004){ float s=_fx.y; vec2 w=vec2(sin(uTime*1.55+wq.x*.35+_fy.x*6.3)+.45*sin(uTime*3.7+wq.z*.8+_fy.x*17.),cos(uTime*1.3+wq.z*.4+_fy.x*5.)*.6); transformed.xz+=w*s*.16*uWind; transformed.y-=s*s*.05*uWind; if(_fx.x>.9) transformed.y+=s*.35*sin(uTime*11.+_fy.x*30.+position.x*9.); }`,
  // instanced plants: the same wind, evaluated with the instance position
  plant: `{ vec3 wq=(instanceMatrix*vec4(position,1.)).xyz; float s=_fx.y; float gust=.6+.7*sin(uTime*.45+wq.x*.06+wq.z*.05); transformed.x+=(sin(uTime*1.5+wq.x*.4+_fy.x*3.)*.75+.35*sin(uTime*4.1+_fy.x*21.+wq.z)+gust*.7)*s*.24*uWind; transformed.z+=cos(uTime*1.2+wq.z*.5+_fy.x*4.)*s*.14*uWind; transformed.y+=sin(uTime*2.6+_fy.x*17.+wq.x)*s*.05*uWind-s*gust*.05*uWind; }`,
  cloth: `{ float u=_fx.z; float a=uTime*5.2-_fy.x*8.+instanceMatrix[3].x; transformed.z+=u*(.17*sin(a)+.07*sin(a*1.9+position.y*3.))*uWind; transformed.y-=u*u*.10; transformed.x*=1.-.06*uWind; }`,
  bird: `{ float f=sin(uTime*aAnim.x+aAnim.y); float g=mix(.12,1.,aAnim.z); float s=abs(position.z)-.07; if(_fx.z>.0||_fy.x>.001){ float t=clamp(_fy.x,0.,1.); float b=f*g*.52+.10; float b2=(sin(uTime*aAnim.x+aAnim.y-1.1)*.55-.22)*g; float y=s*sin(b)+max(s-.55,0.)*sin(b2)*.9; transformed.y+=y; transformed.z=sign(position.z)*(.07+s*(1.-.22*abs(sin(b))-.1*t)); } else transformed.y-=f*g*.05; }`,
  cet: `{ float t=_fy.x; float w=pow(1.-t,1.7); transformed.y+=(sin(uTime*aAnim.x+aAnim.y+t*3.4)*aAnim.z)*w-aAnim.w*pow(t*2.-1.,2.); }`,
  germ: `{ float s=_fx.y; transformed.y+=sin(uTime*13.+position.x*9.+aAnim.y)*s*.14; transformed.z+=cos(uTime*13.+position.x*9.+aAnim.y)*s*.12; transformed*=1.+.05*sin(uTime*5.+aAnim.y+position.x*4.); }`,
  still: ``
};
export function kitMaterial(U, tex, kind, extra = {}) {
  const inst = kind === 'bird' || kind === 'cet' || kind === 'germ';
  const u = { uLock: { value: 0 }, uAlive: { value: 1 }, uPoke: { value: 0 }, uGlowK: { value: 1.4 }, tDetail: { value: tex.detail }, tOcean: { value: tex.ocean }, uCaus: { value: 1 }, uCut: { value: 0 }, uSnowK: { value: 0 }, ...extra };
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, side: kind === 'plant' ? THREE.DoubleSide : THREE.FrontSide });
  patch(m, U, {
    key: 'kit-' + kind, uniforms: u,
    vPre: `attribute vec4 _fx,_fy; ${inst ? 'attribute vec4 aAnim;' : ''} varying vec4 vFx,vFy; varying vec3 vLP; uniform float uTime,uWind,uAlive,uPoke,uCut; `,
    vPos: `vFx=_fx; vFy=_fy; vLP=position; ${MOVE[kind]} ${kind === 'isl' ? 'if(uCut>.5&&position.y<-.22) transformed.xz*=min(1.,7.6/length(position.xz)); transformed*=1.+uPoke*.05*sin(uTime*26.)*smoothstep(1.5,6.,position.y);' : ''}`,
    fPre: `varying vec4 vFx,vFy; varying vec3 vLP; uniform float uLock,uGlowK,uCaus,uSnowK; uniform sampler2D tDetail,tOcean; vec3 kDet;`,
    fCol: `diffuseColor=vec4(diffuse*vColor.rgb*vColor.rgb,1.); float kAO=vColor.a; float kR=vFx.w; float grain=smoothstep(.42,.8,kR);
      vec3 gN=normalize(cross(dFdx(vLP),dFdy(vLP))+vec3(0.,1e-12,0.)); vec3 bw=pow(abs(gN),vec3(4.)); bw/=bw.x+bw.y+bw.z; kDet=vec3(.5,.5,.5);
      ${kind === 'isl' ? `kDet=texture2D(tDetail,vLP.zy*.21).rgb*bw.x+texture2D(tDetail,vLP.xz*.21).rgb*bw.y+texture2D(tDetail,vLP.xy*.21).rgb*bw.z; diffuseColor.rgb*=mix(1.,.62+.80*kDet.b,grain*.9);
      if(vWP.y<.0&&uCaus>.5){ vec2 q=vWP.xz*.16; float ca=texture2D(tOcean,q+uTime*.018).b*texture2D(tOcean,q*.83-uTime*.014+.4).b; diffuseColor.rgb*=.75+ca*2.6; }` : ''}
      if(uSnowK>.01){ vec3 sn=normalize(cross(dFdx(vWP),dFdy(vWP))+vec3(0.,1e-12,0.)); float k=uSnowK*step(.45,kR)*smoothstep(.25,.75,abs(sn.y)+kDet.b*.25-.12); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.84,.92),k); } float wet=smoothstep(.34,.04,vWP.y)*step(.6,kR)*uCaus; diffuseColor.rgb*=1.-.38*wet; float gry=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(gry)*vec3(.62,.72,.86)+.02,uLock*.55);`,
    fNor: kind === 'isl' ? `{ vec2 e=(kDet.xy-.5)*grain*.85; vec3 t1=normalize(cross(normal,abs(normal.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))); normal=normalize(normal+t1*e.x+cross(normal,t1)*e.y); }` : kind === 'cloth' ? `{ vec3 g=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))); normal=normalize(mix(normal,g*sign(dot(g,normal)),.85)); }` : '',
    fRough: `roughnessFactor=clamp(kR-.45*wet,.05,1.);`, fMetal: `metalnessFactor=vFy.y;`,
    fEmis: `float br=.72+.28*sin(uTime*1.7-length(vLP.xz)*1.15); totalEmissiveRadiance+=vColor.rgb*vColor.rgb*vFx.x*uGlowK*br*(1.-uLock*.85);`,
    fAO: `{ float ao=mix(1.,kAO,.92); reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*ao; reflectedLight.directDiffuse*=mix(.70,1.,ao); reflectedLight.directSpecular*=ao; }`,
    fOut: `{ vec3 Vw=normalize(cameraPosition-vWP); vec3 nW=inverseTransformDirection(normal,viewMatrix); float fr=pow(1.-clamp(dot(nW,Vw),0.,1.),3.); float ss=vFy.z*(1.-uLock);
      float bk=pow(max(dot(-Vw,uKeyDir),0.),2.5); float wr=max(dot(nW,uKeyDir)*.5+.5,0.); outgoingLight+=diffuseColor.rgb*uSunCol*ss*(.10*wr*wr+.55*bk*(.3+.7*fr))*mix(.5,1.,kAO);
      outgoingLight+=diffuseColor.rgb*vFy.y*(uAmb*.40+uSunCol*.10*(.4+.6*max(dot(reflect(-Vw,nW),uKeyDir),0.)))*mix(.4,1.,kAO); outgoingLight+=(uAmb*.42+uSunCol*.10*max(dot(nW,uKeyDir)*.7+.3,0.))*fr*mix(.25,1.,kAO)*(.35+.65*ss); }`
  });
  m.userData.u = u; return m;
}
export { WAVE_GLSL };
