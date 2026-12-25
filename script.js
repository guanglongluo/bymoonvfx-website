const $ = (s, p=document) => p.querySelector(s);
const $$ = (s, p=document) => [...p.querySelectorAll(s)];
let currentLang = 'zh';
const translations = {
 zh:{
 navWork:'作品案例',navServices:'业务领域',navStudio:'关于我们',navContact:'联系合作',startProject:'开启项目',
 heroEyebrow:'INDEPENDENT CG & VISUAL EFFECTS STUDIO',heroLine1:'让想象',heroLine2:'成为视觉。',heroDesc:'从概念到银幕，以 CG 与视觉特效构建令人难忘的世界。',watchReel:'观看作品集',exploreWork:'探索作品',
 introKicker:'WHO WE ARE',introTitle:'为每一个<br><span>不可能的想象</span><br>创造真实。',introText:'乘月文化 ByMoonVFX 是一家专注于 CG 动画与视觉特效的创意制作团队。我们以影像叙事为核心，为游戏、动画电影、动画番剧及品牌内容提供从前期创意到最终画面的视觉制作支持。',moreAbout:'了解乘月文化',stat1:'创意视觉制作',stat2:'电影级视效流程',stat3:'从资产到最终画面',stat4:'让创意持续发生',
 workKicker:'SELECTED PROJECTS',workTitle:'精选作品',workSub:'每一帧，都是一次世界构建。<br>精选 CG、动画与视觉特效项目。',workFoot:'展示项目为网站视觉演示内容，可替换为真实商业作品。',
 servicesKicker:'WHAT WE DO',servicesTitle:'视觉制作，<br><span>从想象到实现。</span>',servicesIntro:'以专业制作流程和跨领域协作，为不同类型的内容打造统一而有辨识度的视觉体验。',service1:'游戏 CG 宣传片、角色演出、场景特效、技能与战斗视觉。',service2:'动画电影场景、角色、灯光渲染及高品质特效镜头制作。',service3:'动画番剧视效、特效合成、动态设计及镜头包装。',service4:'三维资产、程序化特效、流体与破碎模拟、灯光及后期合成。',
 manifesto:'不止于呈现画面，<br><span>更要创造情绪。</span>',studioKicker:'ABOUT THE STUDIO',studioTitle:'乘月而行，<br>以影像造境。',studioText:'我们相信好的视觉效果不只是技术的堆叠，更是叙事、节奏与美学的结合。乘月文化聚焦 CG 动画与视觉特效制作，期待与游戏、影视、动画及创意团队共同完成有想象力的作品。',talkToUs:'与我们聊聊项目',
 contactKicker:"LET'S CREATE TOGETHER",contactTitle:'有一个想法？<br><span>让我们一起实现。</span>',contactDesc:'无论是完整项目、联合制作，还是创意交流，我们都期待听到你的想法。',emailHint:'请将此演示邮箱替换为公司的实际商务邮箱。',sendInquiry:'发送合作咨询',videoReplace:'请将 assets/showreel.mp4 替换为公司正式 Showreel 视频。'
 },
 en:{
 navWork:'Work',navServices:'Services',navStudio:'Studio',navContact:'Contact',startProject:'Start a Project',
 heroEyebrow:'INDEPENDENT CG & VISUAL EFFECTS STUDIO',heroLine1:'IMAGINATION',heroLine2:'IN MOTION.',heroDesc:'From concept to screen, building unforgettable worlds through CG and visual effects.',watchReel:'Watch Showreel',exploreWork:'Explore Work',
 introKicker:'WHO WE ARE',introTitle:'Making the<br><span>impossible</span><br>feel real.',introText:'ByMoonVFX is a creative production studio focused on CG animation and visual effects. We bring visual storytelling to games, animated feature films, series and branded content — from early creative development to final pixels.',moreAbout:'Discover ByMoon',stat1:'Creative visual production',stat2:'Cinematic VFX pipeline',stat3:'From assets to final pixels',stat4:'Ideas without limits',
 workKicker:'SELECTED PROJECTS',workTitle:'Selected Work',workSub:'Every frame builds a world.<br>A selection of CG, animation and VFX projects.',workFoot:'Demo projects for layout preview. Replace with your actual commercial work.',
 servicesKicker:'WHAT WE DO',servicesTitle:'Visual craft,<br><span>from idea to image.</span>',servicesIntro:'A collaborative production approach that creates distinctive visual experiences across formats and genres.',service1:'Game CG trailers, character moments, environment effects, abilities and combat visuals.',service2:'Environments, characters, lighting, rendering and high-end VFX shots for animated features.',service3:'Visual effects, compositing, motion design and shot finishing for animated series.',service4:'3D assets, procedural FX, fluid and destruction simulation, lighting and compositing.',
 manifesto:'Beyond the image,<br><span>we create emotion.</span>',studioKicker:'ABOUT THE STUDIO',studioTitle:'Moving with the moon,<br>shaping new worlds.',studioText:'We believe great visual effects are more than technical craft — they unite storytelling, rhythm and aesthetics. ByMoonVFX focuses on CG animation and visual effects, collaborating with game, film and animation teams to bring ambitious ideas to life.',talkToUs:'Let’s talk about your project',
 contactKicker:"LET'S CREATE TOGETHER",contactTitle:'Have an idea?<br><span>Let’s bring it to life.</span>',contactDesc:'From full productions to co-production and creative exchange, we would love to hear what you have in mind.',emailHint:'Replace this demo address with your actual business email.',sendInquiry:'Send an Inquiry',videoReplace:'Replace assets/showreel.mp4 with your studio showreel.'
 }
};
const categoryNames = {game:'GAME CINEMATIC',film:'ANIMATION FILM',series:'ANIMATION SERIES',cg:'CG / VFX'};
function renderProjects(filter='all'){
 const grid=$('#projectGrid'); const list=PROJECTS.filter(p=>filter==='all'||p.category===filter);
 grid.innerHTML=list.map((p,i)=>`<article class="project-card" tabindex="0" role="button" aria-label="View ${p.title}" data-id="${p.id}" style="animation-delay:${i*70}ms">
 <div class="project-image"><img src="${p.image}" alt="${p.zh} / ${p.title}" loading="lazy"><div class="project-overlay"><span>${categoryNames[p.category]} / ${p.year}</span><b>↗</b></div></div>
 <div class="project-info"><div><h3>${currentLang==='zh'?p.zh:p.title}</h3><p>${p.type}</p></div><span class="project-year">${p.year}</span></div></article>`).join('');
 $$('.project-card',grid).forEach(card=>{card.addEventListener('click',()=>openProject(card.dataset.id));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(card.dataset.id)}})});
}
function openProject(id){
 const p=PROJECTS.find(x=>x.id===id);if(!p)return;
 $('#modalMedia').innerHTML=`<img src="${p.image}" alt="${p.zh}">`;
 $('#modalCategory').textContent=`${categoryNames[p.category]} / ${p.year}`;
 $('#modalTitle').textContent=currentLang==='zh'?`${p.zh} / ${p.title}`:p.title;
 $('#modalDescription').textContent=p.desc;
 $('#modalMeta').innerHTML=p.services.map(s=>`<span>${s}</span>`).join('');
 showModal($('#projectModal'));
}
function showModal(el){el.classList.add('open');el.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeModal(el){el.classList.remove('open');el.setAttribute('aria-hidden','true');document.body.style.overflow=''}
function setLanguage(lang){
 currentLang=lang;document.documentElement.lang=lang==='zh'?'zh-CN':'en';
 $$('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key]});
 $('#langSwitch').textContent=lang==='zh'?'中 / EN':'EN / 中';
 const active=$('.filter.active');renderProjects(active?active.dataset.filter:'all');
}
$('#filterBar').addEventListener('click',e=>{const btn=e.target.closest('.filter');if(!btn)return;$$('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderProjects(btn.dataset.filter)});
$('#langSwitch').addEventListener('click',()=>setLanguage(currentLang==='zh'?'en':'zh'));
$('#menuToggle').addEventListener('click',()=>{const open=$('#mainNav').classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',String(open))});
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>{$('#mainNav').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false')}));
$$('[data-close]').forEach(el=>el.addEventListener('click',()=>closeModal(el.closest('.modal'))));
document.addEventListener('keydown',e=>{if(e.key==='Escape') $$('.modal.open').forEach(closeModal)});
$('#playShowreel').addEventListener('click',()=>{showModal($('#videoModal'));const v=$('#reelPlayer');v.currentTime=0;v.play().catch(()=>{})});
$('#videoModal').addEventListener('click',e=>{if(e.target.matches('[data-close]'))$('#reelPlayer').pause()});
$('#year').textContent=new Date().getFullYear();
renderProjects();
