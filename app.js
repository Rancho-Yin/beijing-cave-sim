// ============================================================================
// 《京华 · 天境》 Director's Cut — Six-Sided LED CAVE Digital Twin Simulator
// 5 Spatial Dimensions + Photorealistic Relit Visitors + Glossy Floor Reflections
// ============================================================================

const HALF_X = 6.90;    // 13.80m / 2 (23 × 600mm)
const ROOM_H = 9.7875;  // 9.7875m    (29 × 337.5mm)
const HALF_Z = 5.40;    // 10.80m / 2 (18 × 600mm / 32 × 337.5mm)

// Exact aspect ratios & real human heights for the 4 RGBA studio visitor cutouts
const VISITOR_SPECS = [
  { url: "textures/visitor_0.png", aspect: 0.3177, height: 1.79, shadowRx: 0.38, shadowRz: 0.24 }, // VIP Executive
  { url: "textures/visitor_1.png", aspect: 0.3308, height: 1.68, shadowRx: 0.36, shadowRz: 0.24 }, // Woman filming with phone
  { url: "textures/visitor_2.png", aspect: 0.5255, height: 1.76, shadowRx: 0.58, shadowRz: 0.28 }, // Couple holding hands
  { url: "textures/visitor_3.png", aspect: 0.5814, height: 1.75, shadowRx: 0.62, shadowRz: 0.28 }  // Parent & child
];

// Curated cinematic architectural-viz staging positions on the 13.8m × 10.8m floor
const STAGED_VISITORS = [
  { type: 1, x:  0.6, z: -0.4, flip:  1, sway: 0.4 }, // Woman holding phone right in the hero frame!
  { type: 2, x:  2.7, z: -1.6, flip:  1, sway: 1.7 }, // Couple admiring the 9.79m ceiling
  { type: 0, x: -1.4, z: -2.2, flip:  1, sway: 2.9 }, // VIP Executive looking up
  { type: 3, x:  2.1, z:  1.4, flip:  1, sway: 4.1 }, // Parent & child exploring the floor
  { type: 1, x: -3.2, z: -0.6, flip: -1, sway: 0.9 },
  { type: 0, x:  4.2, z:  0.2, flip: -1, sway: 3.4 },
  { type: 2, x: -0.4, z:  2.5, flip:  1, sway: 5.0 },
  { type: 3, x: -4.1, z: -2.6, flip:  1, sway: 2.1 },
  { type: 0, x:  0.8, z: -3.4, flip: -1, sway: 1.2 },
  { type: 1, x:  4.6, z: -2.8, flip:  1, sway: 3.8 },
  // Additional crowd up to 22 groups (~32 people)
  { type: 2, x: -2.6, z:  1.8, flip: -1, sway: 0.5 },
  { type: 0, x:  3.4, z:  2.8, flip:  1, sway: 2.4 },
  { type: 1, x: -4.8, z:  1.2, flip:  1, sway: 4.6 },
  { type: 3, x:  1.4, z:  3.4, flip: -1, sway: 1.9 },
  { type: 0, x: -1.8, z: -3.8, flip:  1, sway: 3.1 },
  { type: 2, x:  5.0, z:  1.6, flip: -1, sway: 0.8 },
  { type: 1, x: -3.6, z:  3.2, flip:  1, sway: 5.3 },
  { type: 3, x:  3.2, z: -3.5, flip:  1, sway: 2.7 },
  { type: 0, x: -5.2, z: -1.1, flip: -1, sway: 1.5 },
  { type: 2, x: -0.6, z: -1.1, flip:  1, sway: 4.0 },
  { type: 1, x:  1.9, z: -0.1, flip: -1, sway: 2.2 },
  { type: 0, x: -2.2, z:  0.3, flip:  1, sway: 3.7 }
];

// One-click VFX Director Camera Presets
const CAM_PRESETS = {
  hero:   { mode: "inside",   pos: [-4.9, 1.68,  3.5], yaw: -0.58, pitch:  0.19, fov: 78 },
  zenith: { mode: "inside",   pos: [-2.6, 1.45,  2.2], yaw: -0.52, pitch:  0.76, fov: 86 },
  abyss:  { mode: "inside",   pos: [-4.2, 2.35,  3.1], yaw: -0.56, pitch: -0.44, fov: 80 },
  cutaway:{ mode: "cutaway" },
  unfolded:{ mode: "unfolded" }
};

// 5 Spatial Dimensions × World-Class VFX Director Notes
const EXPERT_DATA = [
  {
    tag: "维度 01 · 宏观仰视（Vertical Monumentality）",
    title: "紫禁藻井穹宇 · 9.79m 崇高尺度",
    ambient: [0.95, 0.68, 0.30],
    rim:     [1.00, 0.84, 0.46],
    director: {
      badge: "世界顶级视效导演 · 空间维度策略",
      html: `
        <p><strong>维度破局：</strong>9.79m（近三层楼）是这个空间最昂贵的稀缺资产。顶级视效导演绝不平铺画面，而是用<strong>四墙通天朱红巨柱 + 顶部太和殿盘龙藻井</strong>把视线强制拉向苍穹。</p>
        <ul>
          <li>人在 9.79m 穹顶与 149 ㎡ 御窑金砖丹陛之间显得极其渺小，瞬间建立<strong>“神圣东方殿堂”的压迫感与仪式感</strong>。</li>
        </ul>`
    },
    aesthetic: {
      badge: "光影审美 · 真实人物与环境融合",
      html: `
        <p><strong>所见即所得：</strong>观察前景观展人物的肩膀与发丝——采用<strong>明暗对照法（Chiaroscuro）</strong>与真实背光 LED 边缘反光，配合地屏微弱倒影，让客户一眼看到建成后的真实实拍质感。</p>`
    },
    content: {
      badge: "前沿生成工具链（SOTA 2025–2026）",
      html: `
        <ul>
          <li><strong>古建写实资产</strong>：激光点云扫描 + <strong>3D Gaussian Splatting (Postshot)</strong> 导入 UE5.5 Nanite/Lumen。</li>
          <li><strong>顶屏 11K 藻井</strong>：Houdini 参数化榫卯 + ComfyUI/Flux + <strong>SUPIR 16K 无损超分</strong>金箔彩画纹理。</li>
        </ul>`
    },
    tech: {
      badge: "现场工程落地",
      html: `
        <ul>
          <li>1/2 逻辑渲染（16 路 4K@60fps），4–5 台 <strong>RTX 6000 Ada + Quadro Sync II</strong> 跑 UE5 nDisplay 硬件锁帧。</li>
          <li>顶部全景声营造巨型殿堂混响，脚下踩中丹陛触发金色涟漪与编钟泛音。</li>
        </ul>`
    }
  },
  {
    tag: "维度 02 · 悬空云渊（Abyssal Ground-Drop）",
    title: "万里长城破晓 · 149㎡ 抽空地板奇观",
    ambient: [0.92, 0.62, 0.34],
    rim:     [1.00, 0.78, 0.42],
    director: {
      badge: "世界顶级视效导演 · 物理重力劫持",
      html: `
        <p><strong>全场最震撼的维度反转：</strong>普通团队只把地屏当“装饰垫布”，顶级视效导演直接<strong>“抽空地板”</strong>——脚下 149 ㎡ 化作 150 米高空透明云台，万里长城就在游客鞋底之下蜿蜒穿云！</p>
        <ul>
          <li>点击上方 <strong>「⬇️ 悬空地屏」</strong> 机位，立刻感受站在云渊之上的腿软失重感，同时零剧烈镜头晃动（老人小孩 100% 不晕）。</li>
        </ul>`
    },
    aesthetic: {
      badge: "光影审美 · 丹尼斯·维伦纽瓦式史诗破晓",
      html: `
        <p><strong>IMAX 级冷暖史诗调色：</strong>深靛蓝风暴云层被破晓第一缕万丈金光（God Rays）劈开，金色云海包裹脚下暗色长城山脊，大气磅礴、毫无廉价旅游宣传片感。</p>`
    },
    content: {
      badge: "前沿生成工具链（SOTA 2025–2026）",
      html: `
        <ul>
          <li><strong>真 3D 地形</strong>：金山岭/箭扣长城实景无人机倾斜摄影 + <strong>3DGS / World Machine</strong> 还原真实山脊。</li>
          <li><strong>动态云海与丁达尔光</strong>：Houdini VDB 体积云解算 + UE5 实时体积雾，支持 360° 零接缝慢速云流。</li>
        </ul>`
    },
    tech: {
      badge: "现场工程落地",
      html: `
        <ul>
          <li>地屏选用<strong>防眩光哑光 COB 承重地砖屏</strong>（≥2 吨/㎡），既防踩滑，又保留恰到好处的微弱人影倒影。</li>
          <li>联动顶部微风风机模拟山巅晨风 + 24.4 声道雄鹰掠过头顶音效。</li>
        </ul>`
    }
  },
  {
    tag: "维度 03 · 微观围合（Intimate Micro-Climate）",
    title: "故宫暗夜初雪 · 电影级雪夜爆款",
    ambient: [0.42, 0.56, 0.85],
    rim:     [0.86, 0.92, 1.00],
    director: {
      badge: "世界顶级视效导演 · 空间收缩与情绪留白",
      html: `
        <p><strong>张弛有度的导演节奏：</strong>经历长城宏大开阔后，迅速把 780 ㎡ 空间“收缩”成一座静谧私密的深宫夜雪庭院。</p>
        <ul>
          <li>这是全馆<strong>抖音/小红书自发传播率第一的“印钞机”场景</strong>：游客举手机拍雪景、脚下扫开积雪露出暖灯青砖，情绪价值拉满。</li>
        </ul>`
    },
    aesthetic: {
      badge: "光影审美 · 普鲁士蓝 × 暗朱红 × 暖橙宫灯",
      html: `
        <p><strong>极度克制的电影级暗调：</strong>全画面平均亮度（APL）仅 22%，彻底消除六面屏互反光，红墙、角楼覆雪与暖灯倒影质感如电影胶片般深邃。</p>`
    },
    content: {
      badge: "前沿生成工具链（SOTA 2025–2026）",
      html: `
        <ul>
          <li>UE5.5 Lumen 写实渲染红墙角楼 + <strong>Niagara GPU 三维飘雪</strong>（从 9.79m 顶屏连续落入地屏）。</li>
          <li>地屏积雪交互采用 UE5 RenderTarget 实时绘制，脚步划过自动融雪/扫雪。</li>
        </ul>`
    },
    tech: {
      badge: "现场工程落地",
      html: `
        <ul>
          <li>6 颗顶部 <strong>Ouster/Hokuyo 激光雷达</strong>实现 50 人并发扫雪（延迟 &lt;28ms）。</li>
          <li>DMX512 联动空调略降出风温度 + 冷松木香氛 + 脚底踩雪“嘎吱”定位音效。</li>
        </ul>`
    }
  },
  {
    tag: "维度 04 · 时空折叠（Kinetic Horizon）",
    title: "长安街 & CBD · 云端光轨三维闭环",
    ambient: [0.22, 0.62, 0.92],
    rim:     [0.45, 0.86, 1.00],
    director: {
      badge: "世界顶级视效导演 · 地墙顶能量闭环",
      html: `
        <p><strong>告别眩晕的未来感：</strong>脚下长安街红金光轨沿 13.8m 中轴高速流淌，能量顺着四墙中国尊与 CBD 摩天楼的垂直灯带直冲 9.79m 顶屏——<strong>画面极速律动，但观众站立如履平地</strong>。</p>`
    },
    aesthetic: {
      badge: "光影审美 · 东方暗黑奢华都会",
      html: `
        <p><strong>高定都市视觉：</strong>冷峻深海蓝玻璃幕墙 + 冰青色建筑扫光 + 长安街炽热红金车流，兼具首都庄重气质与国际顶级数字剧场的现代冲击力。</p>`
    },
    content: {
      badge: "前沿生成工具链（SOTA 2025–2026）",
      html: `
        <ul>
          <li>倾斜摄影 + 3DGS 获取真实北京 CBD 城市白模，Houdini Solaris/Karma XPU 渲染电影级光轨与幕墙光影（NotchLC 切片）。</li>
        </ul>`
    },
    tech: {
      badge: "现场工程落地",
      html: `
        <ul>
          <li>SMPTE 时间码精准同步交响电子乐与楼宇灯光卡点，误差 &lt;1 帧；P1.25 COB 高对比度确保暗夜无光晕。</li>
        </ul>`
    }
  },
  {
    tag: "维度 05 · 无界消融（4D Boundary Dissolution）",
    title: "东方粒子宇宙 · Refik Anadol × 千里江山",
    ambient: [0.20, 0.78, 0.72],
    rim:     [0.98, 0.80, 0.38],
    director: {
      badge: "世界顶级视效导演 · 抹除 12 条物理边界",
      html: `
        <p><strong>世界级当代艺术终章：</strong>彻底消融 13.8×10.8×9.79m 房间的全部物理墙角，把《千里江山图》矿物石绿、青金与 24K 液态金沙化作 360° 翻涌的数据流体雕塑，让观众在敬畏与震撼中离场。</p>`
    },
    aesthetic: {
      badge: "光影审美 · 矿物微粒 × 液态黄金",
      html: `
        <p><strong>对标 MoMA / Las Vegas Sphere：</strong>用百万级微观矿物颜料颗粒的高光层次替代廉价光效，将宋代山水美学升华为全球最高水准的当代数字艺术。</p>`
    },
    content: {
      badge: "前沿生成工具链（SOTA 2025–2026）",
      html: `
        <ul>
          <li>定制北京文化与山水数据集微调 Diffusion LoRA 生成潜空间美学，再经 <strong>Houdini VEX / TouchDesigner + Notch VFX</strong> 实时流体场驱动亿级微粒。</li>
        </ul>`
    },
    tech: {
      badge: "现场工程落地",
      html: `
        <ul>
          <li>全厅激光雷达将 50 位观众实时映射为流体场中的引力源，人走动时六面金色星尘同步产生波浪牵引，定格 30 秒供客户团队合影。</li>
        </ul>`
    }
  }
];

// ---- Minimal 4x4 Matrix Math ----
const Mat4 = {
  perspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad / 2), nf = 1 / (near - far);
    return new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*nf,-1, 0,0,2*far*near*nf,0]);
  },
  ortho(l, r, b, t, n, f) {
    return new Float32Array([2/(r-l),0,0,0, 0,2/(t-b),0,0, 0,0,-2/(f-n),0, -(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1]);
  },
  lookAt(eye, target, up) {
    let zx = eye[0]-target[0], zy = eye[1]-target[1], zz = eye[2]-target[2];
    let len = Math.hypot(zx, zy, zz) || 1; zx/=len; zy/=len; zz/=len;
    let xx = up[1]*zz - up[2]*zy, xy = up[2]*zx - up[0]*zz, xz = up[0]*zy - up[1]*zx;
    len = Math.hypot(xx, xy, xz) || 1; xx/=len; xy/=len; xz/=len;
    const yx = zy*xz - zz*xy, yy = zz*xx - zx*xz, yz = zx*xy - zy*xx;
    return new Float32Array([
      xx, yx, zx, 0,  xy, yy, zy, 0,  xz, yz, zz, 0,
      -(xx*eye[0]+xy*eye[1]+xz*eye[2]), -(yx*eye[0]+yy*eye[1]+yz*eye[2]), -(zx*eye[0]+zy*eye[1]+zz*eye[2]), 1
    ]);
  },
  multiply(a, b) {
    const out = new Float32Array(16);
    for (let c = 0; c < 4; c++)
      for (let r = 0; r < 4; r++)
        out[c*4+r] = a[r]*b[c*4] + a[4+r]*b[c*4+1] + a[8+r]*b[c*4+2] + a[12+r]*b[c*4+3];
    return out;
  },
  invert(m) {
    const out = new Float32Array(16);
    const a00=m[0],a01=m[1],a02=m[2],a03=m[3],a10=m[4],a11=m[5],a12=m[6],a13=m[7],
          a20=m[8],a21=m[9],a22=m[10],a23=m[11],a30=m[12],a31=m[13],a32=m[14],a33=m[15];
    const b00=a00*a11-a01*a10, b01=a00*a12-a02*a10, b02=a00*a13-a03*a10,
          b03=a01*a12-a02*a11, b04=a01*a13-a03*a11, b05=a02*a13-a03*a12,
          b06=a20*a31-a21*a30, b07=a20*a32-a22*a30, b08=a20*a33-a23*a30,
          b09=a21*a32-a22*a31, b10=a21*a33-a23*a31, b11=a22*a33-a23*a32;
    let det = b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06;
    if (!det) return null; det = 1.0 / det;
    out[0]=(a11*b11-a12*b10+a13*b09)*det; out[1]=(a02*b10-a01*b11-a03*b09)*det;
    out[2]=(a31*b05-a32*b04+a33*b03)*det; out[3]=(a22*b04-a21*b05-a23*b03)*det;
    out[4]=(a12*b08-a10*b11-a13*b07)*det; out[5]=(a00*b11-a02*b08+a03*b07)*det;
    out[6]=(a32*b02-a30*b05-a33*b01)*det; out[7]=(a20*b05-a22*b02+a23*b01)*det;
    out[8]=(a10*b10-a11*b08+a13*b06)*det; out[9]=(a01*b08-a00*b10-a03*b06)*det;
    out[10]=(a30*b04-a31*b02+a33*b00)*det; out[11]=(a21*b02-a20*b04-a23*b00)*det;
    out[12]=(a11*b07-a10*b09-a12*b06)*det; out[13]=(a00*b09-a01*b07+a02*b06)*det;
    out[14]=(a31*b01-a30*b03-a32*b00)*det; out[15]=(a20*b03-a21*b01+a22*b00)*det;
    return out;
  }
};

function buildLedMeshes() {
  const faces = [
    { id: 0, normal: [0, 0, -1], wCorners: [[-HALF_X, 0, HALF_Z], [HALF_X, 0, HALF_Z], [HALF_X, ROOM_H, HALF_Z], [-HALF_X, ROOM_H, HALF_Z]], uRect: [18.9, -4.9, 13.8, 9.7875] },
    { id: 1, normal: [0, 0, 1],  wCorners: [[-HALF_X, 0, -HALF_Z], [HALF_X, 0, -HALF_Z], [HALF_X, ROOM_H, -HALF_Z], [-HALF_X, ROOM_H, -HALF_Z]], uRect: [-6.9, -4.9, 13.8, 9.7875] },
    { id: 2, normal: [-1, 0, 0], wCorners: [[HALF_X, 0, -HALF_Z], [HALF_X, 0, HALF_Z], [HALF_X, ROOM_H, HALF_Z], [HALF_X, ROOM_H, -HALF_Z]], uRect: [7.5, -4.9, 10.8, 9.7875] },
    { id: 3, normal: [1, 0, 0],  wCorners: [[-HALF_X, 0, HALF_Z], [-HALF_X, 0, -HALF_Z], [-HALF_X, ROOM_H, -HALF_Z], [-HALF_X, ROOM_H, HALF_Z]], uRect: [-18.3, -4.9, 10.8, 9.7875] },
    { id: 4, normal: [0, -1, 0], wCorners: [[-HALF_X, ROOM_H, HALF_Z], [HALF_X, ROOM_H, HALF_Z], [HALF_X, ROOM_H, -HALF_Z], [-HALF_X, ROOM_H, -HALF_Z]], uRect: [-6.9, 5.5, 13.8, 10.8] },
    { id: 5, normal: [0, 1, 0],  wCorners: [[-HALF_X, 0, -HALF_Z], [HALF_X, 0, -HALF_Z], [HALF_X, 0, HALF_Z], [-HALF_X, 0, HALF_Z]], uRect: [-6.9, -16.3, 13.8, 10.8] }
  ];
  const uvs = [[0,0], [1,0], [1,1], [0,1]], idx = [0, 1, 2, 0, 2, 3];
  const data3D = [], data2D = [];
  for (const f of faces) {
    const [ux, uy, uw, uh] = f.uRect;
    const uCorners = [[ux, uy, 0], [ux + uw, uy, 0], [ux + uw, uy + uh, 0], [ux, uy + uh, 0]];
    for (const i of idx) {
      const wp = f.wCorners[i], up = uCorners[i], uv = uvs[i];
      data3D.push(wp[0], wp[1], wp[2], wp[0], wp[1], wp[2], f.normal[0], f.normal[1], f.normal[2], uv[0], uv[1], f.id);
      data2D.push(up[0], up[1], up[2], wp[0], wp[1], wp[2], f.normal[0], f.normal[1], f.normal[2], uv[0], uv[1], f.id);
    }
  }
  return { faces, data3D: new Float32Array(data3D), data2D: new Float32Array(data2D) };
}

function buildParticles(count) {
  const arr = new Float32Array(count * 4);
  let s = 1337;
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = 0; i < count; i++) {
    arr[i*4] = rnd(); arr[i*4+1] = rnd(); arr[i*4+2] = rnd(); arr[i*4+3] = 0.55 + rnd() * 1.35;
  }
  return arr;
}

(function init() {
  const canvas = document.getElementById("glcanvas");
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false });
  if (!gl) { alert("当前浏览器不支持 WebGL2"); return; }

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(sh)); throw new Error("Shader error"); }
    return sh;
  }
  function createProgram(vs, fs) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p)); throw new Error("Link error"); }
    return p;
  }

  const ledProg = createProgram(LED_VS, LED_FS);
  const partProg = createProgram(PARTICLE_VS, PARTICLE_FS);
  const visProg = createProgram(VISITOR_VS, VISITOR_FS);
  const shdProg = createProgram(SHADOW_VS, SHADOW_FS);

  const ledLoc = {
    uMVP: gl.getUniformLocation(ledProg, "uMVP"),
    uTime: gl.getUniformLocation(ledProg, "uTime"),
    uAct: gl.getUniformLocation(ledProg, "uAct"),
    uActPrev: gl.getUniformLocation(ledProg, "uActPrev"),
    uBlend: gl.getUniformLocation(ledProg, "uBlend"),
    uInteractPos: gl.getUniformLocation(ledProg, "uInteractPos"),
    uInteractActive: gl.getUniformLocation(ledProg, "uInteractActive"),
    uShowGrid: gl.getUniformLocation(ledProg, "uShowGrid"),
    uShowEdges: gl.getUniformLocation(ledProg, "uShowEdges"),
    uExposure: gl.getUniformLocation(ledProg, "uExposure"),
    uAlpha: gl.getUniformLocation(ledProg, "uAlpha"),
    uTexAct1Ceiling: gl.getUniformLocation(ledProg, "uTexAct1Ceiling"),
    uTexAct1Floor: gl.getUniformLocation(ledProg, "uTexAct1Floor"),
    uTexGreatWallWalls: gl.getUniformLocation(ledProg, "uTexGreatWallWalls"),
    uTexGreatWallFloor: gl.getUniformLocation(ledProg, "uTexGreatWallFloor"),
    uTexAct2Walls: gl.getUniformLocation(ledProg, "uTexAct2Walls"),
    uTexAct2Floor: gl.getUniformLocation(ledProg, "uTexAct2Floor"),
    uTexAct3Walls: gl.getUniformLocation(ledProg, "uTexAct3Walls"),
    uTexAct3Floor: gl.getUniformLocation(ledProg, "uTexAct3Floor"),
    uTexAct4Fluid: gl.getUniformLocation(ledProg, "uTexAct4Fluid")
  };

  const partLoc = {
    uMVP: gl.getUniformLocation(partProg, "uMVP"),
    uTime: gl.getUniformLocation(partProg, "uTime"),
    uAct: gl.getUniformLocation(partProg, "uAct"),
    uInteractPos: gl.getUniformLocation(partProg, "uInteractPos"),
    uInteractActive: gl.getUniformLocation(partProg, "uInteractActive")
  };

  const visLoc = {
    uMVP: gl.getUniformLocation(visProg, "uMVP"),
    uBasePos: gl.getUniformLocation(visProg, "uBasePos"),
    uRight: gl.getUniformLocation(visProg, "uRight"),
    uSize: gl.getUniformLocation(visProg, "uSize"),
    uFlipX: gl.getUniformLocation(visProg, "uFlipX"),
    uIsReflect: gl.getUniformLocation(visProg, "uIsReflect"),
    uTex: gl.getUniformLocation(visProg, "uTex"),
    uAmbientColor: gl.getUniformLocation(visProg, "uAmbientColor"),
    uRimColor: gl.getUniformLocation(visProg, "uRimColor")
  };

  const shdLoc = {
    uMVP: gl.getUniformLocation(shdProg, "uMVP"),
    uBasePos: gl.getUniformLocation(shdProg, "uBasePos"),
    uRadius: gl.getUniformLocation(shdProg, "uRadius")
  };

  function loadTexture(url, unit, isRGBA = false) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    const placeholder = isRGBA ? new Uint8Array([0,0,0,0]) : new Uint8Array([8,12,20,255]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, placeholder);
    const img = new Image();
    img.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };
    img.src = url;
    return tex;
  }

  // Units 0..8: 9 Photorealistic LED Scene Textures
  loadTexture("textures/act1_ceiling.jpg", 0);
  loadTexture("textures/act1_floor.jpg", 1);
  loadTexture("textures/dim2_greatwall_walls.jpg", 2);
  loadTexture("textures/dim2_greatwall_floor.jpg", 3);
  loadTexture("textures/act2_walls.jpg", 4);
  loadTexture("textures/act2_floor.jpg", 5);
  loadTexture("textures/act3_walls.jpg", 6);
  loadTexture("textures/act3_floor.jpg", 7);
  loadTexture("textures/act4_fluid.jpg", 8);

  // Units 9..12: 4 Photorealistic RGBA Visitor Cutout Textures
  VISITOR_SPECS.forEach((v, idx) => loadTexture(v.url, 9 + idx, true));

  // LED VAOs
  const { faces, data3D, data2D } = buildLedMeshes();
  function createLedVao(data) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const stride = 12 * 4;
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, stride, 24);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, stride, 36);
    gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 1, gl.FLOAT, false, stride, 44);
    return vao;
  }
  const vao3D = createLedVao(data3D);
  const vao2D = createLedVao(data2D);

  // Unit Quad VAO for Visitors & Shadows
  const quadData = new Float32Array([-0.5,0, 0.5,0, 0.5,1,  -0.5,0, 0.5,1, -0.5,1]);
  const quadVao = gl.createVertexArray();
  gl.bindVertexArray(quadVao);
  const quadBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.bufferData(gl.ARRAY_BUFFER, quadData, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);

  // Particles VAO
  const PARTICLE_COUNT = 2600;
  const partVao = gl.createVertexArray();
  gl.bindVertexArray(partVao);
  const partBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, partBuf);
  gl.bufferData(gl.ARRAY_BUFFER, buildParticles(PARTICLE_COUNT), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 16, 12);

  // State (starts on cinematic Hero Wide Angle showing visitors + 2 walls + 9.79m ceiling + floor!)
  const p0 = CAM_PRESETS.hero;
  const state = {
    viewMode: "inside",
    act: 0,
    actPrev: 0,
    blend: 1.0,
    autoPlay: false,
    autoTimer: 0,
    expertRole: "director",
    showGrid: false,
    showEdges: false,
    showParticles: true,
    showReflections: true,
    interactEnabled: true,
    crowdCount: 10,
    exposure: 1.05,
    camPos: [...p0.pos],
    camTargetPos: [...p0.pos],
    yaw: p0.yaw, targetYaw: p0.yaw,
    pitch: p0.pitch, targetPitch: p0.pitch,
    fov: p0.fov, targetFov: p0.fov,
    camTransition: 0,
    orbitYaw: 0.68, orbitPitch: 0.36, orbitDist: 24.5,
    interactPos: [0.0, 0.0], interactTarget: [0.0, 0.0], interactActive: 0.0
  };

  const keys = {};
  let dragging = false, lastMouse = [0, 0], invVP = null;

  const expertBody = document.getElementById("expertBody");
  const actTag = document.getElementById("actTag");
  const actTitle = document.getElementById("actTitle");
  const controlsHint = document.getElementById("controlsHint");

  function refreshExpertPanel() {
    const d = EXPERT_DATA[state.act];
    actTag.textContent = d.tag;
    actTitle.textContent = d.title;
    const roleData = d[state.expertRole];
    expertBody.innerHTML = `<span class="role-badge">${roleData.badge}</span>${roleData.html}`;
  }

  function setAct(newAct) {
    if (newAct === state.act) return;
    state.actPrev = state.act;
    state.act = newAct;
    state.blend = 0.0;
    document.querySelectorAll(".act-btn").forEach(b => b.classList.toggle("active", Number(b.dataset.act) === newAct));
    refreshExpertPanel();
  }

  document.getElementById("actsBar").addEventListener("click", (e) => {
    const btn = e.target.closest(".act-btn");
    if (!btn) return;
    state.autoTimer = 0;
    setAct(Number(btn.dataset.act));
  });

  document.getElementById("expertTabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".etab");
    if (!tab) return;
    state.expertRole = tab.dataset.role;
    document.querySelectorAll(".etab").forEach(t => t.classList.toggle("active", t === tab));
    refreshExpertPanel();
  });

  document.getElementById("camPresetGroup").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    const key = btn.dataset.cam;
    document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b === btn));
    const pr = CAM_PRESETS[key];
    state.viewMode = pr.mode;
    if (pr.mode === "inside") {
      state.camTargetPos = [...pr.pos];
      state.targetYaw = pr.yaw;
      state.targetPitch = pr.pitch;
      state.targetFov = pr.fov;
      state.camTransition = 1.0;
      controlsHint.textContent = "一键切换上方「导演机位」展示成品效果 ｜ 拖拽 360° 环视 ｜ WASD 漫游 ｜ 鼠标滑过地屏触发互动";
    } else if (pr.mode === "cutaway") {
      controlsHint.textContent = "导演剖面模式：拖拽环绕 13.8×10.8×9.79m 实体建筑模型 ｜ 前墙自动半透明 ｜ 滚轮缩放";
    } else {
      controlsHint.textContent = "六面展开 UV 审片视图：上=顶屏(11,040×8,640) ｜ 中=西/北/东/南四墙 ｜ 下=地屏(11,040×8,640)";
    }
  });

  const btnAuto = document.getElementById("btnAutoPlay");
  btnAuto.addEventListener("click", () => {
    state.autoPlay = !state.autoPlay;
    state.autoTimer = 0;
    btnAuto.classList.toggle("active", state.autoPlay);
    btnAuto.textContent = state.autoPlay ? "⏸ 停止巡演" : "▶ 导演巡演";
  });

  document.getElementById("btnTogglePanel").addEventListener("click", () => {
    document.getElementById("expertPanel").classList.toggle("collapsed");
  });

  document.getElementById("chkCabinetGrid").addEventListener("change", (e) => { state.showGrid = e.target.checked; });
  document.getElementById("chkEdges").addEventListener("change", (e) => { state.showEdges = e.target.checked; });
  document.getElementById("chkParticles").addEventListener("change", (e) => { state.showParticles = e.target.checked; });
  document.getElementById("chkReflections").addEventListener("change", (e) => { state.showReflections = e.target.checked; });
  document.getElementById("chkInteract").addEventListener("change", (e) => { state.interactEnabled = e.target.checked; });

  const lblCrowd = document.getElementById("lblCrowd");
  document.getElementById("rngCrowd").addEventListener("input", (e) => {
    state.crowdCount = Number(e.target.value);
    lblCrowd.textContent = `${state.crowdCount} 组`;
  });

  const lblExposure = document.getElementById("lblExposure");
  document.getElementById("rngExposure").addEventListener("input", (e) => {
    state.exposure = Number(e.target.value);
    lblExposure.textContent = `${state.exposure.toFixed(2)}×`;
  });

  canvas.addEventListener("mousedown", (e) => { dragging = true; state.camTransition = 0; lastMouse = [e.clientX, e.clientY]; });
  window.addEventListener("mouseup", () => { dragging = false; });

  window.addEventListener("mousemove", (e) => {
    if (dragging) {
      const dx = e.clientX - lastMouse[0], dy = e.clientY - lastMouse[1];
      lastMouse = [e.clientX, e.clientY];
      if (state.viewMode === "inside") {
        state.yaw -= dx * 0.0045;
        state.pitch = Math.max(-1.42, Math.min(1.45, state.pitch - dy * 0.0045));
      } else if (state.viewMode === "cutaway") {
        state.orbitYaw -= dx * 0.0055;
        state.orbitPitch = Math.max(0.08, Math.min(1.28, state.orbitPitch + dy * 0.0055));
      }
    }
    if (state.interactEnabled && invVP && state.viewMode !== "unfolded") {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = 1 - ((e.clientY - rect.top) / rect.height) * 2;
      const unproj = (z) => {
        const x = invVP[0]*nx + invVP[4]*ny + invVP[8]*z + invVP[12];
        const y = invVP[1]*nx + invVP[5]*ny + invVP[9]*z + invVP[13];
        const Z = invVP[2]*nx + invVP[6]*ny + invVP[10]*z + invVP[14];
        const w = invVP[3]*nx + invVP[7]*ny + invVP[11]*z + invVP[15];
        return [x/w, y/w, Z/w];
      };
      const p0 = unproj(-1), p1 = unproj(1);
      const dyRay = p1[1] - p0[1];
      if (Math.abs(dyRay) > 1e-5) {
        const tHit = -p0[1] / dyRay;
        if (tHit > 0) {
          const hx = p0[0] + (p1[0] - p0[0]) * tHit;
          const hz = p0[2] + (p1[2] - p0[2]) * tHit;
          if (Math.abs(hx) <= HALF_X && Math.abs(hz) <= HALF_Z) {
            state.interactTarget = [hx, hz];
            state.interactActive = 1.0;
          }
        }
      }
    }
  });

  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    state.camTransition = 0;
    if (state.viewMode === "inside") state.fov = Math.max(48, Math.min(104, state.fov + e.deltaY * 0.04));
    else if (state.viewMode === "cutaway") state.orbitDist = Math.max(15, Math.min(42, state.orbitDist + e.deltaY * 0.02));
  }, { passive: false });

  window.addEventListener("keydown", (e) => { keys[e.key.toLowerCase()] = true; state.camTransition = 0; });
  window.addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  window.addEventListener("resize", resize);
  resize();
  refreshExpertPanel();

  // ---- Main Render Loop ----
  let lastTime = performance.now(), fpsAccum = 0, fpsFrames = 0;
  const fpsEl = document.getElementById("fpsVal");

  function frame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const t = now * 0.001;

    fpsAccum += dt; fpsFrames++;
    if (fpsAccum >= 0.5) { fpsEl.textContent = Math.round(fpsFrames / fpsAccum); fpsAccum = 0; fpsFrames = 0; }

    if (state.blend < 1.0) state.blend = Math.min(1.0, state.blend + dt * 0.85);

    // Smooth director camera preset interpolation
    if (state.camTransition > 0.001 && state.viewMode === "inside") {
      const k = Math.min(1, dt * 4.5);
      for (let i = 0; i < 3; i++) state.camPos[i] += (state.camTargetPos[i] - state.camPos[i]) * k;
      state.yaw += (state.targetYaw - state.yaw) * k;
      state.pitch += (state.targetPitch - state.pitch) * k;
      state.fov += (state.targetFov - state.fov) * k;
      state.camTransition = Math.max(0, state.camTransition - dt * 0.9);
    }

    if (state.autoPlay) {
      state.autoTimer += dt;
      if (state.viewMode === "inside" && !dragging) state.yaw += dt * 0.06;
      else if (state.viewMode === "cutaway" && !dragging) state.orbitYaw += dt * 0.14;
      if (state.autoTimer > 9.5) { state.autoTimer = 0; setAct((state.act + 1) % 5); }
    }

    if (state.viewMode === "inside") {
      const speed = 3.0 * dt;
      const fx = Math.cos(state.yaw), fz = Math.sin(state.yaw);
      const rx = -fz, rz = fx;
      let moved = false;
      if (keys["w"] || keys["arrowup"])    { state.camPos[0] += fx * speed; state.camPos[2] += fz * speed; moved = true; }
      if (keys["s"] || keys["arrowdown"])  { state.camPos[0] -= fx * speed; state.camPos[2] -= fz * speed; moved = true; }
      if (keys["d"] || keys["arrowright"]) { state.camPos[0] += rx * speed; state.camPos[2] += rz * speed; moved = true; }
      if (keys["a"] || keys["arrowleft"])  { state.camPos[0] -= rx * speed; state.camPos[2] -= rz * speed; moved = true; }
      state.camPos[0] = Math.max(-HALF_X + 0.7, Math.min(HALF_X - 0.7, state.camPos[0]));
      state.camPos[2] = Math.max(-HALF_Z + 0.7, Math.min(HALF_Z - 0.7, state.camPos[2]));
      if (moved && state.interactEnabled) { state.interactTarget = [state.camPos[0], state.camPos[2]]; state.interactActive = 1.0; }
    }

    state.interactPos[0] += (state.interactTarget[0] - state.interactPos[0]) * Math.min(1, dt * 10);
    state.interactPos[1] += (state.interactTarget[1] - state.interactPos[1]) * Math.min(1, dt * 10);

    const aspect = canvas.width / canvas.height;
    let mvp, eye, camRight = [1, 0, 0];
    if (state.viewMode === "unfolded") {
      const halfH = 19.5, halfW = Math.max(28.5, halfH * aspect);
      mvp = Mat4.ortho(-halfW + 6.5, halfW + 6.5, -halfW / aspect, halfW / aspect, -10, 10);
      invVP = null;
    } else if (state.viewMode === "cutaway") {
      eye = [
        Math.cos(state.orbitPitch) * Math.cos(state.orbitYaw) * state.orbitDist,
        Math.sin(state.orbitPitch) * state.orbitDist + ROOM_H * 0.45,
        Math.cos(state.orbitPitch) * Math.sin(state.orbitYaw) * state.orbitDist
      ];
      const view = Mat4.lookAt(eye, [0, ROOM_H * 0.45, 0], [0, 1, 0]);
      // Horizontal right vector from view matrix row 0 (projected onto XZ plane)
      const rLen = Math.hypot(view[0], view[8]) || 1;
      camRight = [view[0] / rLen, 0, view[8] / rLen];
      mvp = Mat4.multiply(Mat4.perspective(50 * Math.PI / 180, aspect, 0.2, 120), view);
      invVP = Mat4.invert(mvp);
    } else {
      eye = state.camPos;
      const target = [
        eye[0] + Math.cos(state.pitch) * Math.cos(state.yaw),
        eye[1] + Math.sin(state.pitch),
        eye[2] + Math.cos(state.pitch) * Math.sin(state.yaw)
      ];
      const view = Mat4.lookAt(eye, target, [0, 1, 0]);
      const rLen = Math.hypot(view[0], view[8]) || 1;
      camRight = [view[0] / rLen, 0, view[8] / rLen];
      mvp = Mat4.multiply(Mat4.perspective(state.fov * Math.PI / 180, aspect, 0.1, 80), view);
      invVP = Mat4.invert(mvp);
    }

    gl.clearColor(0.012, 0.016, 0.024, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    // Helper: set LED program uniforms
    function bindLedUniforms(alpha) {
      gl.useProgram(ledProg);
      gl.uniformMatrix4fv(ledLoc.uMVP, false, mvp);
      gl.uniform1f(ledLoc.uTime, t);
      gl.uniform1i(ledLoc.uAct, state.act);
      gl.uniform1i(ledLoc.uActPrev, state.actPrev);
      gl.uniform1f(ledLoc.uBlend, state.blend);
      gl.uniform2f(ledLoc.uInteractPos, state.interactPos[0], state.interactPos[1]);
      gl.uniform1f(ledLoc.uInteractActive, state.interactEnabled ? state.interactActive : 0.0);
      gl.uniform1f(ledLoc.uShowGrid, state.showGrid ? 1.0 : 0.0);
      gl.uniform1f(ledLoc.uShowEdges, state.showEdges ? 1.0 : 0.0);
      gl.uniform1f(ledLoc.uExposure, state.exposure);
      gl.uniform1f(ledLoc.uAlpha, alpha);
      gl.uniform1i(ledLoc.uTexAct1Ceiling, 0);
      gl.uniform1i(ledLoc.uTexAct1Floor, 1);
      gl.uniform1i(ledLoc.uTexGreatWallWalls, 2);
      gl.uniform1i(ledLoc.uTexGreatWallFloor, 3);
      gl.uniform1i(ledLoc.uTexAct2Walls, 4);
      gl.uniform1i(ledLoc.uTexAct2Floor, 5);
      gl.uniform1i(ledLoc.uTexAct3Walls, 6);
      gl.uniform1i(ledLoc.uTexAct3Floor, 7);
      gl.uniform1i(ledLoc.uTexAct4Fluid, 8);
    }

    if (state.viewMode === "unfolded") {
      bindLedUniforms(1.0);
      gl.bindVertexArray(vao2D);
      gl.drawArrays(gl.TRIANGLES, 0, 36);
    } else if (state.viewMode === "inside") {
      // 1. Draw Floor first (face index 5)
      bindLedUniforms(1.0);
      gl.bindVertexArray(vao3D);
      gl.drawArrays(gl.TRIANGLES, 5 * 6, 6);

      // 2. Draw Contact Shadows & Glossy Floor Planar Reflections right onto the floor!
      const sorted = getSortedVisitors(eye, t);
      if (state.showReflections) drawFloorShadowsAndReflections(mvp, camRight, sorted);

      // 3. Draw 4 Walls & Ceiling (faces 0..4) — naturally occludes any reflection past floor edge!
      bindLedUniforms(1.0);
      gl.bindVertexArray(vao3D);
      gl.drawArrays(gl.TRIANGLES, 0, 30);

      // 4. Draw Standing Photorealistic Visitors (depth-sorted back-to-front with LED rim-light)
      drawStandingVisitors(mvp, camRight, sorted);

      // 5. Draw 3D Volumetric Particles
      if (state.showParticles) drawParticles(mvp, t);
    } else {
      // Cutaway mode: draw Floor -> Shadows/Reflections -> Back Walls -> Visitors -> Particles -> Translucent Front Walls
      const opaqueWalls = [], transWalls = [];
      for (let i = 0; i < 5; i++) {
        const f = faces[i];
        const cx = (f.wCorners[0][0] + f.wCorners[2][0]) * 0.5;
        const cy = (f.wCorners[0][1] + f.wCorners[2][1]) * 0.5;
        const cz = (f.wCorners[0][2] + f.wCorners[2][2]) * 0.5;
        const dot = (eye[0]-cx)*f.normal[0] + (eye[1]-cy)*f.normal[1] + (eye[2]-cz)*f.normal[2];
        if (dot > 0) opaqueWalls.push(i);
        else transWalls.push(i);
      }

      bindLedUniforms(1.0);
      gl.bindVertexArray(vao3D);
      gl.drawArrays(gl.TRIANGLES, 5 * 6, 6); // Floor

      const sorted = getSortedVisitors(eye, t);
      if (state.showReflections) drawFloorShadowsAndReflections(mvp, camRight, sorted);

      bindLedUniforms(1.0);
      gl.bindVertexArray(vao3D);
      for (const i of opaqueWalls) gl.drawArrays(gl.TRIANGLES, i * 6, 6);

      drawStandingVisitors(mvp, camRight, sorted);
      if (state.showParticles) drawParticles(mvp, t);

      bindLedUniforms(0.14);
      gl.bindVertexArray(vao3D);
      gl.depthMask(false);
      for (const i of transWalls) gl.drawArrays(gl.TRIANGLES, i * 6, 6);
      gl.depthMask(true);
    }

    requestAnimationFrame(frame);
  }

  function getSortedVisitors(eye, t) {
    const out = [];
    for (let i = 0; i < state.crowdCount; i++) {
      const v = STAGED_VISITORS[i];
      // Very subtle realistic breathing/weight-shift sway (not robotic sliding!)
      const x = v.x + Math.sin(t * 0.35 + v.sway) * 0.04;
      const z = v.z + Math.cos(t * 0.28 + v.sway) * 0.04;
      const dist = Math.hypot(eye[0] - x, eye[2] - z);
      if (state.viewMode === "inside" && dist < 1.35) continue;
      out.push({ ...v, x, z, dist });
    }
    out.sort((a, b) => b.dist - a.dist); // back-to-front
    return out;
  }

  function getLightingForAct() {
    const dCurr = EXPERT_DATA[state.act];
    const dPrev = EXPERT_DATA[state.actPrev];
    const b = state.blend;
    return {
      ambient: [
        dPrev.ambient[0]*(1-b) + dCurr.ambient[0]*b,
        dPrev.ambient[1]*(1-b) + dCurr.ambient[1]*b,
        dPrev.ambient[2]*(1-b) + dCurr.ambient[2]*b
      ],
      rim: [
        dPrev.rim[0]*(1-b) + dCurr.rim[0]*b,
        dPrev.rim[1]*(1-b) + dCurr.rim[1]*b,
        dPrev.rim[2]*(1-b) + dCurr.rim[2]*b
      ]
    };
  }

  function drawFloorShadowsAndReflections(mvp, camRight, list) {
    if (list.length === 0) return;
    gl.bindVertexArray(quadVao);
    gl.depthMask(false);

    // 1. Contact shadows directly under shoes
    gl.useProgram(shdProg);
    gl.uniformMatrix4fv(shdLoc.uMVP, false, mvp);
    for (const v of list) {
      const sp = VISITOR_SPECS[v.type];
      gl.uniform3f(shdLoc.uBasePos, v.x, 0.0, v.z);
      gl.uniform2f(shdLoc.uRadius, sp.shadowRx, sp.shadowRz);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // 2. Inverted glossy LED floor planar reflection (inside mode only so cutaway diorama stays crisp)
    if (state.viewMode !== "inside") {
      gl.depthMask(true);
      return;
    }
    const { ambient, rim } = getLightingForAct();
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(visProg);
    gl.uniformMatrix4fv(visLoc.uMVP, false, mvp);
    gl.uniform3f(visLoc.uRight, camRight[0], camRight[1], camRight[2]);
    gl.uniform1f(visLoc.uIsReflect, 1.0);
    gl.uniform3f(visLoc.uAmbientColor, ambient[0], ambient[1], ambient[2]);
    gl.uniform3f(visLoc.uRimColor, rim[0], rim[1], rim[2]);
    for (const v of list) {
      const sp = VISITOR_SPECS[v.type];
      gl.uniform3f(visLoc.uBasePos, v.x, 0.0, v.z);
      gl.uniform2f(visLoc.uSize, sp.height * sp.aspect, sp.height);
      gl.uniform1f(visLoc.uFlipX, v.flip);
      gl.uniform1i(visLoc.uTex, 9 + v.type);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
  }

  function drawStandingVisitors(mvp, camRight, list) {
    if (list.length === 0) return;
    const { ambient, rim } = getLightingForAct();
    gl.bindVertexArray(quadVao);
    gl.useProgram(visProg);
    gl.depthMask(false); // sorted back-to-front alpha blending
    gl.uniformMatrix4fv(visLoc.uMVP, false, mvp);
    gl.uniform3f(visLoc.uRight, camRight[0], camRight[1], camRight[2]);
    gl.uniform1f(visLoc.uIsReflect, 0.0);
    gl.uniform3f(visLoc.uAmbientColor, ambient[0], ambient[1], ambient[2]);
    gl.uniform3f(visLoc.uRimColor, rim[0], rim[1], rim[2]);
    for (const v of list) {
      const sp = VISITOR_SPECS[v.type];
      gl.uniform3f(visLoc.uBasePos, v.x, 0.0, v.z);
      gl.uniform2f(visLoc.uSize, sp.height * sp.aspect, sp.height);
      gl.uniform1f(visLoc.uFlipX, v.flip);
      gl.uniform1i(visLoc.uTex, 9 + v.type);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    gl.depthMask(true);
  }

  function drawParticles(mvp, t) {
    gl.useProgram(partProg);
    gl.bindVertexArray(partVao);
    gl.depthMask(false);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.uniformMatrix4fv(partLoc.uMVP, false, mvp);
    gl.uniform1f(partLoc.uTime, t);
    gl.uniform1i(partLoc.uAct, state.act);
    gl.uniform2f(partLoc.uInteractPos, state.interactPos[0], state.interactPos[1]);
    gl.uniform1f(partLoc.uInteractActive, state.interactEnabled ? state.interactActive : 0.0);
    gl.drawArrays(gl.POINTS, 0, PARTICLE_COUNT);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(true);
  }

  requestAnimationFrame(frame);
})();
