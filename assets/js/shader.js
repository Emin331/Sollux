/* Sekcja shader — WebGL w czasie rzeczywistym.
   Płynna, nieskończona pętla (~24 s / cykl): czas jest mapowany na okrąg
   w przestrzeni szumu, więc ostatnia klatka cyklu == pierwsza (brak cięcia). */
(function () {
  'use strict';

  var canvas = document.getElementById('glow-canvas');
  if (!canvas) return;
  var gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, alpha: false, preserveDrawingBuffer: true });
  if (!gl) return; // CSS fallback gradient stays visible

  var CYCLE = 24.0; // seconds per loop

  var vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var fs = [
    'precision highp float;',
    'uniform vec2 uRes;uniform float uPhase;uniform vec2 uMouse;',
    // 3D simplex-ish value noise (cheap, smooth)
    'float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}',
    'float n(vec3 x){vec3 i=floor(x);vec3 f=fract(x);f=f*f*(3.-2.*f);',
    ' return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),',
    '            mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}',
    'float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*n(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return v;}',
    'void main(){',
    ' vec2 uv=gl_FragCoord.xy/uRes;',
    ' float asp=uRes.x/uRes.y;',
    ' vec2 q=vec2(uv.x*asp,uv.y);',
    // loop: walk around a circle in noise space -> seamless cycle
    ' float a=uPhase*6.2831853;',
    ' vec3 t=vec3(cos(a),sin(a),0.)*.55;',
    // very low-frequency domain warp = soft, silky folds
    ' vec2 w=vec2(fbm(vec3(q*.55,0.)+t),fbm(vec3(q*.55+4.1,2.7)+t.yxz));',
    ' float f=fbm(vec3(q*.7+w*1.1+uMouse*.12,5.)+t*.5);',
    // broad diagonal "/" light bands, gently waving
    ' float d=(q.x-q.y*1.35)*1.9+f*3.2+w.x*1.4+sin(a+q.y*1.5)*.35;',
    ' float band=sin(d)*.5+.5;',
    ' band=smoothstep(.25,.95,band);',
    // light lives in the lower 2/3, top fades to black
    ' float vert=smoothstep(.92,.18,uv.y);',
    ' float glow=band*vert*(.65+.5*f);',
    ' glow=pow(glow,1.2);',
    ' vec3 black=vec3(.063,.063,.067);',
    ' vec3 amber=vec3(.42,.31,.06);',
    ' vec3 yellow=vec3(.949,.749,.145);',
    ' vec3 col=mix(black,amber,smoothstep(0.,.45,glow));',
    ' col=mix(col,yellow,smoothstep(.35,1.,glow));',
    // film grain to avoid banding
    ' col+=(h(vec3(gl_FragCoord.xy,uPhase*100.))-.5)*.018;',
    ' gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');

  function sh(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  var v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return;
  var prog = gl.createProgram();
  gl.attachShader(prog, v);
  gl.attachShader(prog, f);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  var uRes = gl.getUniformLocation(prog, 'uRes');
  var uPhase = gl.getUniformLocation(prog, 'uPhase');
  var uMouse = gl.getUniformLocation(prog, 'uMouse');

  // render at reduced resolution — the image is soft anyway, saves GPU
  var SCALE = 0.5;
  function resize() {
    var r = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(r.width * dpr * SCALE));
    canvas.height = Math.max(1, Math.round(r.height * dpr * SCALE));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    if (start !== undefined) draw(performance.now()); // resizing clears the canvas — repaint at once
  }
  window.addEventListener('resize', resize);
  resize();

  var mouse = { x: 0, y: 0 }, m = { x: 0, y: 0 };
  canvas.parentNode.addEventListener('pointermove', function (e) {
    var r = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) / r.width - 0.5;
    mouse.y = (e.clientY - r.top) / r.height - 0.5;
  });

  var visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { rootMargin: '100px' }).observe(canvas);
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('is-static');
  var start = performance.now();
  draw(start); // first frame right away, even before the section is visible
  function draw(now) {
    var phase = reduce ? 0.1 : ((now - start) / 1000 % CYCLE) / CYCLE;
    gl.uniform1f(uPhase, phase);
    gl.uniform2f(uMouse, m.x, -m.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.classList.add('is-ready');
  }
  function frame(now) {
    if (visible) {
      m.x += (mouse.x - m.x) * 0.03;
      m.y += (mouse.y - m.y) * 0.03;
      draw(now);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
