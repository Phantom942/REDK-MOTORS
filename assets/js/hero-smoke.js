(function () {
  var hero = document.querySelector(".hero--scroll-cinema");
  var canvas = document.querySelector(".hero__smoke-canvas");
  if (!hero || !canvas) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) return;
  /* Mobile : la fumée CSS reste visible, sans le shader WebGL. */
  if (window.matchMedia("(max-width: 768px)").matches) return;

  var gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
    depth: false,
    stencil: false
  });
  if (!gl) return;

  var vertexSource =
    "attribute vec2 a_pos;" +
    "void main(){gl_Position=vec4(a_pos,0.0,1.0);}";

  var fragmentSource = [
    "precision mediump float;",
    "uniform vec2 u_res;",
    "uniform float u_time;",
    "uniform float u_progress;",
    "uniform float u_slide;",
    "float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
    "float noise(vec2 p){",
    "  vec2 i=floor(p);",
    "  vec2 f=fract(p);",
    "  f=f*f*(3.0-2.0*f);",
    "  float a=hash(i);",
    "  float b=hash(i+vec2(1.0,0.0));",
    "  float c=hash(i+vec2(0.0,1.0));",
    "  float d=hash(i+vec2(1.0,1.0));",
    "  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);",
    "}",
    "float fbm(vec2 p){",
    "  float v=0.0;",
    "  float a=0.5;",
    "  for(int i=0;i<5;i++){",
    "    v+=a*noise(p);",
    "    p=p*2.03+vec2(1.7,9.2);",
    "    a*=0.5;",
    "  }",
    "  return v;",
    "}",
    "void main(){",
    "  vec2 uv=gl_FragCoord.xy/u_res;",
    "  vec2 p=(gl_FragCoord.xy-0.5*u_res)/u_res.y;",
    "  float approach=1.0+u_progress*0.5+u_slide*0.18;",
    "  p*=approach;",
    "  float t=u_time*0.06;",
    "  vec2 sp=vec2(p.x*1.35,p.y*0.72);",
    "  sp.y+=t*0.48+u_progress*0.22+u_slide*0.28;",
    "  vec2 q=vec2(fbm(sp*1.1+vec2(0.0,t*0.2)),fbm(sp*1.1+vec2(4.7,2.1)-vec2(t*0.16,0.0)));",
    "  vec2 r=vec2(fbm(sp+2.4*q+vec2(1.7,9.2)),fbm(sp+2.4*q+vec2(8.3,2.8)));",
    "  float n=fbm(sp*1.7+2.8*r);",
    "  float fine=fbm(sp*3.6+r*1.8+vec2(-t*0.25,t*0.4));",
    "  float ridge=1.0-abs(n*2.0-1.0);",
    "  float wisp=smoothstep(0.42,0.78,n)*smoothstep(0.18,0.7,fine);",
    "  wisp=mix(wisp,ridge,0.28);",
    "  float floorMask=smoothstep(0.86,0.18,uv.y);",
    "  float haze=smoothstep(0.62,0.08,uv.y)*(0.42+0.28*smoothstep(0.22,0.72,n));",
    "  float upper=smoothstep(1.05,0.18,uv.y);",
    "  float side=smoothstep(0.0,0.7,abs(p.x));",
    "  float mask=mix(0.34,1.05,floorMask)*upper*mix(0.92,1.2,side);",
    "  vec2 pocketUv=(uv-vec2(0.5,0.5))*vec2(1.15,1.45);",
    "  float pocket=smoothstep(0.0,0.4,length(pocketUv));",
    "  mask*=mix(0.58,1.0,pocket);",
    "  float n2=fbm(sp*1.55+vec2(3.4,-1.8)+r*2.1);",
    "  float wisp2=smoothstep(0.46,0.8,n2)*smoothstep(0.2,0.68,fine);",
    "  float density=((wisp+wisp2*0.55)*mask+haze*0.7)*(0.96+u_progress*0.08);",
    "  float lit=smoothstep(0.28,0.78,n+floorMask*0.2);",
    "  vec3 col=mix(vec3(0.16,0.16,0.17),vec3(0.58,0.58,0.60),lit);",
    "  col=mix(col,vec3(0.82,0.81,0.78),pow(lit,2.1)*floorMask*0.5);",
    "  float alpha=smoothstep(0.04,0.42,density)*0.84;",
    "  gl_FragColor=vec4(col,alpha);",
    "}"
  ].join("\n");

  function compile(type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  var vertex = compile(gl.VERTEX_SHADER, vertexSource);
  var fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) return;

  var program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

  var buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  var pos = gl.getAttribLocation(program, "a_pos");
  var resLoc = gl.getUniformLocation(program, "u_res");
  var timeLoc = gl.getUniformLocation(program, "u_time");
  var progressLoc = gl.getUniformLocation(program, "u_progress");
  var slideLoc = gl.getUniformLocation(program, "u_slide");

  var running = false;
  var frame = 0;
  var startedAt = 0;
  var lastDraw = 0;
  var onScreen = true;
  var armed = false;
  var mobile = window.matchMedia("(max-width: 768px)").matches;
  var minFrame = mobile ? 32 : 16;

  function progress() {
    return parseFloat(hero.style.getPropertyValue("--hero-progress")) || 0;
  }

  function slide() {
    return parseFloat(hero.style.getPropertyValue("--hero-slide")) || 0;
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var narrow = rect.width < 700;
    var dpr = Math.min(window.devicePixelRatio || 1, narrow ? 1 : 1.5);
    var width = Math.max(1, Math.round(rect.width * dpr));
    var height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  function draw(now) {
    if (!running) return;
    frame = window.requestAnimationFrame(draw);
    if (document.hidden) return;
    if (now - lastDraw < minFrame) return;
    lastDraw = now;
    resize();
    var seconds = (now - startedAt) / 1000;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(resLoc, canvas.width, canvas.height);
    gl.uniform1f(timeLoc, seconds);
    gl.uniform1f(progressLoc, progress());
    gl.uniform1f(slideLoc, slide());
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function start() {
    if (!armed || running || reduce.matches || !onScreen || document.hidden) return;
    running = true;
    startedAt = performance.now();
    hero.classList.add("has-smoke-canvas");
    resize();
    frame = window.requestAnimationFrame(draw);
  }

  function stop() {
    running = false;
    if (frame) window.cancelAnimationFrame(frame);
    hero.classList.remove("has-smoke-canvas");
  }

  function startWhenIdle() {
    armed = true;
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(start, { timeout: 1200 });
    } else {
      window.setTimeout(start, 400);
    }
  }

  if (document.readyState === "complete") startWhenIdle();
  else window.addEventListener("load", startWhenIdle, { once: true });
  window.addEventListener("resize", resize);
  if (reduce.addEventListener) {
    reduce.addEventListener("change", function () {
      if (reduce.matches) stop();
      else start();
    });
  }
  if ("IntersectionObserver" in window) {
    var smokeView = new IntersectionObserver(function (entries) {
      onScreen = entries.some(function (entry) { return entry.isIntersecting; });
      if (onScreen) start();
      else stop();
    }, { rootMargin: "80px 0px" });
    smokeView.observe(hero);
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });
})();
