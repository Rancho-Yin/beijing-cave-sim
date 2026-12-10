// ============================================================================
// 《京华 · 天境》 Director's Cut Shaders (WebGL2 GLSL 300 es)
// 5 Spatial Dimensions + Photorealistic Relit Visitors + Floor Reflections & Shadows
// ============================================================================

const LED_VS = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aWorldPos;
layout(location = 2) in vec3 aNormal;
layout(location = 3) in vec2 aUV;
layout(location = 4) in float aFaceId;

uniform mat4 uMVP;

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUV;
out float vFaceId;

void main() {
  vWorldPos = aWorldPos;
  vNormal = aNormal;
  vUV = aUV;
  vFaceId = aFaceId;
  gl_Position = uMVP * vec4(aPos, 1.0);
}
`;

const LED_FS = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUV;
in float vFaceId;

uniform float uTime;
uniform int uAct;
uniform int uActPrev;
uniform float uBlend;
uniform vec2 uInteractPos;
uniform float uInteractActive;
uniform float uShowGrid;
uniform float uShowEdges;
uniform float uExposure;
uniform float uAlpha;

uniform sampler2D uTexAct1Ceiling;
uniform sampler2D uTexAct1Floor;
uniform sampler2D uTexGreatWallWalls;
uniform sampler2D uTexGreatWallFloor;
uniform sampler2D uTexAct2Walls;
uniform sampler2D uTexAct2Floor;
uniform sampler2D uTexAct3Walls;
uniform sampler2D uTexAct3Floor;
uniform sampler2D uTexAct4Fluid;

out vec4 fragColor;

const float PI = 3.14159265359;
const float HALF_X = 6.90;
const float ROOM_H = 9.7875;
const float HALF_Z = 5.40;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

vec2 mirrorUV(vec2 uv) {
  vec2 t = mod(uv, 2.0);
  return vec2(t.x > 1.0 ? 2.0 - t.x : t.x, clamp(uv.y, 0.002, 0.998));
}

float wallPanoramaU(vec3 wp, int fid) {
  float px;
  if (fid == 0) px = wp.x + HALF_X;
  else if (fid == 2) px = 13.8 + (HALF_Z - wp.z);
  else if (fid == 1) px = 24.6 + (HALF_X - wp.x);
  else px = 38.4 + (wp.z + HALF_Z);
  return px / 12.3;
}

vec3 sampleAdvected(sampler2D tex, vec2 uv, vec2 dir, float speed, float t) {
  float p0 = fract(t * speed);
  float p1 = fract(t * speed + 0.5);
  float w = abs(2.0 * p0 - 1.0);
  vec2 warp = vec2(noise2(uv * 4.0 + t * 0.12) - 0.5, noise2(uv * 4.0 - t * 0.10 + 7.3) - 0.5) * 0.055;
  vec3 c0 = texture(tex, mirrorUV(uv + dir * p0 * 0.32 + warp)).rgb;
  vec3 c1 = texture(tex, mirrorUV(uv + dir * p1 * 0.32 - warp)).rgb;
  return mix(c0, c1, w);
}

// ============================================================================
// DIMENSION 0: 维度一 · 宏观仰视 — 紫禁藻井穹宇 (Vertical Monumentality)
// ============================================================================
vec3 renderAct0(vec3 wp, int fid, float t) {
  if (fid == 4) {
    // 9.79m Ceiling: Radiant Taihedian / Tiantan Golden Dragon Caisson
    vec2 p = wp.xz / vec2(HALF_X, HALF_Z);
    float ang = t * 0.022;
    mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
    vec2 uv = (rot * (p * vec2(1.0, HALF_Z / HALF_X))) * 0.52 + 0.5;
    vec3 col = texture(uTexAct1Ceiling, clamp(uv, 0.002, 0.998)).rgb;
    float r = length(p);
    col *= (0.90 + 0.14 * sin(t * 1.6 - r * 2.8));
    col += vec3(1.0, 0.82, 0.38) * exp(-r * 2.6) * (0.24 + 0.08 * sin(t * 2.1));
    return col;
  }

  if (fid == 5) {
    // 149m² Floor: Dark Imperial Golden Bricks + White-Marble Dragon Danbi Medallion
    vec2 uv = vec2((wp.x + HALF_X) / (2.0 * HALF_X), (wp.z + HALF_Z) / (2.0 * HALF_Z));
    vec3 col = texture(uTexAct1Floor, clamp(uv, 0.002, 0.998)).rgb;
    float r = length(wp.xz / vec2(HALF_X, HALF_Z));
    col += vec3(1.0, 0.76, 0.32) * exp(-r * 1.7) * 0.14;
    if (uInteractActive > 0.5) {
      float d = length(wp.xz - uInteractPos);
      float rip = sin(d * 9.0 - t * 5.8) * exp(-d * 0.9);
      col += vec3(1.0, 0.80, 0.38) * (max(rip, 0.0) * 0.36 + exp(-d * 1.4) * 0.30);
    }
    return col;
  }

  // 4 Walls: Monumental Crimson-Lacquer Columns + Volumetric Golden God-Rays from Caisson + Imperial Hall Depth
  float u = wallPanoramaU(wp, fid);
  float hNorm = wp.y / ROOM_H;
  float v = 1.0 - hNorm;
  vec3 bg = texture(uTexAct2Walls, mirrorUV(vec2(u, v))).rgb * vec3(1.18, 0.95, 0.68) * 0.78;

  // Monumental crimson-gold architectural pillars framing the 9.79m vertical height (every ~3.075m)
  float colPhase = fract(u * 4.0) - 0.5;
  float colMask = smoothstep(0.085, 0.068, abs(colPhase));
  float cylShade = sqrt(max(0.0, 1.0 - pow(colPhase / 0.085, 2.0)));
  vec3 pillarCol = mix(vec3(0.18, 0.025, 0.02), vec3(0.56, 0.09, 0.06), cylShade);
  // Gilded golden rings & plinths on pillars
  float goldBand = smoothstep(0.018, 0.0, abs(hNorm - 0.14)) + smoothstep(0.025, 0.0, abs(hNorm - 0.82)) + smoothstep(0.02, 0.0, abs(hNorm - 0.87));
  pillarCol += vec3(1.0, 0.78, 0.34) * goldBand * (0.5 + 0.5 * cylShade);
  // White marble column plinth at bottom
  if (hNorm < 0.13) {
    pillarCol = mix(pillarCol, vec3(0.58, 0.54, 0.48) * (0.5 + 0.5 * cylShade), smoothstep(0.13, 0.11, hNorm));
  }

  // Ornate gilded entablature / Dougong beam crown along top 12%
  vec3 col = mix(bg, pillarCol, colMask);
  if (hNorm > 0.85) {
    float crown = smoothstep(0.85, 0.91, hNorm);
    float filigree = 0.5 + 0.5 * sin(u * 120.0) * cos(hNorm * 140.0);
    vec3 beamCol = mix(vec3(0.05, 0.12, 0.28), vec3(0.92, 0.70, 0.28), filigree * 0.65);
    col = mix(col, beamCol, crown * 0.82);
  }

  // Soft volumetric golden light rays streaming down from the 9.79m caisson!
  float ray = pow(max(0.0, sin(u * 18.0 + hNorm * 3.0 + sin(t * 0.35))), 4.0) * smoothstep(0.1, 0.95, hNorm);
  col += vec3(1.0, 0.78, 0.34) * ray * 0.16;
  return col;
}

// ============================================================================
// DIMENSION 1: 维度二 · 悬空云渊 — 万里长城破晓 (Abyssal Ground-Drop Illusion)
// ============================================================================
vec3 renderAct1(vec3 wp, int fid, float t) {
  if (fid == 4) {
    // Ceiling: High-altitude dawn storm-clouds parting with golden sunrise god-ray zenith
    vec2 p = wp.xz * 0.22;
    float c1 = noise2(p + vec2(t * 0.035, t * 0.015));
    float c2 = noise2(p * 2.4 - vec2(t * 0.04, -t * 0.02));
    float cloud = c1 * 0.65 + c2 * 0.35;
    vec3 indigo = vec3(0.03, 0.055, 0.12);
    vec3 goldCloud = vec3(0.85, 0.52, 0.22);
    vec3 col = mix(indigo, goldCloud, smoothstep(0.42, 0.88, cloud) * 0.55);
    // Radiant dawn sun-break at one end of the sky
    float sun = exp(-length(wp.xz - vec2(3.0, -1.5)) * 0.22);
    col += vec3(1.0, 0.74, 0.35) * sun * 0.55;
    return col;
  }

  if (fid == 5) {
    // Floor: Heart-stopping 150m Suspended Glass-Deck over Great Wall Mountain Abyss & Clouds!
    vec2 uv = vec2((wp.x + HALF_X) / (2.0 * HALF_X), (wp.z + HALF_Z) / (2.0 * HALF_Z));
    // Subtle slow cloud drift parallax over the canyon
    vec3 col = texture(uTexGreatWallFloor, clamp(uv, 0.002, 0.998)).rgb;
    float mist = noise2(wp.xz * 0.55 + vec2(t * 0.08, -t * 0.05)) * 0.6 + noise2(wp.xz * 1.3 - t * 0.06) * 0.4;
    col = mix(col, vec3(0.85, 0.66, 0.44), smoothstep(0.55, 0.92, mist) * 0.22);
    // Subtle glass-deck edge framing glow + interactive cloud parting under visitor footsteps
    if (uInteractActive > 0.5) {
      float d = length(wp.xz - uInteractPos);
      float ring = smoothstep(0.10, 0.0, abs(d - fract(t * 0.6) * 2.2)) * exp(-d * 0.6);
      col += vec3(1.0, 0.82, 0.45) * (ring * 0.45 + exp(-d * 1.8) * 0.22);
    }
    return col;
  }

  // 4 Walls: 360° Jinshanling / Jiankou Great Wall Dawn Sea of Clouds & Golden God-Rays
  float u = wallPanoramaU(wp, fid);
  float v = 1.0 - (wp.y / ROOM_H);
  // Ultra-subtle breathing parallax drift (zero motion sickness)
  vec3 col = texture(uTexGreatWallWalls, mirrorUV(vec2(u + sin(t * 0.05) * 0.004, v))).rgb;
  // Breathing golden sunrise light pulse
  float warmPulse = 0.96 + 0.07 * sin(t * 0.9 + u * 2.0);
  col *= warmPulse;
  // Smooth blend into dawn indigo ceiling at very top
  float topFade = smoothstep(0.88, 1.0, wp.y / ROOM_H);
  col = mix(col, vec3(0.035, 0.06, 0.125), topFade * 0.55);
  return col;
}

// ============================================================================
// DIMENSION 2: 维度三 · 微观围合 — 故宫暗夜初雪 (Intimate Micro-Climate)
// ============================================================================
vec3 renderAct2(vec3 wp, int fid, float t) {
  if (fid == 4) {
    vec2 p = wp.xz * 0.22;
    float c = noise2(p + vec2(t * 0.04, t * 0.02)) * 0.6 + noise2(p * 2.3 - t * 0.05) * 0.4;
    vec3 sky = mix(vec3(0.015, 0.028, 0.065), vec3(0.055, 0.095, 0.175), c);
    sky += vec3(0.22, 0.32, 0.48) * exp(-length(wp.xz) * 0.28) * 0.30;
    return sky;
  }

  if (fid == 5) {
    vec2 uv = vec2((wp.x + HALF_X) / (2.0 * HALF_X), (wp.z + HALF_Z) / (2.0 * HALF_Z));
    vec3 col = texture(uTexAct2Floor, clamp(uv, 0.002, 0.998)).rgb;
    if (uInteractActive > 0.5) {
      float d = length(wp.xz - uInteractPos);
      float sweep = exp(-d * 1.15);
      col = mix(col, col * vec3(0.62, 0.60, 0.56) + vec3(0.92, 0.52, 0.18) * 0.36, sweep * 0.85);
    }
    return col;
  }

  float u = wallPanoramaU(wp, fid);
  float v = 1.0 - (wp.y / ROOM_H);
  vec3 col = texture(uTexAct2Walls, mirrorUV(vec2(u, v))).rgb;
  col *= (0.96 + 0.06 * sin(t * 2.3 + u * 5.0));
  float topFade = smoothstep(0.88, 1.0, wp.y / ROOM_H);
  col = mix(col, vec3(0.022, 0.042, 0.095), topFade * 0.72);
  return col;
}

// ============================================================================
// DIMENSION 3: 维度四 · 时空折叠 — 长安街光轨 & CBD 夜景 (Kinetic Horizon)
// ============================================================================
vec3 renderAct3(vec3 wp, int fid, float t) {
  if (fid == 4) {
    vec2 p = wp.xz * 0.20;
    float aur = noise2(p + vec2(t * 0.05, -t * 0.03)) * 0.65 + noise2(p * 2.5 + t * 0.06) * 0.35;
    vec3 col = vec3(0.012, 0.022, 0.055);
    col += mix(vec3(0.08, 0.45, 0.72), vec3(0.85, 0.62, 0.24), 0.35) * smoothstep(0.45, 0.85, aur) * 0.32;
    return col;
  }

  if (fid == 5) {
    vec2 uv = vec2((wp.x + HALF_X) / (2.0 * HALF_X), (wp.z + HALF_Z) / (2.0 * HALF_Z));
    vec3 col = texture(uTexAct3Floor, clamp(uv, 0.002, 0.998)).rgb;
    float band = exp(-abs(wp.z) * 0.75);
    float dir = (wp.z > 0.0) ? 1.0 : -1.0;
    float streak = pow(max(0.0, sin(wp.x * 1.4 - t * 4.5 * dir + sin(wp.z * 3.0))), 8.0) * band;
    vec3 pulseCol = (dir > 0.0) ? vec3(1.0, 0.68, 0.25) : vec3(1.0, 0.22, 0.18);
    col += pulseCol * streak * 0.35;
    if (uInteractActive > 0.5) {
      float d = length(wp.xz - uInteractPos);
      float ring = smoothstep(0.12, 0.0, abs(d - fract(t * 0.8) * 2.6)) * exp(-d * 0.5);
      col += vec3(0.22, 0.85, 1.0) * (ring * 0.65 + exp(-d * 1.5) * 0.28);
    }
    return col;
  }

  float u = wallPanoramaU(wp, fid);
  float v = 1.0 - (wp.y / ROOM_H);
  vec3 col = texture(uTexAct3Walls, mirrorUV(vec2(u + sin(t * 0.08) * 0.004, v))).rgb;
  float sweep = pow(max(0.0, sin(wp.y * 0.55 - t * 1.4)), 6.0);
  col += vec3(0.16, 0.55, 0.82) * sweep * 0.09 * smoothstep(0.05, 0.75, wp.y / ROOM_H);
  float topFade = smoothstep(0.90, 1.0, wp.y / ROOM_H);
  col = mix(col, vec3(0.015, 0.025, 0.06), topFade * 0.65);
  return col;
}

// ============================================================================
// DIMENSION 4: 维度五 · 无界消融 — 东方粒子宇宙 (4D Boundary Dissolution)
// ============================================================================
vec3 renderAct4(vec3 wp, int fid, float t) {
  vec3 center = vec3(0.0, ROOM_H * 0.5, 0.0);
  vec3 d = normalize(wp - center);
  float theta = atan(d.z, d.x) / (2.0 * PI) + 0.5;
  float phi = acos(clamp(d.y, -1.0, 1.0)) / PI;
  vec2 uv = vec2(theta * 2.0, phi);

  if (uInteractActive > 0.5) {
    vec3 attr = vec3(uInteractPos.x, 1.0, uInteractPos.y);
    float dist = length(wp - attr);
    uv += vec2(sin(t * 2.0 + dist), cos(t * 1.7 + dist)) * exp(-dist * 0.42) * 0.08;
  }

  vec3 col = sampleAdvected(uTexAct4Fluid, uv, vec2(0.85, 0.25), 0.065, t);
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  col += col * smoothstep(0.45, 0.9, luma) * 0.35;
  return col;
}

vec3 evalAct(int act, vec3 wp, int fid, float t) {
  if (act == 0) return renderAct0(wp, fid, t);
  if (act == 1) return renderAct1(wp, fid, t);
  if (act == 2) return renderAct2(wp, fid, t);
  if (act == 3) return renderAct3(wp, fid, t);
  return renderAct4(wp, fid, t);
}

void main() {
  int fid = int(vFaceId + 0.5);
  vec3 colA = evalAct(uAct, vWorldPos, fid, uTime);
  vec3 col = colA;
  if (uBlend < 0.999) {
    vec3 colPrev = evalAct(uActPrev, vWorldPos, fid, uTime);
    col = mix(colPrev, colA, smoothstep(0.0, 1.0, uBlend));
  }

  col *= uExposure;

  // Engineering Overlay 1: Exact 600 × 337.5 mm Cabinet Seam Grid (3,850 cabinets)
  if (uShowGrid > 0.5) {
    vec2 cell;
    if (fid == 0 || fid == 1) cell = vec2((vWorldPos.x + HALF_X) / 0.600, vWorldPos.y / 0.3375);
    else if (fid == 2 || fid == 3) cell = vec2((vWorldPos.z + HALF_Z) / 0.600, vWorldPos.y / 0.3375);
    else cell = vec2((vWorldPos.x + HALF_X) / 0.600, (vWorldPos.z + HALF_Z) / 0.3375);
    vec2 gf = abs(fract(cell) - 0.5);
    float gridLine = max(smoothstep(0.465, 0.495, gf.x), smoothstep(0.455, 0.495, gf.y));
    col = mix(col, vec3(0.45, 0.88, 1.0), gridLine * 0.42);
  }

  // Engineering Overlay 2: 12 Architectural Room Edges
  if (uShowEdges > 0.5) {
    float e = smoothstep(0.004, 0.0005, min(min(vUV.x, 1.0 - vUV.x), min(vUV.y, 1.0 - vUV.y)));
    col = mix(col, vec3(0.98, 0.80, 0.42), e * 0.5);
  }

  fragColor = vec4(col, uAlpha);
}
`;

// ---- 3D Volumetric Particle System ----
const PARTICLE_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aSeed;
layout(location = 1) in float aSize;

uniform mat4 uMVP;
uniform float uTime;
uniform int uAct;
uniform vec2 uInteractPos;
uniform float uInteractActive;

out float vAlpha;
out vec3 vColor;

void main() {
  float t = uTime;
  vec3 pos;

  if (uAct == 2) {
    // Dimension 3: Gentle 3D falling snow throughout the entire 13.8 × 10.8 × 9.79m volume
    float y = fract(aSeed.y - t * (0.045 + aSeed.x * 0.035)) * 9.7875;
    float x = (aSeed.x - 0.5) * 13.4 + sin(t * 0.6 + aSeed.z * 18.0) * 0.45;
    float z = (aSeed.z - 0.5) * 10.4 + cos(t * 0.5 + aSeed.x * 16.0) * 0.45;
    pos = vec3(x, y, z);
    vColor = vec3(0.94, 0.97, 1.0);
    vAlpha = 0.72 * smoothstep(0.0, 0.6, y) * smoothstep(9.78, 9.0, y);
  } else if (uAct == 0) {
    // Dimension 1: Rising imperial golden incense/dust motes floating up toward 9.79m caisson
    float y = fract(aSeed.y + t * (0.022 + aSeed.z * 0.02)) * 9.7875;
    float x = (aSeed.x - 0.5) * 13.0 + sin(t * 0.4 + aSeed.y * 12.0) * 0.3;
    float z = (aSeed.z - 0.5) * 10.0 + cos(t * 0.35 + aSeed.x * 12.0) * 0.3;
    pos = vec3(x, y, z);
    vColor = vec3(1.0, 0.82, 0.42);
    vAlpha = 0.55 * (0.5 + 0.5 * sin(t * 2.0 + aSeed.x * 30.0));
  } else if (uAct == 1) {
    // Dimension 2: Golden sunrise mist & mountain breeze dust drifting laterally
    float x = fract(aSeed.x + t * (0.025 + aSeed.z * 0.015)) * 13.4 - 6.7;
    float y = aSeed.y * 9.2 + 0.3 + sin(t * 0.45 + aSeed.x * 10.0) * 0.25;
    float z = (aSeed.z - 0.5) * 10.2;
    pos = vec3(x, y, z);
    vColor = mix(vec3(1.0, 0.76, 0.38), vec3(0.85, 0.90, 1.0), aSeed.y);
    vAlpha = 0.45 * (0.5 + 0.5 * sin(t * 1.8 + aSeed.z * 20.0));
  } else if (uAct == 3) {
    // Dimension 4: Ascending cyber light motes around CBD skyline
    float y = fract(aSeed.y + t * (0.04 + aSeed.x * 0.03)) * 9.7875;
    float x = (aSeed.x - 0.5) * 13.2;
    float z = (aSeed.z - 0.5) * 10.2;
    pos = vec3(x, y, z);
    vColor = mix(vec3(0.25, 0.85, 1.0), vec3(1.0, 0.72, 0.28), step(0.55, aSeed.z));
    vAlpha = 0.48 * (0.5 + 0.5 * sin(t * 3.0 + aSeed.y * 25.0));
  } else {
    // Dimension 5: Swirling Refik Anadol pigment particles reacting to cursor
    float ang = t * (0.18 + aSeed.z * 0.15) + aSeed.x * 6.2831;
    float rad = 1.2 + aSeed.x * 5.2;
    float y = fract(aSeed.y + sin(t * 0.3 + aSeed.x * 10.0) * 0.08 + t * 0.015) * 9.2 + 0.3;
    pos = vec3(cos(ang) * rad, y, sin(ang) * rad * 0.8);
    if (uInteractActive > 0.5) {
      vec3 toCursor = vec3(uInteractPos.x, 1.5, uInteractPos.y) - pos;
      pos += normalize(toCursor + 0.01) * exp(-length(toCursor) * 0.35) * 0.8;
    }
    vColor = mix(vec3(0.18, 0.88, 0.78), vec3(1.0, 0.78, 0.32), aSeed.z);
    vAlpha = 0.65;
  }

  vec4 clip = uMVP * vec4(pos, 1.0);
  gl_Position = clip;
  gl_PointSize = clamp((aSize * 46.0) / max(clip.w, 0.5), 1.5, 10.5);
}
`;

const PARTICLE_FS = `#version 300 es
precision highp float;
in float vAlpha;
in vec3 vColor;
out vec4 fragColor;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.05, d);
  fragColor = vec4(vColor, soft * vAlpha);
}
`;

// ---- Photorealistic Relit Visitor Billboard Shader (with LED Rim-Light & Floor Reflection) ----
const VISITOR_VS = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aQuad; // x in [-0.5, 0.5], y in [0, 1]

uniform mat4 uMVP;
uniform vec3 uBasePos;     // world (x, 0, z)
uniform vec3 uRight;       // horizontal camera right vector
uniform vec2 uSize;        // (widthM, heightM)
uniform float uFlipX;      // +1 or -1
uniform float uIsReflect;  // 0 = standing visitor, 1 = glossy floor reflection

out vec2 vUV;
out float vHeightNorm;

void main() {
  float h = (uIsReflect > 0.5) ? (-aQuad.y * uSize.y * 0.72) : (aQuad.y * uSize.y);
  vec3 worldPos = uBasePos + uRight * (aQuad.x * uSize.x) + vec3(0.0, h, 0.0);
  // Slight offset above y=0 for reflection planar projection? Actually keep y slightly below 0?
  // Wait: the opaque floor is at y=0, so floor reflection MUST sit cleanly ON the floor plane OR render with depth test off right after floor!
  // Let's project reflection onto a tilted/planar strip right above y=0.005 so depth buffer doesn't clip it!
  if (uIsReflect > 0.5) {
    // Flatten onto floor plane extending slightly toward viewer? Better: render vertically inverted with depthFunc=ALWAYS before visitors, or flatten cleanly!
    // Vertical inverted reflection rendered with depthMask=false & depthTest=false right after floor looks 100% physically accurate like a true mirror!
    worldPos = uBasePos + uRight * (aQuad.x * uSize.x) + vec3(0.0, -aQuad.y * uSize.y * 0.78, 0.0);
  }
  float u = (uFlipX < 0.0) ? (0.5 - aQuad.x) : (aQuad.x + 0.5);
  vUV = vec2(u, 1.0 - aQuad.y);
  vHeightNorm = aQuad.y;
  gl_Position = uMVP * vec4(worldPos, 1.0);
}
`;

const VISITOR_FS = `#version 300 es
precision highp float;

in vec2 vUV;
in float vHeightNorm;

uniform sampler2D uTex;
uniform vec3 uAmbientColor; // LED room bounce color
uniform vec3 uRimColor;     // Bright LED backlit rim color
uniform float uIsReflect;

out vec4 fragColor;

void main() {
  vec4 tex = texture(uTex, vUV);
  if (tex.a < 0.06) discard;

  // Soft, multi-tap physical LED ambient wrap (feathered inward so it never looks like a 1px sticker outline!)
  vec2 px = vec2(1.0) / vec2(textureSize(uTex, 0));
  float aAvg = (
    texture(uTex, vUV + vec2(-px.x * 4.5, 0.0)).a +
    texture(uTex, vUV + vec2( px.x * 4.5, 0.0)).a +
    texture(uTex, vUV + vec2(0.0, -px.y * 5.0)).a +
    texture(uTex, vUV + vec2(-px.x * 2.5, -px.y * 3.0)).a +
    texture(uTex, vUV + vec2( px.x * 2.5, -px.y * 3.0)).a
  ) * 0.2;
  float softRim = smoothstep(0.96, 0.25, aAvg) * smoothstep(0.18, 0.85, vHeightNorm);

  // Preserve bright internal self-emissive pixels (e.g. glowing smartphone screen!)
  float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
  float selfLit = smoothstep(0.68, 0.90, luma);

  // Relight studio-captured visitor into dark backlit LED CAVE!
  vec3 relit = tex.rgb * (0.26 + 0.34 * uAmbientColor) * (0.72 + 0.36 * vHeightNorm);
  // Subtle physical LED backlit glow softly wrapping shoulders & hair (none on shoes)
  relit += uRimColor * softRim * 0.32;
  // Subtle LED floor up-bounce on lower trousers/shoes
  relit += uAmbientColor * 0.12 * exp(-vHeightNorm * 4.2);
  // Keep smartphone screen brightly glowing!
  relit = mix(relit, tex.rgb * 1.18 + uRimColor * 0.18, selfLit);

  if (uIsReflect > 0.5) {
    // Glossy COB LED floor planar reflection: fades quickly with distance from shoes
    float fade = exp(-vHeightNorm * 3.4) * 0.30;
    fragColor = vec4(relit * 0.75, tex.a * fade);
  } else {
    fragColor = vec4(relit, tex.a);
  }
}
`;

// ---- Ground Contact Shadow Shader (grounds every visitor's shoes onto the floor) ----
const SHADOW_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuad; // [-0.5, 0.5] x [0, 1] -> remap to [-1, 1]
uniform mat4 uMVP;
uniform vec3 uBasePos;
uniform vec2 uRadius;
out vec2 vLocal;
void main() {
  vLocal = vec2(aQuad.x * 2.0, (aQuad.y - 0.5) * 2.0);
  vec3 pos = uBasePos + vec3(vLocal.x * uRadius.x, 0.006, vLocal.y * uRadius.y);
  gl_Position = uMVP * vec4(pos, 1.0);
}
`;

const SHADOW_FS = `#version 300 es
precision highp float;
in vec2 vLocal;
out vec4 fragColor;
void main() {
  float d = length(vLocal);
  if (d > 1.0) discard;
  float a = smoothstep(1.0, 0.0, d);
  fragColor = vec4(0.0, 0.0, 0.0, a * a * 0.52);
}
`;
