/* Hero: light paths bent around a black hole, integrated per pixel in a fragment shader.
   If WebGL is missing, the CSS gradient behind the canvas stays visible. */
{
const cv = document.getElementById('hole');
const gl = cv.getContext('webgl', { antialias: false, powerPreference: 'high-performance' });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FS = `
precision highp float;
uniform vec2 R,M,O; uniform float T,Z;
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gas(float a,float r,float t){a-=t*2.6*pow(r,-1.5);vec3 q=vec3(cos(a)*1.6,sin(a)*1.6,r*3.6);
 return .55*noise(q)+.3*noise(q*vec3(2.,2.,2.7)+4.)+.15*noise(q*vec3(4.,4.,6.)+9.);}
vec4 disk(vec3 p,vec3 v){
 float r=length(p.xz); if(r<2.5||r>9.) return vec4(0);
 float a=atan(p.z,p.x),c=T/24.,f=fract(c);
 /* two overlapping cycles, so the swirl never winds up into thin threads */
 float n=mix(gas(a,r,f*24.),gas(a+2.,r,(f-1.)*24.),smoothstep(.0,1.,f));
 float e=smoothstep(2.5,3.1,r)*(1.-smoothstep(4.6,9.,r));
 float d=e*smoothstep(.22,.8,n)*1.5;
 float dop=1.+.62*dot(normalize(vec3(-p.z,0.,p.x)),-v);
 vec3 col=mix(vec3(1.,.42,.1),vec3(1.,.86,.62),clamp(1.6-r*.24+n*.4,0.,1.));
 return vec4(col*pow(dop,3.)*(1.1+3.2/(r-1.4)),clamp(d,0.,.93));}
vec3 stars(vec3 d){
 vec3 c=vec3(0);
 for(int i=0;i<2;i++){float s=70.+float(i)*80.;vec3 q=d*s,id=floor(q);float h=h1(id+float(i)*31.);
  if(h>.972){float l=length(fract(q)-.5);float tw=.75+.25*sin(T*1.3+h*900.);
   c+=mix(vec3(1.,.85,.65),vec3(.75,.87,1.),fract(h*77.))*smoothstep(.34,.0,l)*tw*(h-.97)*36.;}}
 float m=noise(d*3.)*noise(d*7.+3.);return c+vec3(.05,.045,.05)*m;}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*R)/min(R.x,R.y*1.25)-O;
 float az=M.x*.5+.35,el=.115+M.y*.16;
 vec3 ro=Z*vec3(sin(az)*cos(el),sin(el),cos(az)*cos(el));
 vec3 f=normalize(-ro),s=normalize(cross(f,vec3(.16,1.,0.))),u=cross(s,f);
 vec3 v=normalize(f*1.15+uv.x*s+uv.y*u),p=ro;
 vec3 hv=cross(p,v);float h2=dot(hv,hv);
 vec3 col=vec3(0);float tr=1.;bool eaten=false;
 for(int i=0;i<130;i++){
  float r=length(p);
  if(r<1.02){eaten=true;break;}
  if(r>Z+4.&&dot(p,v)>0.)break;
  float dt=clamp(r*.09,.05,1.1);
  v+=-1.5*h2*p/pow(r,5.)*dt;
  vec3 q=p+v*dt;
  if(p.y*q.y<0.){vec3 x=mix(p,q,p.y/(p.y-q.y));vec4 k=disk(x,normalize(v));col+=tr*k.rgb*k.a;tr*=1.-k.a;if(tr<.03)break;}
  col+=tr*vec3(1.,.5,.16)*.0011*dt/(.05+abs(r-2.7)*.6)*exp(-abs(q.y)*1.4);
  p=q;}
 if(!eaten)col+=tr*stars(normalize(v));
 col=1.-exp(-col*1.05);
 gl_FragColor=vec4(pow(col,vec3(.92))+(h1(vec3(gl_FragCoord.xy,T))-.5)*.012,1.);}`;

function shader(type, src) {
  const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
  return s;
}
function start() {
  const pr = gl.createProgram();
  gl.attachShader(pr, shader(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));
  gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a');
  gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const U = {}; for (const n of ['R', 'M', 'O', 'T', 'Z']) U[n] = gl.getUniformLocation(pr, n);

  let scale = .8, mx = 0, my = 0, x = 0, y = 0, seen = true, last = 0, slow = 0, queued = false;
  const size = () => { cv.width = Math.round(cv.clientWidth * scale); cv.height = Math.round(cv.clientHeight * scale); };
  function draw(t) {
    queued = false;
    const gap = t - last; last = t;
    /* step the resolution down on slower machines */
    if (gap > 30 && gap < 400) { if (++slow > 25 && scale > .36) { scale *= .78; slow = 0; size(); } } else slow = Math.max(0, slow - 1);
    x += (mx - x) * .04; y += (my - y) * .04;
    const wide = innerWidth > 960, k = Math.min(1, scrollY / innerHeight);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(U.R, cv.width, cv.height); gl.uniform2f(U.M, x, y);
    gl.uniform2f(U.O, wide ? .36 * (1 - k * .8) : 0, wide ? 0 : .3);
    gl.uniform1f(U.T, still ? 12 : t / 1000 + 12); gl.uniform1f(U.Z, (wide ? 18.5 : 21) - k * 7);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!still) go();
  }
  const go = () => { if (seen && !queued && !document.hidden) { queued = true; requestAnimationFrame(draw); } };
  size(); go();
  addEventListener('resize', () => { size(); go(); });
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = 1 - e.clientY / innerHeight * 2; }, { passive: true });
  document.addEventListener('visibilitychange', go);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }).observe(cv);
}
if (gl) try { start(); } catch (e) { console.error('Black hole shader:', e.message); cv.remove(); } else cv.remove();
}
