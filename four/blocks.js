/* The hero: a wall of wooden blocks in plain WebGL2, no library.
   Four faces of every block carry a piece of four photos. Turning the blocks turns the job. */
function blockWall(canvas, urls, { small }) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;
  const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in float f; layout(location=3) in vec4 c;
uniform mat4 vp; uniform vec2 grid; uniform float time, turn, enter, leave; uniform vec3 mouse; uniform vec2 from;
out vec2 uv; out vec3 nn; flat out float face; out vec2 g; out float lift;
mat3 rx(float a){float s=sin(a),k=cos(a);return mat3(1,0,0, 0,k,s, 0,-s,k);}
mat3 ry(float a){float s=sin(a),k=cos(a);return mat3(k,0,-s, 0,1,0, s,0,k);}
mat3 rz(float a){float s=sin(a),k=cos(a);return mat3(k,s,0, -s,k,0, 0,0,1);}
float ease(float t){t=clamp(t,0.,1.);return t*t*t*(t*(t*6.-15.)+10.);}
void main(){
  vec2 cell=c.xy; vec2 home=cell-grid*.5+.5; float r=c.z, r2=c.w;
  float whole=floor(turn), part=turn-whole;
  float d=distance(home,from*grid*.5)/length(grid);
  float t=ease(part*2.1-d*1.05-r*.06);
  mat3 R=rx(1.5707963*(whole+t));
  vec3 q=R*p; float up=sin(t*3.14159)*2.2;
  float m=exp(-dot(home-mouse.xy,home-mouse.xy)/(grid.y*.42))*mouse.z;
  up+=m*(1.1+.8*sin(time*1.3+r*6.28));
  vec3 pos=vec3(home,up);
  float e=ease(enter*1.9-r*.55-length(home)/length(grid)*.7); float o=1.-e;
  vec3 dir=normalize(vec3(home.x+(r-.5)*9.,home.y+(r2-.5)*9.,6.+r*14.));
  pos+=vec3(home*(.9+r2),(r-.35)*46.)*o; mat3 S=ry(o*(r*9.-4.))*rz(o*(r2*9.-4.));
  float l=clamp(leave*1.35-(1.-length(home)/length(grid)*2.)*.0-r*.3,0.,1.); l*=l;
  pos+=dir*l*grid.y*2.1; pos.y-=l*l*grid.y*.35; S=S*ry(l*(r*10.-5.))*rx(l*(r2*12.-6.));
  q=S*q; nn=S*R*n; gl_Position=vp*vec4(pos+q,1.);
  vec2 a = f<.5 ? vec2(p.x,p.y) : f<1.5 ? vec2(p.x,-p.z) : f<2.5 ? vec2(p.x,-p.y) : f<3.5 ? vec2(p.x,p.z) : vec2(p.z,p.y);
  g=a+.5; uv=(cell+a+.5)/grid; face=f; lift=clamp(up*.12+o+l,0.,1.);
}`;
  const FS = `#version 300 es
precision highp float; in vec2 uv; in vec3 nn; flat in float face; in vec2 g; in float lift;
uniform sampler2D t0,t1,t2,t3; uniform vec4 fit[4]; out vec4 col;
vec2 cover(vec4 f){return vec2(uv.x,1.-uv.y)*f.xy+f.zw;}
void main(){
  vec3 a=texture(t0,cover(fit[0])).rgb,b=texture(t1,cover(fit[1])).rgb,c=texture(t2,cover(fit[2])).rgb,d=texture(t3,cover(fit[3])).rgb;
  float ring=.5+.5*sin(length(g-vec2(.2,-.6))*46.+sin(g.x*9.)*1.2);
  vec3 wood=mix(vec3(.62,.39,.21),vec3(.80,.57,.34),ring);
  vec3 k=face<.5?a:face<1.5?b:face<2.5?c:face<3.5?d:wood;
  float light=.42+.58*max(0.,dot(normalize(nn),normalize(vec3(.0,.0,1.))));
  float edge=min(min(g.x,1.-g.x),min(g.y,1.-g.y));
  k*=mix(1.,smoothstep(.0,.05,edge)*.35+.65,lift);
  col=vec4(k*light,1.);
}`;
  const pr = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(h)); return null; } gl.attachShader(pr, h); }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
  const U = n => gl.getUniformLocation(pr, n), u = Object.fromEntries(['vp', 'grid', 'time', 'turn', 'enter', 'leave', 'mouse', 'from', 'fit'].map(k => [k, U(k)]));
  // cube: normal, then two edge directions, face number (4 = plain wood ends)
  const v = [], F = [[[0, 0, 1], [1, 0, 0], [0, 1, 0], 0], [[0, 1, 0], [1, 0, 0], [0, 0, -1], 1], [[0, 0, -1], [1, 0, 0], [0, -1, 0], 2], [[0, -1, 0], [1, 0, 0], [0, 0, 1], 3], [[1, 0, 0], [0, 0, -1], [0, 1, 0], 4], [[-1, 0, 0], [0, 0, 1], [0, 1, 0], 4]];
  for (const [n, a, b, f] of F) for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) v.push(...n.map((x, k) => (x + a[k] * i + b[k] * j) / 2), ...n, f);
  const buf = (d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; };
  buf(v); [[0, 3, 0], [1, 3, 12], [2, 1, 24]].forEach(([l, s, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 28, o); });
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.clearColor(0, 0, 0, 0);
  ['t0', 't1', 't2', 't3'].forEach((n, i) => gl.uniform1i(U(n), i));
  const size = urls.map(() => [4, 3]);
  const load = (src, i) => new Promise(ok => { const im = new Image(); im.onload = () => {
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    size[i] = [im.width, im.height]; fit(); ok(); }; im.onerror = ok; im.src = src; });
  let cols = 1, rows = 1, count = 0, asp = 1, inst; const S = { turn: 0, enter: 0, leave: 0, mx: 0, my: 0, mz: 0, fx: -1, fy: 1, on: true };
  function fit() { gl.uniform4fv(u.fit, size.flatMap(([w, h]) => { const p = w / h, s = cols / rows; return s > p ? [1, p / s, 0, (1 - p / s) * .5] : [s / p, 1, (1 - s / p) * .5, 0]; })); }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight, D = Math.min(devicePixelRatio, small ? 1.6 : 1.5); canvas.width = w * D; canvas.height = h * D; gl.viewport(0, 0, w * D, h * D); asp = w / h;
    const seen = small ? 22 : 24; rows = seen + 2; cols = Math.ceil(seen * asp) + 2; S.seen = seen; count = cols * rows;
    const d = []; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) d.push(x, y, Math.random(), Math.random());
    if (inst) gl.deleteBuffer(inst); inst = buf(d); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(3, 1); gl.uniform2f(u.grid, cols, rows); fit();
  }
  const T = Math.tan(17 * Math.PI / 180); let rxv = 0, ryv = 0;
  function frame(ms) {
    if (S.on && !document.hidden) {
      const dist = S.seen / 2 / T + .5, f = 1 / T, n = 1, far = 400;
      rxv += (S.my * .05 - rxv) * .06; ryv += (S.mx * .07 - ryv) * .06;
      const cx = Math.cos(rxv), sx = Math.sin(rxv), cy = Math.cos(ryv), sy = Math.sin(ryv), A = (far + n) / (n - far), B = 2 * far * n / (n - far);
      // projection * move back * tilt x * tilt y, written out
      const m = [[cy, sx * sy, -cx * sy], [0, cx, sx], [sy, -sx * cy, cx * cy], [0, 0, -dist]];
      gl.uniformMatrix4fv(u.vp, false, m.flatMap(([a, b, c], i) => [a * f / asp, b * f, c * A + (i === 3 ? B : 0), -c]));
      gl.uniform1f(u.time, ms / 1000); gl.uniform1f(u.turn, S.turn); gl.uniform1f(u.enter, S.enter); gl.uniform1f(u.leave, S.leave); gl.uniform2f(u.from, S.fx, S.fy);
      gl.uniform3f(u.mouse, S.mx * S.seen / 2 * asp, -S.my * S.seen / 2, S.mz);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, count);
    }
    requestAnimationFrame(frame);
  }
  resize(); let lw = innerWidth; addEventListener('resize', () => { if (!small || innerWidth !== lw) { lw = innerWidth; resize(); } });
  canvas.addEventListener('webglcontextlost', () => { canvas.hidden = true; });
  S.first = load(urls[0], 0).then(() => { requestAnimationFrame(frame); });
  S.all = Promise.all([S.first, ...urls.slice(1).map((s, i) => load(s, i + 1))]);
  return S;
}
