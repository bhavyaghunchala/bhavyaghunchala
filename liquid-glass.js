/* =============================================================================================
   Liquid Glass (Theme-Aware Institutional Edition)  ·  liquid-glass.js
   ---------------------------------------------------------------------------------------------
   Adapted from DivveFlow Liquid Glass Kit v2 (@divwitholly) for bhavyaghunchala-in-site.
   Real WebGL2 SDF lens refraction: curved edges bend the light behind them with subtle
   chromatic dispersion, slight center magnification, soft shadows, and pointer-tracking edge
   highlights. Supports both:
     - 'obsidian'  (Dark Mode: obsidian slate + silver / emerald / champagne-gold caustics)
     - 'pearl'     (Light Mode: soft pearl-ivory + iridescent silver / sky / sage caustics)
     - 'aurora'    (Original kit aurora)
     - 'stripes'   (Original kit stripes)
     - '<img url>' (Cover image with CORS)

   Zero dependencies, no build step. Automatically pauses off-screen / hidden tabs, respects
   prefers-reduced-motion, caps DPR for smooth mobile performance, and falls back to crisp
   frosted CSS glass if WebGL2 is unavailable.
   ============================================================================================= */
(() => {
  'use strict';
  if (typeof window === 'undefined') return;
  const MAX = 12;
  const DEFAULTS = {
    background: 'obsidian',
    selector: '[data-glass]',
    bend: 1.25,
    rim: 34,
    rainbow: 0.08,
    zoom: 1.05,
    shine: 0.85,
    shadow: 0.36,
    maxDpr: 1.5,
    flowSpeed: 1.0,
    flowIntensity: 1.0,
    colorA: null,
    colorB: null,
    colorC: null,
  };

  const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

  const FS = `#version 300 es
precision highp float;
#define MAX ${MAX}
uniform vec2 uRes; uniform float uCanvasH, uDpr, uTime;
uniform int uMode; uniform sampler2D uImg; uniform vec2 uImgSize;
uniform int uCount; uniform vec4 uRects[MAX]; uniform float uRadii[MAX];
uniform float uBend, uRim, uDisp, uZoom, uSpec, uShadow; uniform vec2 uLight;
uniform float uFlowIntensity; uniform vec3 uColorA, uColorB, uColorC;
out vec4 outColor;

float sdBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float blob(vec2 uv, vec2 c, float r){ vec2 d = (uv - c) * vec2(uRes.x / max(uRes.y, 1.), 1.); return exp(-dot(d, d) / (r * r)); }

/* ---- Scene 0: Original Aurora ---- */
vec3 aurora(vec2 p){
  vec2 uv = p / uRes; float t = uTime * .32;
  vec3 c = vec3(.028, .032, .05);
  c += vec3(.48, .36, 1.0) * blob(uv, vec2(.28 + .18 * sin(t * 1.1), .34 + .16 * cos(t * .9)), .24);
  c += vec3(.22, .60, 1.0) * blob(uv, vec2(.68 + .16 * cos(t * .8), .42 + .2 * sin(t * 1.3)), .21);
  c += vec3(1.0, .68, .34) * blob(uv, vec2(.52 + .22 * sin(t * .7 + 2.), .72 + .12 * cos(t * 1.1)), .17);
  c += vec3(.66, .83, .98) * blob(uv, vec2(.14 + .1 * cos(t * 1.3), .78 + .1 * sin(t * .6)), .15);
  c += vec3(.95, .34, .72) * blob(uv, vec2(.86 + .08 * sin(t * 1.7), .16 + .1 * cos(t * .9 + 1.)), .13);
  return c * .9;
}

/* ---- Scene 1: Stripes ---- */
vec3 stripes(vec2 p){
  float s = (p.x + p.y * .58 - uTime * 52.) / 44.;
  float f = fract(s), aa = 1.3 / 44.;
  float band = smoothstep(-aa, aa, .25 - abs(f - .5));
  vec3 hue = mix(vec3(.62), .5 + .5 * cos(6.2831 * (floor(s) * .085 + p.y / max(uRes.y, 1.) * .25 + vec3(0., .33, .67))), .85);
  return mix(vec3(.035, .04, .06), hue, band);
}

/* ---- Scene 2: Cover Image ---- */
vec3 image(vec2 p){
  float s = max(uRes.x / max(uImgSize.x, 1.), uRes.y / max(uImgSize.y, 1.));
  vec2 size = uImgSize * s, off = (uRes - size) * .5;
  return texture(uImg, clamp((p - off) / size, 0., 1.)).rgb;
}

/* ---- Scene 3: Obsidian Fintech Glass (Dark Theme) ---- */
vec3 obsidian(vec2 p){
  vec2 uv = p / uRes;
  float t = uTime * .26;
  vec3 c = vec3(.036, .039, .048);
  // Subtle sweeping diagonal glass light ribbon so lens refraction is unmistakably visible
  float diag = sin((uv.x * 1.65 + uv.y * 0.9 - t * 0.45) * 3.14159);
  c += vec3(.055, .068, .088) * smoothstep(-0.35, 1.0, diag) * 0.55;
  // Soft caustic orbs: silver-white, muted emerald, cool slate-blue, subtle champagne-gold
  c += vec3(.62, .72, .86) * 0.28 * blob(uv, vec2(.24 + .14 * sin(t * .9), .28 + .15 * cos(t * .7)), .30);
  c += vec3(.14, .68, .48) * 0.24 * blob(uv, vec2(.76 + .12 * cos(t * .75), .38 + .16 * sin(t * .95)), .26);
  c += vec3(.86, .70, .38) * 0.16 * blob(uv, vec2(.56 + .18 * sin(t * .6 + 1.8), .78 + .10 * cos(t * .85)), .24);
  c += vec3(.32, .50, .82) * 0.22 * blob(uv, vec2(.16 + .10 * cos(t * 1.05), .80 + .08 * sin(t * .65)), .22);
  c += vec3(.90, .94, 1.0) * 0.14 * blob(uv, vec2(.88 + .07 * sin(t * 1.1), .14 + .09 * cos(t * .8 + .9)), .18);
  // Gentle micro-grain to eliminate gradient banding on 8-bit displays
  float g = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  c += (g - 0.5) * 0.008;
  return c;
}

/* ---- Scene 4: Soft Pearl Liquid Glass (Light Theme) ---- */
vec3 pearl(vec2 p){
  vec2 uv = p / uRes;
  float t = uTime * .24;
  // Soft pearl-ivory studio ground
  vec3 c = mix(vec3(.925, .938, .958), vec3(.962, .966, .978), uv.y * 0.65 + uv.x * 0.35);
  // Delicate iridescent satin wave behind the glass so curved edges visibly refract
  float wave = sin((uv.x * 1.9 + uv.y * 1.05 - t * 0.4) * 3.14159);
  c += vec3(-.042, -.030, -.010) * smoothstep(-0.2, 1.0, wave) * 0.55;
  float wave2 = cos((uv.x * 1.1 - uv.y * 1.6 + t * 0.32) * 3.14159);
  c += vec3(.028, .022, .012) * smoothstep(-0.1, 1.0, wave2) * 0.50;
  // Translucent pearl caustics: sky-pearl, soft sage-mint, warm champagne-pearl, rose-mist
  c = mix(c, vec3(.78, .86, .96), 0.46 * blob(uv, vec2(.22 + .13 * sin(t * .85), .24 + .14 * cos(t * .72)), .32));
  c = mix(c, vec3(.76, .91, .86), 0.38 * blob(uv, vec2(.78 + .12 * cos(t * .70), .40 + .16 * sin(t * .90)), .29));
  c = mix(c, vec3(.95, .89, .78), 0.42 * blob(uv, vec2(.56 + .16 * sin(t * .55 + 1.6), .78 + .09 * cos(t * .80)), .28));
  c = mix(c, vec3(.84, .82, .95), 0.32 * blob(uv, vec2(.18 + .09 * cos(t * 1.0), .82 + .08 * sin(t * .6)), .24));
  c = mix(c, vec3(1.0, 1.0, 1.0), 0.50 * blob(uv, vec2(.84 + .06 * sin(t * 1.15), .16 + .08 * cos(t * .82 + .7)), .22));
  float g = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  c += (g - 0.5) * 0.004;
  return clamp(c, 0., 1.);
}

/* ---- Scene 5: Abstract Flowing Silk (Dark Hero — Orchid-style video feel) ---- */
vec3 flowDark(vec2 p){
  vec2 uv = p / max(uRes, vec2(1.));
  vec2 q = (uv - 0.5) * vec2(uRes.x / max(uRes.y, 1.), 1.0) * 1.45;
  float t = uTime * 0.28;

  // Domain-warped fluid folds for silky, organic 3D video-like motion
  vec2 w = q;
  w += 0.34 * vec2(sin(w.y * 2.1 + t * 1.15), cos(w.x * 1.9 - t * 0.92));
  w += 0.20 * vec2(cos(w.y * 3.6 - t * 1.40 + w.x * 1.2), sin(w.x * 3.2 + t * 1.05 - w.y * 1.1));
  w += 0.10 * vec2(sin(w.y * 5.8 + t * 0.85), cos(w.x * 5.4 - t * 1.25));

  float f1 = 0.5 + 0.5 * sin(w.x * 2.7 + w.y * 1.8 - t * 0.75);
  float f2 = 0.5 + 0.5 * cos(w.x * 2.1 - w.y * 2.9 + t * 0.62);
  float ridge = pow(1.0 - abs(sin(w.x * 2.3 + w.y * 1.5 - t * 0.65)), 5.0);
  float ridge2 = pow(1.0 - abs(cos(w.x * 1.8 - w.y * 2.4 + t * 0.55)), 4.0);

  vec3 base = vec3(.028, .032, .044);
  vec3 emerald = uColorA;
  vec3 sapphire = uColorB;
  vec3 gold = uColorC;
  vec3 silver = vec3(.82, .88, .96);

  // Compose luminous silk ribbons while keeping left headline zone comfortably readable
  float focus = smoothstep(-0.15, 0.95, uv.x) * 0.65 + 0.35;
  vec3 c = base;
  c += mix(sapphire, emerald, f1) * (0.28 * uFlowIntensity * smoothstep(0.18, 0.92, f2)) * focus;
  c += silver * (0.22 * uFlowIntensity * ridge) * focus;
  c += emerald * (0.20 * uFlowIntensity * ridge2) * (0.55 + 0.45 * smoothstep(0.2, 0.9, uv.x));
  c += gold * (0.17 * uFlowIntensity * pow(ridge * f1, 1.35)) * smoothstep(0.15, 0.88, uv.x);
  // Subtle sweeping diagonal sheen across the frame
  float band = exp(-pow((uv.x * 0.85 + uv.y * 0.55 - (0.5 + 0.38 * sin(t * 0.55))) * 3.8, 2.0));
  c += vec3(.22, .30, .38) * band * 0.28 * uFlowIntensity * focus;

  // Soft vignette around extreme edges for cinematic depth
  float vig = 1.0 - dot(uv - 0.5, uv - 0.5) * 0.55;
  c *= clamp(vig, 0.65, 1.0);
  float g = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  c += (g - 0.5) * 0.007;
  return clamp(c, 0., 1.);
}

/* ---- Scene 6: Sculpted Alabaster & Rose-Platinum Silk (Light Hero) ---- */
vec3 flowPearl(vec2 p){
  vec2 uv = p / max(uRes, vec2(1.));
  vec2 q = (uv - 0.5) * vec2(uRes.x / max(uRes.y, 1.), 1.0) * 1.45;
  float t = uTime * 0.25;

  vec2 w = q;
  w += 0.34 * vec2(sin(w.y * 2.1 + t * 1.1), cos(w.x * 1.9 - t * 0.9));
  w += 0.20 * vec2(cos(w.y * 3.5 - t * 1.3 + w.x * 1.18), sin(w.x * 3.1 + t * 1.0 - w.y * 1.05));
  w += 0.10 * vec2(sin(w.y * 5.4 + t * 0.8), cos(w.x * 5.0 - t * 1.15));

  float f1 = 0.5 + 0.5 * sin(w.x * 2.65 + w.y * 1.75 - t * 0.72);
  float f2 = 0.5 + 0.5 * cos(w.x * 2.05 - w.y * 2.8 + t * 0.6);
  float ridge = pow(1.0 - abs(sin(w.x * 2.25 + w.y * 1.45 - t * 0.62)), 4.0);
  float ridge2 = pow(1.0 - abs(cos(w.x * 1.8 - w.y * 2.35 + t * 0.52)), 3.2);

  // Sculpted warm alabaster-to-dove-platinum ground (not flat washed white)
  vec3 base = mix(vec3(.882, .886, .902), vec3(.948, .943, .936), uv.y * 0.45 + (1.0 - uv.x) * 0.55);
  vec3 toneA = uColorA; // muted dusty rose-mauve
  vec3 toneB = uColorB; // architectural dove-slate
  vec3 toneC = uColorC; // warm champagne-sand
  vec3 sheen = vec3(1.0, .995, .99);

  float rightBias = 0.36 + 0.64 * smoothstep(0.06, 0.84, uv.x);
  float fi = clamp(uFlowIntensity, 0.0, 1.8);
  vec3 c = base;
  // Architectural shadow folds so the silk reads like real 3D fabric behind crystal
  c = mix(c, toneB * 0.90, clamp(0.30 * fi * smoothstep(0.22, 0.95, f2) * rightBias, 0., 0.65));
  c = mix(c, toneA, clamp(0.34 * fi * f1 * rightBias, 0., 0.68));
  c = mix(c, toneB * 0.78, clamp(0.22 * fi * ridge2 * rightBias, 0., 0.50));
  c = mix(c, toneC, clamp(0.38 * fi * ridge * (0.42 + 0.58 * uv.x), 0., 0.72));
  // Crisp satin pearl highlights along crest lines for strong lens refraction
  c = mix(c, sheen, clamp(0.60 * pow(ridge, 2.0), 0., 0.86));
  // Very subtle warm vignette so the outer frame feels tailored & grounded
  float vig = 1.0 - dot(uv - 0.5, uv - 0.5) * 0.16;
  c *= clamp(vig, 0.90, 1.0);
  float g = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  c += (g - 0.5) * 0.005;
  return clamp(c, 0., 1.);
}

vec3 scene(vec2 p){
  if (uMode == 0) return aurora(p);
  if (uMode == 1) return stripes(p);
  if (uMode == 2) return image(p);
  if (uMode == 4) return pearl(p);
  if (uMode == 5) return flowDark(p);
  if (uMode == 6) return flowPearl(p);
  return obsidian(p);
}

/* Chromatic dispersion: red, green, blue bend by slightly different amounts */
vec3 look(vec2 at, vec2 off){
  return vec3(
    scene(at + off * (1. - uDisp)).r,
    scene(at + off).g,
    scene(at + off * (1. + uDisp)).b
  );
}

vec3 glassDark(vec2 p, vec2 c, vec2 h, float r, float d){
  vec2 lp = p - c;
  float dist = -d;
  float rim = max(4., min(uRim, min(h.x, h.y) * .9));
  float t = clamp(dist / rim, 0., 1.);
  float m = 1. - sqrt(max(0., 1. - (1. - t) * (1. - t)));

  float sr = min(max(r, rim * 1.2), min(h.x, h.y));
  vec2 n = vec2(
    sdBox(lp + vec2(1., 0.), h, sr) - sdBox(lp - vec2(1., 0.), h, sr),
    sdBox(lp + vec2(0., 1.), h, sr) - sdBox(lp - vec2(0., 1.), h, sr)
  );
  n /= max(length(n), 1e-4);

  vec2 off = -n * m * rim * uBend;
  vec2 at = c + lp / uZoom;
  vec3 col = look(at, off) * 1.06 + .022;
  col -= max(col - .56, 0.) * .68; // preserve crisp white text legibility

  vec2 L = uLight - c; L = length(L) > 1. ? normalize(L) : vec2(-.6, -.8);
  float edge = exp(-dist / 1.45), band = exp(-dist / (rim * .34));
  float s1 = pow(max(dot(n, L), 0.), 5.), s2 = pow(max(dot(n, -L), 0.), 5.) * .38;
  col += vec3(.96, .98, 1.) * (s1 + s2) * (edge * .92 + band * .22) * uSpec;
  col += vec3(1.) * edge * .11;
  return col * (1. - .06 * m);
}

vec3 glassPearl(vec2 p, vec2 c, vec2 h, float r, float d){
  vec2 lp = p - c;
  float dist = -d;
  float rim = max(4., min(uRim, min(h.x, h.y) * .9));
  float t = clamp(dist / rim, 0., 1.);
  float m = 1. - sqrt(max(0., 1. - (1. - t) * (1. - t)));

  float sr = min(max(r, rim * 1.2), min(h.x, h.y));
  vec2 n = vec2(
    sdBox(lp + vec2(1., 0.), h, sr) - sdBox(lp - vec2(1., 0.), h, sr),
    sdBox(lp + vec2(0., 1.), h, sr) - sdBox(lp - vec2(0., 1.), h, sr)
  );
  n /= max(length(n), 1e-4);

  vec2 off = -n * m * rim * (uBend * 0.92);
  vec2 at = c + lp / uZoom;
  // Refracted pearl surface lifted subtly so the colored silk visibly bends inside the glass
  vec3 refr = look(at, off);
  vec3 col = mix(refr, vec3(.985, .982, .980), 0.24 - 0.14 * m);
  vec2 L = uLight - c; L = length(L) > 1. ? normalize(L) : vec2(-.6, -.8);
  float edge = exp(-dist / 1.45), band = exp(-dist / (rim * .34));
  float lit = pow(max(dot(n, L), 0.), 4.5);
  float opp = pow(max(dot(n, -L), 0.), 4.5);
  // Sculpted cool-graphite inner bevel thickness so curved edges pop unmistakably in daylight
  col = mix(col, col * vec3(.82, .84, .885), m * (0.34 + 0.28 * opp));
  // Bright crystalline specular edge highlight
  col += vec3(1.0) * (lit * 0.92 + opp * 0.30) * (edge * 0.98 + band * 0.28) * uSpec;
  col += vec3(1.0) * edge * 0.28;
  return clamp(col, 0., 1.);
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, uCanvasH - gl_FragCoord.y) / uDpr;
  vec3 col = scene(p);
  float best = 1e9; int k = -1; float shade = 0.;
  bool isPearl = (uMode == 4 || uMode == 6);
  for (int i = 0; i < MAX; i++) {
    if (i >= uCount) break;
    vec2 h = uRects[i].zw * .5, c = uRects[i].xy + h;
    float r = min(uRadii[i], min(h.x, h.y));
    float d = sdBox(p - c, h, r);
    if (d < best) { best = d; k = i; }
    shade = max(shade, exp(-max(sdBox(p - c - vec2(0., isPearl ? 10. : 14.), h, r), 0.) / (isPearl ? 18. : 22.)) * step(0., d));
  }
  if (isPearl) {
    // Cool slate-tinted floating shadow on pearl ground
    col = mix(col, col * vec3(.72, .77, .85), uShadow * .34 * shade);
  } else {
    col *= 1. - uShadow * .62 * shade;
  }
  if (k >= 0 && best < 1.) {
    vec2 h = uRects[k].zw * .5, c = uRects[k].xy + h;
    float r = min(uRadii[k], min(h.x, h.y));
    vec3 g = isPearl ? glassPearl(p, c, h, r, best) : glassDark(p, c, h, r, best);
    col = mix(col, g, clamp(.5 - best, 0., 1.));
  }
  outColor = vec4(col, 1.);
}`;

  const BUILT_IN = { aurora: 0, stripes: 1, obsidian: 3, pearl: 4, 'orchid-dark': 5, 'orchid-pearl': 6 };
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const create = (target, options) => {
    if (target && typeof target === 'object' && !(target instanceof Element)) [target, options] = [null, target];
    const host = typeof target === 'string' ? document.querySelector(target) : target;
    const page = !host;
    const S = { ...DEFAULTS, ...(options || {}) };
    const root = host || document.body;

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.className = 'liquid-glass-canvas';
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'default' });

    if (!gl) {
      if (host) host.setAttribute('data-lg-fallback', 'true');
      return { set() {}, refresh() {}, destroy() { host?.removeAttribute('data-lg-fallback'); }, supported: false };
    }

    if (page) {
      Object.assign(canvas.style, { position: 'fixed', inset: '0', width: '100vw', height: '100vh', zIndex: '-1', pointerEvents: 'none' });
      document.documentElement.style.background = 'transparent';
      document.body.style.background = 'transparent';
      document.body.prepend(canvas);
    } else {
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      host.style.isolation = 'isolate';
      host.style.overflow = host.style.overflow || 'hidden';
      host.setAttribute('data-lg-ready', 'true');
      Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', zIndex: '-1', pointerEvents: 'none', borderRadius: 'inherit' });
      host.prepend(canvas);
    }

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aLoc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(aLoc);
    gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
    const U = {};
    ['uRes', 'uCanvasH', 'uDpr', 'uTime', 'uMode', 'uImg', 'uImgSize', 'uCount', 'uRects', 'uRadii', 'uBend', 'uRim', 'uDisp', 'uZoom', 'uSpec', 'uShadow', 'uLight', 'uFlowIntensity', 'uColorA', 'uColorB', 'uColorC'].forEach((k) => (U[k] = gl.getUniformLocation(prog, k)));

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([8, 9, 13, 255]));
    gl.uniform1i(U.uImg, 0);

    const hexToRgb = (hex, fallback) => {
      if (!hex || typeof hex !== 'string') return fallback;
      const m = hex.replace('#', '').match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
      return m ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255] : fallback;
    };

    let img = null, els = [], W = 0, H = 0, DPR = 1, raf = 0, visible = true, dirty = true, lastKey = '';
    const light = { x: 0, y: 0, set: false };
    let lastNow = performance.now();
    let accTime = 0;

    const loadImage = (src) => {
      img = null;
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => {
        gl.activeTexture(gl.TEXTURE0);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
        img = im;
        dirty = true;
      };
      im.src = src;
    };
    if (!(S.background in BUILT_IN)) loadImage(S.background);

    const box = () => (page ? { left: 0, top: 0, width: innerWidth, height: innerHeight } : host.getBoundingClientRect());

    const resize = () => {
      const b = box();
      DPR = Math.min(devicePixelRatio || 1, S.maxDpr);
      W = b.width;
      H = b.height;
      if (W < 1 || H < 1) return;
      canvas.width = Math.max(1, Math.round(W * DPR));
      canvas.height = Math.max(1, Math.round(H * DPR));
      gl.viewport(0, 0, canvas.width, canvas.height);
      dirty = true;
    };

    const refresh = () => {
      els = [...root.querySelectorAll(S.selector)];
      els.forEach((el) => {
        el.style.background = 'transparent';
        el.style.backdropFilter = el.style.webkitBackdropFilter = 'none';
      });
      dirty = true;
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.1, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;
      if (!visible || document.hidden) return;
      const origin = box();
      if (origin.width < 1 || origin.height < 1) return;
      if (Math.abs(origin.width - W) > 1 || Math.abs(origin.height - H) > 1) resize();

      const mode = S.background in BUILT_IN ? BUILT_IN[S.background] : img ? 2 : 3;
      const animated = S.background in BUILT_IN && !reduceMotion.matches && S.flowSpeed > 0;
      if (animated) accTime += dt * S.flowSpeed;

      const rects = [], radii = [];
      for (const el of els) {
        if (radii.length >= MAX) break;
        const b = el.getBoundingClientRect();
        const x = b.left - origin.left, y = b.top - origin.top;
        if (!b.width || y + b.height < -60 || y > H + 60 || x + b.width < -60 || x > W + 60) continue;
        rects.push(x, y, b.width, b.height);
        const cr = getComputedStyle(el).borderTopLeftRadius;
        radii.push(cr.endsWith('%') ? (parseFloat(cr) / 100) * Math.min(b.width, b.height) : parseFloat(cr) || 0);
      }

      const key = `${mode}|${S.bend}|${S.rim}|${S.rainbow}|${S.zoom}|${S.shine}|${S.shadow}|${S.flowSpeed}|${S.flowIntensity}|${S.colorA}|${S.colorB}|${S.colorC}|${rects.map(Math.round).join(',')}|${Math.round(light.x)},${Math.round(light.y)}|${Math.round(W)}x${Math.round(H)}`;
      if (!animated && !dirty && key === lastKey) return;
      lastKey = key;
      dirty = false;

      const isPearlMode = (mode === 4 || mode === 6);
      const colA = hexToRgb(S.colorA, isPearlMode ? [0.72, 0.49, 0.58] : [0.616, 0.294, 0.416]);
      const colB = hexToRgb(S.colorB, isPearlMode ? [0.48, 0.53, 0.60] : [0.278, 0.333, 0.412]);
      const colC = hexToRgb(S.colorC, isPearlMode ? [0.83, 0.71, 0.58] : [0.886, 0.773, 0.651]);

      const n = radii.length;
      while (rects.length < MAX * 4) rects.push(0, 0, 0, 0);
      while (radii.length < MAX) radii.push(0);
      gl.uniform2f(U.uRes, W, H);
      gl.uniform1f(U.uCanvasH, canvas.height);
      gl.uniform1f(U.uDpr, DPR);
      gl.uniform1f(U.uTime, reduceMotion.matches ? 4 : accTime);
      gl.uniform1i(U.uMode, mode);
      if (img) gl.uniform2f(U.uImgSize, img.naturalWidth, img.naturalHeight);
      gl.uniform1i(U.uCount, n);
      gl.uniform4fv(U.uRects, rects);
      gl.uniform1fv(U.uRadii, radii);
      gl.uniform1f(U.uBend, S.bend);
      gl.uniform1f(U.uRim, S.rim);
      gl.uniform1f(U.uDisp, S.rainbow);
      gl.uniform1f(U.uZoom, S.zoom);
      gl.uniform1f(U.uSpec, S.shine);
      gl.uniform1f(U.uShadow, S.shadow);
      gl.uniform1f(U.uFlowIntensity, S.flowIntensity);
      gl.uniform3f(U.uColorA, colA[0], colA[1], colA[2]);
      gl.uniform3f(U.uColorB, colB[0], colB[1], colB[2]);
      gl.uniform3f(U.uColorC, colC[0], colC[1], colC[2]);
      gl.uniform2f(U.uLight, light.set ? light.x : W * 0.28, light.set ? light.y : H * 0.18);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const onPointer = (e) => {
      const b = box();
      light.x = e.clientX - b.left;
      light.y = e.clientY - b.top;
      light.set = true;
    };
    const onResize = () => resize();
    const ro = new ResizeObserver(onResize);
    ro.observe(page ? document.documentElement : host);
    addEventListener('resize', onResize, { passive: true });
    addEventListener('pointermove', onPointer, { passive: true });
    const io = page ? null : new IntersectionObserver(([e]) => { visible = e.isIntersecting; dirty = true; }, { rootMargin: '120px' });
    io?.observe(host);

    resize();
    refresh();
    raf = requestAnimationFrame(frame);

    return {
      supported: true,
      canvas,
      set(next) {
        const bg = S.background;
        Object.assign(S, next);
        if (next.background && next.background !== bg && !(next.background in BUILT_IN)) loadImage(next.background);
        if (next.selector) refresh();
        if (next.maxDpr) resize();
        dirty = true;
      },
      refresh,
      destroy() {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io?.disconnect();
        removeEventListener('resize', onResize);
        removeEventListener('pointermove', onPointer);
        host?.removeAttribute('data-lg-ready');
        canvas.remove();
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      },
    };
  };

  let pageGlass = null;
  window.LiquidGlass = {
    create,
    init: (options) => (pageGlass = create(null, options)),
    set: (o) => pageGlass?.set(o),
    refresh: () => pageGlass?.refresh(),
  };
})();
