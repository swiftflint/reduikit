/* Liquid blood, ray-marched on the GPU. No libraries. */
(function () {
  'use strict';
  var FS = `precision highp float;
uniform vec2 R; uniform float T; uniform vec2 M; uniform float K;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*h*k/6.;}
float map(vec3 p){
  float d=length(p-vec3(1.15+.12*sin(T*.5),.05+.1*cos(T*.43),0.))-.92;
  for(int i=0;i<6;i++){float f=float(i);
    vec3 c=vec3(1.15+1.35*sin(T*(.23+f*.031)+f*1.9),1.05*cos(T*(.27+f*.023)+f*2.4),.7*sin(T*.31+f*1.3));
    d=smin(d,length(p-c)-(.2+.1*fract(f*.618)),.75);}
  d=smin(d,length(p-vec3(M*vec2(2.1,1.25),.55))-.26*K,.8);
  for(int i=0;i<5;i++){float f=float(i);float x=-2.9+f*1.42+.2*sin(f*7.);
    float c=fract(T*(.045+.012*fract(f*.37))+f*.29);
    float y=1.75-c*c*4.6; vec3 q=p-vec3(x,0.,-.5);
    float neck=length(q.xz)-.05*(1.-c); neck=max(neck,y-q.y);
    d=smin(d,min(length(q-vec3(0.,y,0.))-.12-.05*fract(f*.77),neck),.22);}
  float sheet=1.78-p.y+.1*sin(p.x*1.7+T*.3)+.06*sin(p.x*3.9-T*.22);
  d=smin(d,max(sheet*.8,abs(p.z+.5)-.45),.5);
  return d+.006*sin(9.*p.x+T)*sin(8.*p.y-T*.8);
}
vec3 nor(vec3 p){vec2 e=vec2(.0025,-.0025);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float box(vec3 r,vec3 c,vec2 s){vec3 w=normalize(c),u=normalize(cross(vec3(0,1,0),w)),v=cross(w,u);float k=dot(r,w);if(k<=0.)return 0.;vec2 q=abs(vec2(dot(r,u),dot(r,v))/k);return smoothstep(s.x+.05,s.x-.05,q.x)*smoothstep(s.y+.05,s.y-.05,q.y);}
void main(){
  vec2 uv=(2.*gl_FragCoord.xy-R)/R.y; if(R.x<R.y)uv=uv*1.25+vec2(1.1,-.55);
  vec3 ro=vec3(0.,0.,4.6),rd=normalize(vec3(uv,-2.35));
  float v=length(uv*vec2(.55,.8));
  vec3 bg=mix(vec3(.80,.0,.035),vec3(.46,.0,.02),smoothstep(.1,1.35,v));
  float t=2.4,d; bool hit=false;
  for(int i=0;i<70;i++){d=map(ro+rd*t);if(d<.002){hit=true;break;}t+=d*.9;if(t>7.5)break;}
  vec3 col=bg;
  if(hit){vec3 p=ro+rd*t,n=nor(p),r=reflect(rd,n);
    float fr=pow(1.-max(dot(n,-rd),0.),4.);
    float thick=clamp(map(p-n*.35)/-.35,0.,1.);
    float li=max(dot(n,normalize(vec3(-.5,.9,.6))),0.);
    col=mix(vec3(.80,.006,.025),vec3(.36,0.,.014),thick);
    col*=.34+.95*li; col+=vec3(.30,.0,.012)*pow(max(dot(n,normalize(vec3(.8,-.5,.1))),0.),2.);
    float key=box(r,vec3(-.9,1.1,.9),vec2(.42,.2)),rim=box(r,vec3(1.4,.5,-.2),vec2(.12,.8)),low=box(r,vec3(.2,-1.,.7),vec2(.7,.08));
    col+=vec3(1.,.93,.91)*key*(.5+.5*fr)+vec3(1.,.45,.42)*rim*.5+vec3(.8,.12,.12)*low*.25+vec3(.75,.05,.06)*fr*.55;
    col=mix(col,bg,smoothstep(5.2,7.5,t));}
  gl_FragColor=vec4(pow(col,vec3(.86)),1.);
}`;
  window.RED_BLOOD = function (canvas) {
    var gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return function () {};
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(o)); return null; } return o; }
    var vs = sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return function () {};
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    var u = {}; ['R', 'T', 'M', 'K'].forEach(function (k) { u[k] = gl.getUniformLocation(pr, k); });
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches, scale = Math.min(devicePixelRatio || 1, 1.25) * .8, raf = 0, on = false, t = 9, last = 0, slow = 0;
    var m = [.5, 0], g = [.5, 0], k = 0, kg = 0;
    function size() { canvas.width = Math.max(2, canvas.clientWidth * scale | 0); canvas.height = Math.max(2, canvas.clientHeight * scale | 0); gl.viewport(0, 0, canvas.width, canvas.height); if (!raf) draw(); }
    function draw() { gl.uniform2f(u.R, canvas.width, canvas.height); gl.uniform1f(u.T, t); gl.uniform2f(u.M, m[0], m[1]); gl.uniform1f(u.K, k); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function frame(now) {
      raf = requestAnimationFrame(frame); var dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
      var e = 1 - Math.exp(-dt * 5); m[0] += (g[0] - m[0]) * e; m[1] += (g[1] - m[1]) * e; k += (kg - k) * e; draw();
      slow = dt > .03 ? slow + 1 : Math.max(0, slow - 1); if (slow > 40 && scale > .4) { scale *= .75; slow = 0; size(); }
    }
    function play(v) { if (still || v === on) return; on = v; if (v) { last = performance.now(); raf = requestAnimationFrame(frame); } else { cancelAnimationFrame(raf); raf = 0; } }
    function move(e) { var b = canvas.getBoundingClientRect(); if (e.clientY > b.bottom) { kg = 0; return; } g = [(e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2]; kg = 1; }
    var io = new IntersectionObserver(function (x) { play(x[0].isIntersecting && !document.hidden); }), ro = new ResizeObserver(size);
    function vis() { var b = canvas.getBoundingClientRect(); play(!document.hidden && b.bottom > 0); }
    io.observe(canvas); ro.observe(canvas); addEventListener('pointermove', move, { passive: true }); document.addEventListener('visibilitychange', vis);
    return function () { play(false); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', move); document.removeEventListener('visibilitychange', vis); var x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); };
  };
})();
