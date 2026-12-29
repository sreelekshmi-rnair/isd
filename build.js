// Generates every .html page.  Usage: node build.js   (no packages needed)
const fs = require('fs'), path = require('path');
const cfg = require('./site.config.js');
const { detail, moreFaqs, parentFaqs, parentAsk, parentHelp } = require('./content-extra.js');

/* ------------------------------------------------------------------ content */
const areas = [
  { id: 'graphic-design', s: 'Composition, colour and type, from first sketch to finished piece.', t: 'Graphic Design & Digital Art', img: 'design', alt: 'Designer drawing on a pen tablet beside colour swatches',
    d: 'Learn to see before you learn to click. Composition, colour, typography and drawing come first, then the digital tools that turn an idea into a finished piece.',
    l: ['Composition, colour theory and typography', 'Digital illustration and concept art', 'Brand identity and layout design'], o: 'Brand systems, posters and illustration sets' },
  { id: 'animation', s: 'Make drawings and 3D characters move with real weight.', t: '2D & 3D Animation', img: 'storyboard', alt: 'Artist sketching storyboard frames on a tablet',
    d: 'Give characters weight, timing and intent. Start with the classic principles of animation and carry them from hand-drawn frames into full 3D scenes.',
    l: ['Principles of animation and timing', 'Storyboarding and animatics', 'Character rigging, posing and acting'], o: 'Animated shots and short character pieces' },
  { id: 'vfx', s: 'Join filmed and digital images into one convincing shot.', t: 'VFX & Digital Compositing', img: 'clapper', alt: 'Clapperboard held up on a desert film location',
    d: 'Blend live footage and digital elements until nobody can find the join. Work through the shot pipeline from on-set planning to the final composite.',
    l: ['Keying, rotoscoping and tracking', 'Matte painting and set extension', 'Multi-layer compositing'], o: 'Before-and-after VFX breakdowns' },
  { id: 'editing', s: 'Turn raw clips into a story with rhythm, sound and mood.', t: 'Video Editing & Colour Grading', img: 'editdesk', alt: 'Video editing timeline open on a desktop monitor',
    d: 'Editing decides what a story feels like. Shape rhythm, sound and continuity, then use colour to set the mood of every scene.',
    l: ['Narrative and commercial editing', 'Sound design basics and audio sync', 'Colour correction and look development'], o: 'Edited films, promos and graded sequences' },
  { id: 'motion-graphics', s: 'Titles, explainers and brand graphics that move.', t: 'Motion Graphics', img: 'spiral', alt: 'Abstract ribbon of green and violet discs in motion',
    d: 'Design that moves. Combine type, shape and sound to explain ideas, open shows and bring brands to life on every screen.',
    l: ['Kinetic typography and title design', 'Explainer and infographic animation', 'Broadcast and social media graphics'], o: 'Title sequences and brand motion kits' },
  { id: '3d', s: 'Model, texture and light objects, characters and places.', t: '3D Modelling, Texturing & Lighting', img: 'render', alt: 'Stylised forest scene with a deer lit by glowing orange spheres',
    d: 'Build believable worlds from a blank grid. Model forms, paint surfaces and light scenes the way a cinematographer would.',
    l: ['Hard-surface and organic modelling', 'UV mapping, materials and texturing', 'Lighting, cameras and rendering'], o: 'Rendered props, characters and environments' },
  { id: 'ai', s: 'Work faster with AI, and stay in charge of the idea.', t: 'AI-Powered Creative Production', img: 'ai', alt: 'Three-dimensional letters A and I on a dotted blue surface',
    d: 'Use Artificial Intelligence as a creative partner. Learn where it speeds up ideation and production, and where human judgement has to lead.',
    l: ['Prompting and AI-assisted concepting', 'AI in image, video and audio workflows', 'Ethics, copyright and responsible use'], o: 'Campaigns made with AI, with the process documented' },
  { id: 'virtual-production', s: 'Real-time sets, virtual cameras and immersive media.', t: 'Virtual Production & Emerging Technologies', img: 'vstudio', alt: 'Camera filming a performer on a neon-lit studio stage',
    d: 'Film sets now run on real-time engines. Explore the tools joining cameras, virtual worlds and immersive experiences.',
    l: ['Real-time environments', 'Virtual cameras and on-set visualisation', 'AR, VR and immersive media'], o: 'Real-time scenes and immersive prototypes' },
  { id: 'portfolio', s: 'Pick, polish and present the work that gets you noticed.', t: 'Portfolio Development & Industry Projects', img: 'planning', alt: 'Team discussing a wall of sticky notes in a bright studio',
    d: 'Studios hire what they can see. Turn coursework and brief-led projects into a focused portfolio and learn to present it with confidence.',
    l: ['Brief-led and collaborative projects', 'Showreel and portfolio curation', 'Presentation, pitching and interviews'], o: 'A professional showreel and portfolio' }
];

const careers = [
  { t: 'Animation', a: 'tablet', b: 'mural', p: 'Bring characters and stories to life for films, series, games and advertising.', r: ['2D Animator', '3D Animator', 'Storyboard Artist', 'Rigging Artist'] },
  { t: 'Visual Effects', a: 'cinema', b: 'clapper', p: 'Create the shots that cannot be filmed, and perfect the ones that can.', r: ['Compositor', 'Roto & Paint Artist', 'Matchmove Artist', 'Lighting Artist'] },
  { t: 'Design & Branding', a: 'studio', b: 'type', p: 'Shape how brands look, speak and feel across print and digital screens.', r: ['Graphic Designer', 'Digital Illustrator', 'Brand Designer', 'Layout Artist'] },
  { t: 'Film & Post-Production', a: 'sound', b: 'lens', p: 'Take raw footage to a finished film through editing, sound and colour.', r: ['Video Editor', 'Colourist', 'Motion Designer', 'Post-Production Coordinator'] },
  { t: '3D & Games', a: 'arcade', b: 'retro', p: 'Build props, characters and worlds for games and interactive experiences.', r: ['3D Modeller', 'Texture Artist', 'Environment Artist', 'Asset Artist'] },
  { t: 'AI & Immersive Media', a: 'code', b: 'headset', p: 'Work where creativity meets intelligent tools, real-time engines and new realities.', r: ['AI Content Creator', 'Virtual Production Artist', 'AR/VR Designer', 'Creative Technologist'] }
];

const industries = [['film', 'Film & OTT'], ['tv', 'Television & Broadcast'], ['wand-magic-sparkles', 'VFX Studios'], ['person-running', 'Animation Studios'], ['gamepad', 'Game Development'], ['bullhorn', 'Advertising'],
  ['hashtag', 'Digital & Social Media'], ['vr-cardboard', 'AR / VR & Immersive'], ['pen-nib', 'Design & Branding'], ['graduation-cap', 'E-Learning'], ['building', 'Architectural Visualisation'], ['calendar-check', 'Events & Live Media']];

const tools = [['Ps', 'Photoshop', '#0b5c94'], ['Ai', 'Illustrator', '#b35a00'], ['Ae', 'After Effects', '#5a3fa8'], ['Pr', 'Premiere Pro', '#7a2f9c'], ['Dr', 'DaVinci Resolve', '#333b46'], ['Bl', 'Blender', '#c25700'], ['My', 'Maya', '#127a7a'], ['Nk', 'Nuke', '#8a6d00'], ['Ue', 'Unreal Engine', '#222'], ['Sp', 'Substance 3D', '#1c7a3e'], ['Hd', 'Houdini', '#c2410c'], ['Fg', 'Figma', '#b3361c']];

// photo, caption, description for screen readers and search engines. Numbers 1 and 10 are shown large.
const gallery = [
  ['smoke', 'Visual effects', 'Swirls of blue and red smoke on a black background'],
  ['pencils', 'Colour & drawing', 'Row of sharpened colouring pencils, one taller than the rest'],
  ['headset', 'Immersive technology', 'White virtual reality headset in soft pink and blue light'],
  ['type', 'Typography', 'Letter A drawn on a tablet beside a red type book'],
  ['slate', 'Film production', 'Clapperboard filled with popcorn on a yellow background'],
  ['workstation', 'Editing suite', 'Large monitor and headphones on a desk in violet light'],
  ['nib', 'Lettering', 'Fountain pen nib writing on lined paper'],
  ['mixer', 'Sound', 'Hand moving over a glowing audio mixer'],
  ['cubes', '3D structures', 'Network of wireframe cubes joined by lines on black'],
  ['palette', 'Paint & colour mixing', 'Painter holding a round palette of wet oil colours'],
  ['sketch', 'Ideas & wireframes', 'Hand sketching screen layouts on paper'],
  ['pads', 'Game design', 'Two players holding game controllers in front of a screen'],
  ['projector', 'Screening', 'Film projector throwing a beam of red light'],
  ['mural', 'Illustration & mural art', 'Painted mural of a face with green eyes'],
  ['vintage', 'Film history', 'Old film reels, cameras and a record on a wall'],
  ['fluid', 'Texture studies', 'Pink and turquoise paint swirling together'],
  ['flowers', 'Art history', 'Classical painting of flowers on a dark background'],
  ['abstract', 'Abstract painting', 'Thick strokes of red, yellow and green paint']
];

const faqs = [
  ['What is the B.CMT-AI programme?', 'The Bachelor of Creative Media Technology & AI is ISD’s flagship programme. It combines creative media technologies such as design, animation, VFX, editing and 3D with Artificial Intelligence.'],
  ['Do I need to know drawing or software before I join?', 'Curiosity and a willingness to practise matter most. The learning path begins with visual fundamentals before moving to advanced tools. The admissions team can advise you on your starting point.'],
  ['How is AI used in the programme?', 'AI is treated as a production tool alongside established creative software. Students explore AI-assisted ideation, image, video and audio workflows, together with the ethics of using them responsibly.'],
  ['Will I build a portfolio?', 'Yes. Portfolio Development & Industry Projects is one of the nine key learning areas, so project work is planned with your final showreel in mind.'],
  ['How does the programme relate to industry frameworks?', 'Programmes are designed with reference to relevant NSDC, NCVT and Media & Entertainment Skills Council (MESC) skill-development frameworks.'],
  ...moreFaqs,
  ['How long is the programme, and who can apply?', `The B.CMT-AI programme takes ${cfg.duration}. The eligibility is ${cfg.eligibility}.`],
  ['How much are the fees, and when does admission start?', 'Please contact the admissions team. They will share the current fee structure and intake dates with you.']
];

const reasons = ['A flagship programme that unites creative media with Artificial Intelligence', 'Practical, studio-style training from the first projects', 'Nine connected learning areas, from graphic design to virtual production', 'Industry-oriented learning built around studio-style briefs', 'Programmes designed with reference to NSDC, NCVT and MESC frameworks', 'Portfolio development planned into the journey', 'Preparation for careers in the global creative media industry'];

/* ----------------------------------------------------------------- partials */
// Uses the small webp versions when they exist; a newly added .jpg works too.
const sizes = JSON.parse(fs.readFileSync(path.join(__dirname, 'assets/img/webp/sizes.json'), 'utf8'));
const img = (n, alt = '', x = '', fit = '(max-width:900px) 100vw, 620px', first = false) => {
  const m = sizes[n], load = first ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  if (!m) return `<img src="assets/img/${n}.jpg" alt="${alt}" ${load} ${x}>`;
  const big = m.s[m.s.length - 1], mid = m.s.includes(800) ? 800 : big;
  return `<img src="assets/img/webp/${n}-${mid}.webp" srcset="${m.s.map(w => `assets/img/webp/${n}-${w}.webp ${w}w`).join(', ')}" sizes="${fit}" width="${m.w}" height="${m.h}" alt="${alt}" ${load} ${x}>`;
};
const fa = (n, b) => `<i class="fa-${b ? 'brands' : 'solid'} fa-${n}" aria-hidden="true"></i>`;
const low = s => s[0].toLowerCase() + s.slice(1);
const hd = t => `<h2 class="hd">${t}</h2>`;
const arrows = `<div class="arrows"><button class="prev" aria-label="Previous">${fa('chevron-left')}</button><button class="next" aria-label="Next">${fa('chevron-right')}</button></div>`;

// Official ISD mark: logo-dark.svg on light backgrounds, logo-light.svg on dark ones
const logo = v => `<a class="logo" href="index.html"><img src="assets/img/logo-${v}.svg" alt="" width="159" height="88"><span><b>International<br>School of Design</b><small>Learn • Design • Build Tomorrow</small></span></a>`;

const socials = () => [['facebook', 'facebook-f'], ['youtube', 'youtube'], ['instagram', 'instagram'], ['linkedin', 'linkedin-in'], ['twitter', 'x-twitter']].map(([k, i]) =>
  cfg.social[k] ? `<a href="${cfg.social[k]}" target="_blank" rel="noopener" aria-label="ISD on ${k}">${fa(i, 1)}</a>` : '').join('');

const menu = [
  ['About', 0, [['About ISD', 'about.html'], ['Vision & mission', 'about.html#vision'], ['Our approach', 'about.html#approach'], ['Industry alignment', 'about.html#alignment'], ['For parents', 'parents.html'], ['Questions & answers', 'admissions.html#faq']]],
  ['Academics', 0, [['B.CMT-AI programme', 'programme.html'], ['Projects', 'programme.html#projects'], ['Tools', 'programme.html#tools'], ['All learning areas', 'learning-areas.html'], ...areas.map(a => [a.t, 'learning-areas.html#' + a.id])]],
  ['Careers', 'careers.html'], ['Gallery', 'gallery.html'], ['Contact', 'contact.html'], ['Admissions', 'admissions.html', 0, 'cta']
];
const items = (list, pg) => list.map(([t, h, sub, c = '']) => {
  if (!sub) return `<li><a class="${c}" href="${h}"${h === pg ? ' aria-current="page"' : ''}>${t}</a></li>`;
  return `<li><button class="drop ${c}" aria-expanded="false">${t} ${fa('caret-down')}</button><ul>${sub.map(([a, b]) => `<li><a href="${b}">${a}</a></li>`).join('')}</ul></li>`;
}).join('');

const tel = p => `<a href="tel:${p.replace(/[^+\d]/g, '')}">${p}</a>`;
const link = ([t, h]) => `<li><a href="${h}">${t}</a></li>`;
const contact = () => `<ul class="ct">
  <li>${fa('phone')}<span>${cfg.phones.map(p => `<a href="tel:${p.replace(/[^+\d]/g, '')}">${p}</a>`).join('<br>') || 'Phone number to be added'}</span></li>
  ${cfg.email ? `<li>${fa('envelope')}<span><a href="mailto:${cfg.email}">${cfg.email}</a></span></li>` : ''}
  <li>${fa('location-dot')}<span>${cfg.address || 'Campus address to be added'}</span></li></ul>`;

const lists = `<section class="section lists"><div class="container three">
  <div><h2>Learning areas</h2><ul>${areas.map(a => link([a.t, 'learning-areas.html#' + a.id])).join('')}</ul></div>
  <div><h2>Career options</h2><ul>${[...careers.map(c => c.r[0]), ...careers.slice(0, 3).map(c => c.r[1])].map(r => link([r, 'careers.html'])).join('')}</ul></div>
  <div><h2>Explore ISD</h2><ul>${[['About ISD', 'about.html'], ['Vision & mission', 'about.html#vision'], ['Our approach', 'about.html#approach'], ['Industry alignment', 'about.html#alignment'], ['B.CMT-AI programme', 'programme.html'], ['Gallery', 'gallery.html'], ['How to apply', 'admissions.html'], ['Questions & answers', 'admissions.html#faq'], ['Contact us', 'contact.html']].map(link).join('')}</ul></div>
</div></section>`;

/* information for search engines */
const ld = o => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o }).replace(/&/g, '\\u0026').replace(/</g, '\\u003c')}</script>`;
const org = { '@type': 'EducationalOrganization', name: 'ISD – International School of Design', alternateName: 'ISD', slogan: 'Create the Future. Design with Intelligence.', telephone: cfg.phones, ...(cfg.email && { email: cfg.email }), ...(cfg.siteUrl && { url: cfg.siteUrl, logo: cfg.siteUrl + '/assets/img/logo-dark.svg' }),
  address: { '@type': 'PostalAddress', streetAddress: '2nd Floor, Thallirethu Arcade, Above SBI Bank, T K Road', addressLocality: 'Pathanamthitta', addressRegion: 'Kerala', postalCode: '689645', addressCountry: 'IN' },
  sameAs: Object.values(cfg.social).filter(Boolean) };
const faqLd = list => ld({ '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const built = [], icons = new Set(['play', 'pause']);

const page = (file, title, desc, body, opt = {}) => {
  built.push(file);
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#2b59a9">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/poppins-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/poppins-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>/*css*/</style>
<script>try{if(sessionStorage.getItem('veil')){sessionStorage.setItem('veil','');var h=document.documentElement;h.className+=' veiled';setTimeout(function(){h.className=h.className.replace(' veiled','')},2500)}}catch(e){}</script>
${file === '404.html' ? '<meta name="robots" content="noindex">' + (cfg.siteUrl ? '<base href="/">' : '') : cfg.siteUrl ? `<link rel="canonical" href="${cfg.siteUrl}/${file === 'index.html' ? '' : file}">
<meta property="og:image" content="${cfg.siteUrl}/assets/img/${opt.head || 'hero'}.jpg">` : ''}
${opt.ld || ''}
</head>
<body class="${file === 'index.html' ? 'home' : 'inner'}">
<a class="skip" href="#main">Skip to content</a>
<div class="veil" aria-hidden="true"><img src="assets/img/logo-light.svg" alt="" width="159" height="88"></div>
<header class="header"><div class="container">
  ${logo('light')}
  <button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav">${fa('bars')}</button>
  <nav class="nav" id="nav" aria-label="Main"><ul class="m2">${items(menu, file)}</ul></nav>
</div></header>
<main id="main">
${opt.head ? `<section class="phead"><div class="container"><div class="txt"><nav aria-label="Breadcrumb"><a href="index.html">Home</a> / ${opt.up ? `<a href="${opt.up[1]}">${opt.up[0]}</a> / ` : ''}${opt.crumb || opt.h1}</nav><h1>${opt.h1}</h1><p>${opt.lead}</p></div>${img(opt.head, '', '', '100vw', true)}</div></section>` : ''}
${body}

</main>
<footer class="footer">
  <div class="container"><div class="cols">
    <div>${logo('light')}<p>Creative education in design, animation, VFX, digital media and Artificial Intelligence.</p>${socials() ? `<div class="soc">${socials()}</div>` : ''}</div>
    <div><h2>Study</h2><ul>${[['B.CMT-AI programme', 'programme.html'], ['Learning areas', 'learning-areas.html'], ['Career paths', 'careers.html'], ['Admissions', 'admissions.html'], ['For parents', 'parents.html']].map(link).join('')}</ul></div>
    <div><h2>ISD</h2><ul>${[['About us', 'about.html'], ['Our approach', 'about.html#approach'], ['Gallery', 'gallery.html'], ['Privacy policy', 'privacy.html']].map(link).join('')}</ul></div>
    <div><h2>Contact</h2>${contact()}</div>
  </div><div class="copy"><span>© ${new Date().getFullYear()} ISD – International School of Design</span><span>Photographs represent the subjects taught. They do not show ISD students or premises.</span></div></div>
</footer>
<aside aria-label="Quick contact">
${file === 'contact.html' && !cfg.whatsapp ? '' : `<a class="chat" href="${cfg.whatsapp ? `https://wa.me/${cfg.whatsapp}` : 'contact.html#enquiry'}">${fa('comment')} Enquire with us</a>`}</aside>
<button class="up" aria-label="Back to top">${fa('chevron-up')}</button>
<div class="acc"><button aria-label="Accessibility options" aria-expanded="false">${fa('universal-access')}</button>
  <div hidden><button data-acc="text" aria-pressed="false">${fa('text-height')} Larger text</button><button data-acc="contrast" aria-pressed="false">${fa('circle-half-stroke')} High contrast</button><button data-acc="motion" aria-pressed="false">${fa('pause')} Pause motion</button></div></div>
<script src="assets/js/main.js"></script>
<script src="assets/js/motion.js"></script>
</body>
</html>
`;
  for (const m of html.matchAll(/fa-(?:solid|brands) fa-([\w-]+)/g)) icons.add(m[1]);
  fs.writeFileSync(path.join(__dirname, file), html.replace(/learning-areas\.html#([\w-]+)/g, (m, id) => detail[id] ? detail[id].file : m).replace(/&(?!#?\w+;)/g, '&amp;'));
  console.log('built', file);
};

/* --------------------------------------------------------------------- home */
const journey = [['Foundation', 'Drawing, design principles, colour, typography and visual storytelling.'], ['Core production', 'Animation, editing, 3D and compositing, with AI-assisted workflows alongside.'], ['Advanced practice', 'Motion graphics, lighting, virtual production and emerging technologies.'], ['Portfolio & projects', 'Brief-led work, a polished showreel and career preparation.']];
const projects = [['appcrop', 'Brand identity', 'One idea carried across print, packaging and screens.', 'graphic-design'], ['corridor', '3D environment', 'Model, texture and light a place worth exploring.', '3d'], ['onset', 'Short film', 'Take a story from script to screening.', 'editing'], ['glow', 'AI campaign', 'Concept, create and reflect, with the process documented.', 'ai'], ['class', 'Final showreel', 'Choose your strongest work and present it.', 'portfolio']];
const beliefs = [['Vision', 'To be a school where creativity and intelligent technology grow together, shaping professionals who design the future rather than wait for it.'], ['Mission', 'To develop industry-ready professionals in Design, Animation, VFX, Digital Media and Artificial Intelligence through practical training and industry-oriented learning.'], ['Values', 'Curiosity before comfort. Craft before shortcuts. Collaboration before ego. Responsible use of every new tool we pick up.']];

const slides = [
  { im: 'vstudio', go: 'Create', h: ['Create', 'the future'], p: 'Design, animation, VFX and AI, learned together as one creative practice.', b: ['Explore B.CMT-AI', 'programme.html'] },
  { im: 'spiral2', go: 'Direct', h: ['Direct', 'the machine'], p: 'Learn where Artificial Intelligence speeds up the work, and where your judgement has to lead.', b: ['AI at ISD', 'learning-areas.html#ai'] },
  { im: 'vr', go: 'Apply', h: ['Begin after', 'Plus Two'], p: `A ${cfg.duration.replace(' years', '-year')} programme. Admission enquiries are welcome.`, b: ['How to apply', 'admissions.html'] }
];
const stages = ['sketch', 'workstation', 'timeline', 'talk'];
const roles = [...new Set(careers.flatMap(c => c.r))].slice(0, 16);
const mapLink = cfg.mapEmbed.replace(/&?output=embed/, '');

const home = `
<section class="stage" aria-roledescription="carousel" aria-label="Welcome">
  ${slides.map((s, i) => `<div class="s${i ? '' : ' on'}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}"${i ? ' inert' : ''}><div class="pic">${img(s.im, '', '', '100vw', !i)}</div>
  <div class="container"><h${i ? 2 : 1} class="mega">${i ? '' : '<span class="vh">ISD – International School of Design: </span>'}${s.h.map(l => `<span class="ln"><span>${l}</span></span>`).join(' ')}</h${i ? 2 : 1}><div class="say"><p>${s.p}</p><a class="btn cy" href="${s.b[1]}">${s.b[0]}</a></div></div></div>`).join('\n  ')}
  <div class="container dial"><div>${slides.map((s, i) => `<button${i ? '' : ' aria-current="true"'}><i class="barline"></i>${s.go}<span class="vh">: slide ${i + 1}, ${s.h.join(' ')}</span></button>`).join('')}</div><button class="hold" aria-label="Pause slides" aria-pressed="false">${fa('pause')}</button></div>
</section>

<section class="win"><div class="pin">
  <div class="art" aria-hidden="true"><img src="assets/img/webp/ink-1600.webp" alt="" width="1600" height="900" loading="lazy"><video muted loop playsinline preload="none" data-src="assets/video/ink.mp4"></video></div>
  <dl class="fact l"><div><dt>programme length</dt><dd>${cfg.duration}</dd></div><div><dt>connected learning areas</dt><dd>${areas.length}</dd></div></dl>
  <dl class="fact r"><div><dt>the eligibility to join</dt><dd>Plus Two</dd></div><div><dt>used alongside every craft</dt><dd>AI</dd></div></dl>
  <div class="tell"><h2>One school for every screen</h2><p>Draw it, film it, model it, animate it. At ISD the disciplines are taught side by side, the way studios use them.</p><a class="btn cy" href="about.html">Why ISD</a></div>
</div></section>

<section class="areas" aria-labelledby="ah"><div class="container"><h2 id="ah">Nine areas. Choose where to look first.</h2>
  <ul>${areas.map((a, i) => `<li${i ? '' : ' class="on"'}><a href="learning-areas.html#${a.id}"><span class="pic">${img(a.img, '', '', '(max-width:900px) 80vw, 100vw')}</span><b>${a.t}</b><span class="d">${a.s}</span></a></li>`).join('')}</ul></div>
</section>

<section class="path"><div class="pin"><div class="container"><h2 class="hd">From first line to final showreel</h2><p>${cfg.duration.replace(/^\w/, c => c.toUpperCase())}, in four steps. This is an indicative path; the admissions team shares the detailed curriculum.</p></div>
  <ol class="rail">${journey.map(([n, d], i) => `<li>${img(stages[i], '', '', '(max-width:900px) 84vw, 60vw')}<div><h3>${n}</h3><p>${d}</p></div></li>`).join('')}<li class="end"><h3>Bachelor of Creative Media Technology & AI</h3><a class="btn cy" href="programme.html">See the full programme</a></li></ol>
  <div class="container"><div class="gauge"><i></i></div></div>
</div></section>

<section class="roll" aria-label="Career roles"><div>${[0, 1].map(k => `<ul${k ? ' aria-hidden="true"' : ''}>${roles.map(r => `<li>${r}</li>`).join('')}</ul>`).join('')}</div></section>

<section class="work"><div class="shot" data-drift>${img('cinema', '', '', '(max-width:900px) 100vw, 50vw')}</div>
  <div class="txt"><h2 class="hd">Where it can take you</h2><dl>${careers.map(c => `<div><dt>${c.t}</dt><dd>${c.r.slice(0, 3).join(', ')}</dd></div>`).join('')}</dl><a class="go" href="careers.html">See every career path ${fa('arrow-right')}</a></div>
</section>

<section class="section made" data-slider><div class="container top"><div><h2 class="hd">Projects you could build</h2><p>The kinds of work a portfolio is made of.</p></div>${arrows}</div>
  <div class="track">${projects.map(([i, n, d, h]) => `<a href="learning-areas.html#${h}"><span class="frame">${img(i, '', '', '(max-width:600px) 82vw, 560px')}</span><b>${n}</b><span>${d}</span></a>`).join('')}</div>
</section>

<section class="section quiz"><div class="container"><div><h2 class="hd">Good questions to ask first</h2><p>Choosing with your family? There is a page written for parents too.</p><a class="go" href="parents.html">For parents ${fa('arrow-right')}</a></div>
  <div>${faqs.slice(0, 5).map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>

<section class="visit"><div class="back" data-drift>${img('wave', '', '', '100vw')}</div><div class="container"><h2 class="mega">Come and see ISD</h2><div class="say"><p>${cfg.address}</p><p class="tels">${cfg.phones.map(tel).join('')}</p><a class="btn cy" href="contact.html#enquiry">Send an enquiry</a> <a class="btn ghost" href="${mapLink}" target="_blank" rel="noopener">Open in Google Maps</a></div></div></section>`;
page('index.html', 'ISD – International School of Design | B.CMT-AI', 'ISD – International School of Design. Creative education in design, animation, VFX, digital media and AI. B.CMT-AI programme in Pathanamthitta, Kerala.', home, { ld: ld(org) });

/* ------------------------------------------------------------- inner pages */
const aside = `<aside class="aside links"><h2 class="under">Next steps</h2><ul>${[['B.CMT-AI programme', 'programme.html'], ['Learning areas', 'learning-areas.html'], ['Career paths', 'careers.html'], ['How to apply', 'admissions.html'], ['Questions & answers', 'admissions.html#faq']].map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul><a class="btn cy" style="margin-top:24px" href="contact.html#enquiry">Enquire now</a></aside>`;
const band = t => `<section class="band"><div class="container"><h2>${t}</h2><a class="btn line" href="contact.html#enquiry">Enquire with us</a></div></section>`;

page('about.html', 'About Us | ISD – International School of Design', 'About ISD, a creative education institution for design, animation, VFX, digital media and Artificial Intelligence.', `
<section class="section"><div class="container lay"><div class="prose">
  <h2 class="under">Who we are</h2>
  <p>ISD – International School of Design is a creative education institution focused on developing industry-ready professionals in Design, Animation, VFX, Digital Media, and Artificial Intelligence.</p>
  <p>Our programmes integrate creative skills, emerging technologies, practical training, and industry-oriented learning to prepare students for careers in the global creative media industry.</p>
  <p>The way images, films and games are made is changing quickly. We believe the people who thrive will be those who combine a trained eye with technical confidence, so we teach both side by side.</p>
  ${img('team', 'Students collaborating with laptops around a wooden table', 'style="margin-top:28px;width:100%;height:380px;object-fit:cover"')}
  <h2 class="under" id="vision">Vision, mission & values</h2>
  ${beliefs.map(([t, d]) => `<p><strong>${t}.</strong> ${d}</p>`).join('')}
  <h2 class="under" id="approach">Our approach</h2>
  <ol class="steps"><li><b>Learn the fundamentals</b>Drawing, composition, colour, storytelling and visual thinking come before software.</li><li><b>Practise with the tools</b>Workshops and guided studio time turn techniques into habits.</li><li><b>Create to a brief</b>Individual and team projects follow the way studios plan, review and deliver work.</li><li><b>Review and refine</b>Regular critiques teach you to explain your choices and improve them.</li><li><b>Present your portfolio</b>Your best work is shaped into a showreel that speaks for you.</li></ol>
  <h2 class="under" id="alignment">Industry alignment</h2>
  <p>Our programmes are designed with reference to relevant skill-development frameworks from:</p>
  <ul class="ticks lineticks" style="margin-top:10px"><li><strong>NSDC</strong> – National Skill Development Corporation</li><li><strong>NCVT</strong> – National Council for Vocational Training</li><li><strong>MESC</strong> – Media & Entertainment Skills Council</li></ul>
  <p style="margin-top:14px">These frameworks describe the skills expected in specific job roles, which helps keep learning connected to the work our students want to do.</p>
</div>${aside}</div></section>${band('Create the Future. Design with Intelligence.')}`,
  { head: 'desk', h1: 'About ISD', lead: 'A creative education institution for design, animation, VFX, digital media and Artificial Intelligence.' });

page('programme.html', 'B.CMT-AI Programme | ISD – International School of Design', 'Bachelor of Creative Media Technology & AI (B.CMT-AI): an industry-focused programme combining creative media technologies with Artificial Intelligence.', `
<section class="section"><div class="container lay"><div class="prose">
  <h2 class="under">Programme overview</h2>
  <p>The Bachelor of Creative Media Technology & AI is an industry-focused programme combining creative media technologies with Artificial Intelligence.</p>
  <p>Instead of training for a single piece of software, you learn how an entire production works: the idea, the design, the shot, the edit and the final delivery. AI is introduced as part of that process, so you learn to direct it with taste and judgement.</p>
  <h2 class="under">At a glance</h2>
  <table class="facts"><tr><th scope="row">Programme</th><td>Bachelor of Creative Media Technology & AI (B.CMT-AI)</td></tr><tr><th scope="row">Focus</th><td>Creative media technologies combined with Artificial Intelligence</td></tr><tr><th scope="row">Learning style</th><td>Practical training and industry-oriented projects</td></tr><tr><th scope="row">Industry alignment</th><td>Designed with reference to relevant NSDC, NCVT and MESC frameworks</td></tr><tr><th scope="row">Duration</th><td>${cfg.duration}</td></tr><tr><th scope="row">Eligibility</th><td>${cfg.eligibility}</td></tr><tr><th scope="row">Fees & intake dates</th><td>Available from the <a class="more" href="contact.html#enquiry">admissions team</a></td></tr></table>
  <h2 class="under">Key learning areas</h2>
  <ul class="ticks lineticks">${areas.map(a => `<li><a href="learning-areas.html#${a.id}">${a.t}</a></li>`).join('')}</ul>
  <h2 class="under">Your learning journey</h2>
  <p style="margin-bottom:16px">An indicative path through the programme. The detailed curriculum is shared by the admissions team.</p>
  <ol class="steps"><li><b>Foundation</b>Drawing, design principles, colour, typography and visual storytelling.</li><li><b>Core production</b>Animation, editing, 3D and compositing, with AI-assisted workflows alongside.</li><li><b>Advanced practice</b>Motion graphics, lighting, virtual production and emerging technologies.</li><li><b>Portfolio & projects</b>Brief-led work, a polished showreel and career preparation.</li></ol>
  <h2 class="under">Who it suits</h2>
  <ul class="ticks lineticks"><li>Students who draw, film, edit, game or simply love how things are made</li><li>Curious minds who want to work with AI, not just watch it</li><li>Anyone planning a career in film, animation, games, advertising or digital media</li></ul>
</div>${aside}</div></section><section class="section tint" id="projects" data-slider><div class="container">
  <div class="top"><h2 class="hd">Projects you could build</h2>${arrows}</div>
  <div class="track projs">${projects.map(([i, t, d, h]) => `<a href="learning-areas.html#${h}">${img(i)}<h3>${t}</h3><p>${d}</p></a>`).join('')}</div>
</div></section>

<section class="section" id="tools"><div class="container kit">
  <div><h2 class="hd">Tools of the industry</h2><p>Examples of software widely used across creative media. Product names belong to their respective owners.</p></div>
  <ul>${tools.map(t => `<li>${t[1]}</li>`).join('')}</ul>
</div></section>
${band('Ready to find out more about B.CMT-AI?')}`,
  { ld: ld({ '@type': 'Course', name: 'Bachelor of Creative Media Technology & AI (B.CMT-AI)', description: 'An industry-focused programme combining creative media technologies with Artificial Intelligence.', provider: org }), head: 'keys', crumb: 'B.CMT-AI', h1: 'Bachelor of Creative Media Technology & AI', lead: 'B.CMT-AI is the flagship programme of ISD, bringing creative media and Artificial Intelligence together.' });

page('learning-areas.html', 'Learning Areas | ISD – International School of Design', 'The nine key learning areas of B.CMT-AI: design, animation, VFX, editing, motion graphics, 3D, AI, virtual production and portfolio.', `
<section class="section"><div class="container">${areas.map(a => `<article class="area" id="${a.id}">${img(a.img, a.alt)}<div><h2>${a.t}</h2><p>${a.d}</p><ul class="ticks">${a.l.map(x => `<li>${x}</li>`).join('')}</ul><p class="out">You could create: ${low(a.o)}</p><a class="btn" style="margin-top:22px" href="${detail[a.id].file}">More about this area</a></div></article>`).join('')}</div></section>${band('Not sure which area suits you? Let’s talk.')}`,
  { head: 'workspace', h1: 'Learning Areas', lead: 'Nine connected disciplines that together form the B.CMT-AI programme.' });

page('careers.html', 'Career Paths | ISD – International School of Design', 'Explore careers in animation, VFX, graphic design, film editing, games, AI and immersive media, with example job roles and how ISD helps you prepare.', `
<section class="section"><div class="container"><h2 class="vh">Career areas</h2><div class="cards3">${careers.map(c => `<article class="card">${img(c.a)}<h3>${c.t}</h3><p>${c.p}</p><p class="roles">${c.r.join(', ')}</p></article>`).join('')}</div>
<p style="margin-top:30px">These roles are examples of where creative media skills can lead. Opportunities depend on your portfolio, interests and the job market.</p></div></section>
<section class="section tint"><div class="container"><div class="top">${hd('Industries that need creative skills')}</div><div class="ind">${industries.map(([i, t]) => `<div class="tile">${fa(i)}${t}</div>`).join('')}</div></div></section>
<section class="section"><div class="container lay"><div class="prose"><h2 class="under">How we help you prepare</h2><ol class="steps"><li><b>Portfolio reviews</b>Choose, refine and sequence the work that shows you at your best.</li><li><b>Brief-led projects</b>Practise meeting deadlines, taking feedback and working in a team.</li><li><b>Presentation skills</b>Learn to pitch an idea and talk about your process with confidence.</li></ol></div>${aside}</div></section>`,
  { head: 'audience', h1: 'Career Paths', lead: 'Creative media skills open doors across film, games, advertising, design and emerging technology.' });

page('gallery.html', 'Gallery | ISD – International School of Design', 'A visual look at creative media: design, film, sound, motion graphics, games, typography and immersive technology, from ISD in Pathanamthitta, Kerala.', `
<section class="section"><div class="container"><div class="gal">${gallery.map(([i, t, alt], n) => `<button>${img(i, alt, '', n % 9 ? '(max-width:900px) 50vw, 410px' : '(max-width:900px) 100vw, 830px')}<span>${t}</span></button>`).join('')}</div><p>Images are representative of the disciplines we teach.</p></div></section>
<dialog class="lb" aria-label="Image preview"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" alt=""><p></p><button aria-label="Close">${fa('xmark')}</button></dialog>`,
  { head: 'bubbles', h1: 'Gallery', lead: 'The colours, tools and techniques behind creative media.' });

page('admissions.html', 'Admissions | ISD – International School of Design', 'How to apply for B.CMT-AI at ISD, Pathanamthitta: four simple steps, the documents to keep ready, Plus Two eligibility and answers to common questions.', `
<section class="section"><div class="container lay"><div class="prose"><h2 class="under">How to apply</h2>
<ol class="steps"><li><b>Send an enquiry</b>Share your contact details and your most recent qualification using the enquiry form.</li><li><b>Talk to admissions</b>The programme takes ${cfg.duration}. Eligibility is ${cfg.eligibility}. Ask about intake dates and the fee structure.</li><li><b>Discuss your interests</b>Tell us what you enjoy creating. Bring sketches, edits or photos if you have them.</li><li><b>Complete your application</b>The team will explain the documents needed and confirm the next steps.</li></ol>
<h2 class="under">Keep these ready</h2><ul class="ticks lineticks"><li>Academic mark lists and certificates</li><li>Government-issued photo ID</li><li>Recent passport-size photographs</li><li>Samples of creative work, if you have any</li></ul><p style="margin-top:12px">The admissions team will confirm the final document list.</p>
<h2 class="under" id="faq">Questions & answers</h2>${faqs.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>${aside}</div></section>`,
  { ld: faqLd(faqs), head: 'grad', h1: 'Admissions', lead: 'Your path into ISD, one clear step at a time.' });

page('contact.html', 'Contact Us | ISD – International School of Design', 'Call, visit or send an enquiry to ISD – International School of Design, T K Road, Pathanamthitta, Kerala. Ask about B.CMT-AI, eligibility and admissions.', `
<section class="section"><div class="container lay"><div id="enquiry"><h2 class="under">Send an enquiry</h2>
<form class="form" data-whatsapp="${cfg.whatsapp}" data-email="${cfg.email}" data-phone="${cfg.phones.at(-1) || ''}">
<label>Full name<input name="Name" required autocomplete="name"></label>
<label>Phone number<input name="Phone" type="tel" required autocomplete="tel" pattern="[0-9+\\-\\s]{8,17}" title="Enter a valid phone number"></label>
<label>Email<input name="Email" type="email" autocomplete="email"></label>
<label>Highest qualification<select name="Qualification"><option value="">Select</option><option>Currently in Class 12</option><option>Completed Class 12</option><option>Diploma</option><option>Graduate</option><option>Other</option></select></label>
<label class="full">I am interested in<select name="Interest"><option>B.CMT-AI programme</option>${areas.map(a => `<option>${a.t}</option>`).join('')}</select></label>
<label class="full">Message<textarea name="Message" rows="5"></textarea></label>
<div class="full"><button class="btn cy">Send enquiry</button></div><p class="msg full" role="status"></p></form></div>
<aside class="aside ctc"><h2 class="under">Get in touch</h2>${contact()}</aside></div></section>`,
  { head: 'building', h1: 'Contact Us', lead: 'Questions about B.CMT-AI, admissions or a visit? We would love to hear from you.' });

page('privacy.html', 'Privacy Policy | ISD – International School of Design', 'How ISD – International School of Design handles the details you share on this website, including the enquiry form, browser storage and how to delete your data.', `
<section class="section"><div class="container prose"><h2 class="under">Information you share</h2><p>When you use the enquiry form, your details are placed in a WhatsApp or email message that you send to us yourself. This website does not store the form contents.</p><h2 class="under">How we use it</h2><p>We use your details only to reply to your enquiry and to share information about programmes and admissions.</p><h2 class="under">Cookies and storage</h2><p>This website does not use advertising or tracking cookies. If you change an accessibility option, that choice is saved in your own browser.</p><h2 class="under">Questions</h2><p>To ask about, correct or delete information you have sent us, please use the details on the <a class="more" href="contact.html">contact page</a>.</p></div></section>`,
  { head: 'typing', h1: 'Privacy Policy', lead: 'A short, plain explanation of how we handle your information.' });

/* ------------------------------------------------- learning area pages */
areas.forEach((a, i) => {
  const d = detail[a.id], next = areas[(i + 1) % areas.length], prev = areas[(i + areas.length - 1) % areas.length];
  page(d.file, `${a.t} | ISD, Pathanamthitta`, `Learn ${a.t} at ISD – International School of Design, Pathanamthitta, Kerala. Topics, projects, tools and career roles.`, `
<section class="section"><div class="container"><p class="lead wide">${d.intro}</p>
  <h2 class="hd sub">What you explore</h2><dl class="topics">${d.topics.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl>
  <p class="noteline">These are typical topics for this area. The admissions team can share the detailed curriculum.</p></div></section>
<section class="dark"><div class="container"><h2 class="hd">Projects you could build</h2><div class="three plist">${d.projects.map(([t, x]) => `<div><h3>${t}</h3><p>${x}</p></div>`).join('')}</div></div></section>
<section class="section"><div class="container three facts3">
  <div><h2>Commonly used tools</h2><ul class="ticks">${d.tools.map(t => `<li>${t}</li>`).join('')}</ul></div>
  <div><h2>Where it can lead</h2><ul class="ticks">${d.roles.map(t => `<li>${t}</li>`).join('')}</ul></div>
  <div class="try"><h2>Try this before you join</h2><p>${d.start}</p></div>
</div></section>
<nav class="container pn" aria-label="Learning areas"><a href="${detail[prev.id].file}">${fa('arrow-left')} ${prev.t}</a><a href="${detail[next.id].file}">${next.t} ${fa('arrow-right')}</a></nav>
${band('Interested in ' + a.t + '?')}`,
    { head: { 'graphic-design': 'colour', animation: 'mural', vfx: 'reels', editing: 'timeline', 'motion-graphics': 'gradient', '3d': 'spiral2', ai: 'wave', 'virtual-production': 'vr', portfolio: 'talk' }[a.id], h1: a.t, lead: a.d, up: ['Learning areas', 'learning-areas.html'] });
});

/* -------------------------------------------------------- parents page */
page('parents.html', 'For Parents | ISD – International School of Design', 'A guide for parents: what creative media is, where it can lead and what to ask before choosing ISD in Pathanamthitta, Kerala.', `
<section class="section"><div class="container lay"><div class="prose">
  <h2 class="under">What is creative media?</h2>
  <p>It is the work behind films, advertisements, games, apps, websites and online videos. People in this field design graphics, edit footage, create animation, build 3D models and add visual effects.</p>
  <p>The B.CMT-AI programme brings these skills together and teaches students to use Artificial Intelligence with care and good judgement.</p>
  <h2 class="under">Questions parents often ask</h2>${parentFaqs.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}
  <h2 class="under">What to ask us when you visit</h2><p>Please ask about everything that matters to your family. This list may help:</p>
  <ul class="ticks lineticks" style="margin-top:10px">${parentAsk.map(t => `<li>${t}</li>`).join('')}</ul>
  <h2 class="under">How you can help at home</h2><dl class="topics">${parentHelp.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl>
</div>${aside}</div></section>${band('Come and meet us, with your questions.')}`,
  { ld: faqLd(parentFaqs), head: 'friends', h1: 'For Parents', lead: 'Clear answers about creative media, careers and choosing the right place to study.' });

page('404.html', 'Page not found | ISD – International School of Design', 'This page could not be found on the ISD – International School of Design website.', `
<section class="section"><div class="container prose"><h2 class="under">Try one of these</h2><ul class="ticks lineticks">${[['Home', 'index.html'], ['B.CMT-AI programme', 'programme.html'], ['Learning areas', 'learning-areas.html'], ['Admissions', 'admissions.html'], ['Contact us', 'contact.html']].map(([n, h]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></div></section>`,
  { head: 'workspace', h1: 'Page not found', lead: 'The link may be old, or the address may have a typing mistake.' });

/* sitemap and robots: made once siteUrl is set in site.config.js */
if (cfg.siteUrl) {
  fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${built.filter(f => f !== '404.html').map(f => `  <url><loc>${cfg.siteUrl}/${f === 'index.html' ? '' : f}</loc></url>`).join('\n')}
</urlset>
`);
  fs.writeFileSync(path.join(__dirname, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`);
}

/* style.css + only the icons used above, placed inside every page so nothing blocks the first view. Edit style.css, then run: node build.js */
const faCss = fs.readFileSync(path.join(__dirname, 'assets/fa/css/all.min.css'), 'utf8');
const glyph = n => { const m = faCss.match(new RegExp('\\.fa-' + n + '(?=[,{:])[^{}]*\\{[^}]*?"(\\\\?[^"]+)"')); if (!m) throw new Error('Icon not found: ' + n); return m[1]; };
// Small icon fonts hold only the icons in icons.json; if a new icon is used, the full fonts are loaded instead.
const small = JSON.parse(fs.readFileSync(path.join(__dirname, 'assets/fonts/icons.json'), 'utf8'));
// The ISD letters as a window shape, made from the official logo
const mask = fs.readFileSync(path.join(__dirname, 'assets/img/logo-light.svg'), 'utf8').replace(/(<g clip-path="url\(#clip_2\)">)[\s\S]*?<\/g>/, (m, a) => a + '<path d="M50 150h170v100H50z"/></g>');
const iconFont = [...icons].every(n => small.includes(n)) ? ['../fonts/icons-solid', '../fonts/icons-brands'] : ['../fa/webfonts/fa-solid-900', '../fa/webfonts/fa-brands-400'];
const css = (fs.readFileSync(path.join(__dirname, 'assets/css/base.css'), 'utf8') + fs.readFileSync(path.join(__dirname, 'assets/css/dark.css'), 'utf8').replaceAll('LOGO_MASK', () => 'data:image/svg+xml;base64,' + Buffer.from(mask).toString('base64')) + `
@font-face{font-family:icons;font-weight:900;font-display:block;src:url(${iconFont[0]}.woff2) format("woff2")}
@font-face{font-family:brands;font-weight:400;font-display:block;src:url(${iconFont[1]}.woff2) format("woff2")}
.fa-solid,.fa-brands{display:inline-block;font:900 1em/1 icons;-webkit-font-smoothing:antialiased}
.fa-brands{font:400 1em/1 brands}
${[...icons].map(n => `.fa-${n}::before{content:"${glyph(n)}"}`).join('')}
`).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/\.\.\//g, 'assets/');
for (const f of built) {
  const p = path.join(__dirname, f);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('/*css*/', () => css));
}
