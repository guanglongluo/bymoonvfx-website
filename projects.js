
/* ByMoonVFX 作品管理
   修改作品时，主要编辑 title、zh、desc 和 image。
   category: game / film / cg / series
*/

const PROJECTS = [
  // =========================
  // CG 视觉特效
  // =========================
  {
    id: "cg01",
    title: "CGFX PROJECT 01",
    zh: "CG特效作品 01",
    category: "cg",
    type: "CG / VISUAL EFFECTS",
    year: "2026",
    image: "assets/CGFX1.png",
    desc: "CG视觉特效作品展示。",
    services: ["CG", "Visual Effects", "Lighting", "Compositing"]
  },
  {
    id: "cg02",
    title: "CGFX PROJECT 02",
    zh: "CG特效作品 02",
    category: "cg",
    type: "CG / VISUAL EFFECTS",
    year: "2026",
    image: "assets/CGFX2.png",
    desc: "CG视觉特效作品展示。",
    services: ["CG", "Environment", "Lighting", "Rendering"]
  },
  {
    id: "cg03",
    title: "CGFX PROJECT 03",
    zh: "CG特效作品 03",
    category: "cg",
    type: "CG / VISUAL EFFECTS",
    year: "2026",
    image: "assets/CGFX3.png",
    desc: "CG视觉特效作品展示。",
    services: ["FX", "Simulation", "Rendering", "Compositing"]
  },
  {
    id: "cg04",
    title: "CGFX PROJECT 04",
    zh: "CG特效作品 04",
    category: "cg",
    type: "CG / VISUAL EFFECTS",
    year: "2026",
    image: "assets/CGFX4.png",
    desc: "CG视觉特效作品展示。",
    services: ["CG", "FX", "Lighting", "Compositing"]
  },

  // =========================
  // 游戏宣传片
  // =========================
  {
    id: "game01",
    title: "GAME CINEMATIC 01",
    zh: "游戏宣传片作品 01",
    category: "game",
    type: "GAME CINEMATIC / VFX",
    year: "2026",
    image: "assets/游戏宣传片1.png",
    desc: "游戏宣传片视觉特效作品展示。",
    services: ["Game Cinematic", "CG", "FX", "Compositing"]
  },
  {
    id: "game02",
    title: "GAME CINEMATIC 02",
    zh: "游戏宣传片作品 02",
    category: "game",
    type: "GAME CINEMATIC / VFX",
    year: "2026",
    image: "assets/游戏宣传片2.png",
    desc: "游戏宣传片视觉特效作品展示。",
    services: ["CG", "Environment", "Lighting", "Rendering"]
  },
  {
    id: "game03",
    title: "GAME CINEMATIC 03",
    zh: "游戏宣传片作品 03",
    category: "game",
    type: "GAME CINEMATIC / VFX",
    year: "2026",
    image: "assets/游戏宣传片3.png",
    desc: "游戏宣传片视觉特效作品展示。",
    services: ["FX", "Simulation", "Lighting", "Compositing"]
  },
  {
    id: "game04",
    title: "GAME CINEMATIC 04",
    zh: "游戏宣传片作品 04",
    category: "game",
    type: "GAME CINEMATIC / VFX",
    year: "2026",
    image: "assets/游戏宣传片4.png",
    desc: "游戏宣传片视觉特效作品展示。",
    services: ["CG", "Animation", "Rendering", "Compositing"]
  },

  // =========================
  // 动画电影
  // =========================
  {
    id: "film01",
    title: "ANIMATION FILM 01",
    zh: "动画电影作品 01",
    category: "film",
    type: "ANIMATION FEATURE FILM",
    year: "2026",
    image: "assets/动画电影特效1.png",
    desc: "动画电影视觉特效作品展示。",
    services: ["Animation", "CG", "FX", "Compositing"]
  },
  {
    id: "film02",
    title: "ANIMATION FILM 02",
    zh: "动画电影作品 02",
    category: "film",
    type: "ANIMATION FEATURE FILM",
    year: "2026",
    image: "assets/动画电影特效2.png",
    desc: "动画电影视觉特效作品展示。",
    services: ["CG", "Environment", "Lighting", "Rendering"]
  },
  {
    id: "film03",
    title: "ANIMATION FILM 03",
    zh: "动画电影作品 03",
    category: "film",
    type: "ANIMATION FEATURE FILM",
    year: "2026",
    image: "assets/动画电影特效3.png",
    desc: "动画电影视觉特效作品展示。",
    services: ["FX", "Simulation", "Lighting", "Compositing"]
  },
  {
    id: "film04",
    title: "ANIMATION FILM 04",
    zh: "动画电影作品 04",
    category: "film",
    type: "ANIMATION FEATURE FILM",
    year: "2026",
    image: "assets/动画电影特效4.png",
    desc: "动画电影视觉特效作品展示。",
    services: ["CG", "FX", "Rendering", "Compositing"]
  }
];
