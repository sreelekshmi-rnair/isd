// Text for the nine learning area pages, the parents' page and the extra questions.
// Edit here, then run:  node build.js

// key = area id in build.js
const detail = {
  'graphic-design': {
    file: 'graphic-design.html',
    intro: 'Graphic design turns a message into something people understand at a glance. It sits behind every logo, poster, package, app screen and film title, which is why it comes first in creative media study.',
    topics: [['Composition', 'Arranging space, balance and focus so the eye knows where to go.'], ['Typography', 'Choosing and setting type so words are easy to read and carry the right tone.'], ['Colour', 'Building palettes that set a mood and stay consistent in print and on screen.'], ['Digital illustration', 'Drawing with a pen tablet, from rough sketch to finished artwork.'], ['Brand identity', 'Designing a logo and the system of colour, type and images around it.'], ['Layout', 'Structuring posters, pages and social media designs with grids.']],
    tools: ['Photoshop', 'Illustrator', 'Figma'],
    projects: [['Poster series', 'Three posters for one event that clearly belong together.'], ['Brand kit', 'A logo, palette and type system for a small local business.'], ['Illustrated story', 'A short story told in six digital illustrations.']],
    roles: ['Graphic Designer', 'Digital Illustrator', 'Brand Designer', 'Layout Artist'],
    start: 'Pick a poster you like and redraw its layout using only boxes and lines. You will start to see the structure hiding under the design.' },
  animation: {
    file: 'animation.html',
    intro: 'Animation is acting, drawing and timing combined. The software changes over the years, but the principles that make a movement feel heavy, quick, sad or funny stay the same in 2D and 3D.',
    topics: [['Principles of animation', 'Squash and stretch, anticipation, timing and the other basics of believable motion.'], ['Storyboarding', 'Planning a story shot by shot before any animation begins.'], ['Animatics', 'Putting the storyboard on a timeline to test pace and sound.'], ['2D animation', 'Bringing drawn characters to life frame by frame and with digital rigs.'], ['Rigging basics', 'Building the controls that let an animator move a 3D character.'], ['Character performance', 'Posing, expression and body language that show what a character feels.']],
    tools: ['After Effects', 'Maya', 'Blender'],
    projects: [['Bouncing ball set', 'One exercise, three balls, each with a different weight.'], ['Walk cycle', 'A looping walk that shows a clear personality.'], ['Ten-second short', 'A tiny story with a beginning, a middle and an end.']],
    roles: ['2D Animator', '3D Animator', 'Storyboard Artist', 'Rigging Artist'],
    start: 'Make a flipbook from a small notepad. Twenty pages of a ball rolling off a table will teach you more about timing than any app.' },
  vfx: {
    file: 'vfx-compositing.html',
    intro: 'Visual effects add what could not be filmed: a storm, a distant city, or the removal of a safety wire. Compositing is the final step, where every layer is blended into one believable shot.',
    topics: [['Keying', 'Removing green or blue screens cleanly, including hair and soft edges.'], ['Rotoscoping', 'Cutting a moving subject out of a shot, frame by frame.'], ['Tracking', 'Matching digital elements to the movement of a real camera.'], ['Set extension', 'Making a small location look large with painted or 3D backgrounds.'], ['Matching light and colour', 'Making added elements look as if they were there on the day.'], ['Planning for VFX', 'What to capture during filming so the effect works later.']],
    tools: ['Nuke', 'After Effects', 'Houdini'],
    projects: [['Screen replacement', 'Put new content on a phone screen in a moving shot.'], ['Set extension', 'Turn an ordinary street into a different place or time.'], ['VFX breakdown', 'A short video that shows each layer of your shot.']],
    roles: ['Compositor', 'Roto & Paint Artist', 'Matchmove Artist', 'VFX Coordinator'],
    start: 'Watch VFX breakdown videos of films you know. Pause before each reveal and guess which parts of the shot are real.' },
  editing: {
    file: 'video-editing.html',
    intro: 'An editor decides what the audience sees, for how long, and what comes next. Colour grading then gives the finished film its mood. Both skills are used in cinema, advertising, weddings, news and online video.',
    topics: [['Story and structure', 'Finding the clearest way to tell a story from hours of footage.'], ['Cutting and pace', 'Using rhythm to build tension, humour or calm.'], ['Sound', 'Cleaning dialogue, choosing music and layering effects.'], ['Colour correction', 'Balancing shots so that a scene looks consistent.'], ['Colour grading', 'Creating a look that supports the story.'], ['Delivery', 'Exporting correctly for cinema, television and social platforms.']],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    projects: [['One scene, two moods', 'Edit the same footage as a comedy and as a thriller.'], ['Promo film', 'A sixty-second film for a local business or cause.'], ['Graded sequence', 'A short scene with a before-and-after colour grade.']],
    roles: ['Video Editor', 'Colourist', 'Assistant Editor', 'Post-Production Coordinator'],
    start: 'Film a simple task, such as making tea, in ten short shots. Then try to tell the whole story using only five of them.' },
  'motion-graphics': {
    file: 'motion-graphics.html',
    intro: 'Motion graphics is graphic design with time added. It is used in title sequences, explainer videos, sports broadcasts, app animations and much of the advertising you see online.',
    topics: [['Movement and easing', 'Making shapes start, travel and stop in a natural way.'], ['Kinetic typography', 'Animating words so the movement adds to the meaning.'], ['Explainer videos', 'Turning a difficult idea into a short, clear animation.'], ['Title design', 'Setting the tone of a film or series in a few seconds.'], ['Broadcast graphics', 'Lower thirds, transitions and channel branding.'], ['Working with sound', 'Timing movement to music, voice and effects.']],
    tools: ['After Effects', 'Illustrator', 'Blender'],
    projects: [['Animated logo', 'Bring an existing logo to life in five seconds.'], ['Explainer', 'Explain one everyday idea in under a minute.'], ['Title sequence', 'An opening for a film you wish existed.']],
    roles: ['Motion Designer', 'Title Designer', 'Broadcast Graphics Artist', 'Explainer Video Animator'],
    start: 'Watch a film’s opening titles with the sound off, then with it on. Note what the movement tells you before the story begins.' },
  '3d': {
    file: '3d-modelling.html',
    intro: '3D artists build the objects, characters and places we see in films, games, product adverts and building previews. It is part sculpture, part painting and part photography.',
    topics: [['Modelling', 'Building clean shapes, from simple props to complex objects.'], ['Digital sculpting', 'Shaping organic forms such as faces, creatures and cloth.'], ['UV mapping', 'Unfolding a model so that textures fit it correctly.'], ['Materials and texturing', 'Making surfaces look like metal, wood, skin or glass.'], ['Lighting', 'Using light to create depth, mood and focus.'], ['Rendering', 'Turning a finished scene into final images.']],
    tools: ['Maya', 'Blender', 'Substance 3D'],
    projects: [['Everyday prop', 'Recreate an object from your home so it looks real.'], ['Small room', 'A furnished corner, lit for both morning and night.'], ['Game-ready asset', 'A detailed model built to run smoothly in real time.']],
    roles: ['3D Modeller', 'Texture Artist', 'Lighting Artist', 'Environment Artist'],
    start: 'Blender is free to download. Try building a table and a cup, then move one light around and watch the scene change.' },
  ai: {
    file: 'ai-creative-production.html',
    intro: 'AI tools can speed up research, rough ideas and repetitive production tasks. They still need a person who knows what good work looks like, so this area teaches you to direct them and to judge the results.',
    topics: [['How generative AI works', 'A plain explanation of what these tools can and cannot do.'], ['Prompting', 'Describing an idea clearly and improving it step by step.'], ['AI for concepts', 'Exploring moods, styles and directions quickly.'], ['AI in production', 'Using it for clean-up, upscaling, captions and audio.'], ['Human finishing', 'Correcting, combining and refining results with standard tools.'], ['Ethics and copyright', 'Consent, credit, bias and honest disclosure.']],
    tools: ['Image generation tools', 'Video and audio AI tools', 'AI features in editing software'],
    projects: [['Concept board', 'Three visual directions for one brief, with your choice explained.'], ['Hybrid artwork', 'An AI-assisted image finished by hand, with every step shown.'], ['Responsible-use guide', 'A one-page checklist for using AI in a creative team.']],
    roles: ['AI Content Creator', 'Creative Technologist', 'Concept Artist', 'Digital Content Producer'],
    start: 'Ask an AI tool for an image, then list five things that are wrong with it. Spotting the faults is the skill that matters.' },
  'virtual-production': {
    file: 'virtual-production.html',
    intro: 'Virtual production places actors in front of real-time digital worlds, so directors can see the final scene while filming. The same technology drives games, virtual tours and immersive experiences.',
    topics: [['Real-time engines', 'Building scenes that respond instantly, as a game does.'], ['Virtual environments', 'Creating digital locations that are ready for the camera.'], ['Virtual cameras', 'Planning shots inside a 3D scene before filming.'], ['On-set workflow', 'How camera, lighting and digital teams work together.'], ['AR and VR', 'Designing for headsets and phone-based experiences.'], ['Performance', 'Keeping real-time scenes detailed and smooth.']],
    tools: ['Unreal Engine', 'Maya', 'Blender'],
    projects: [['Real-time scene', 'A digital location with changing time of day.'], ['Previsualisation', 'A planned sequence shot with a virtual camera.'], ['Virtual walkthrough', 'A place the viewer can explore freely.']],
    roles: ['Virtual Production Artist', 'Real-time Environment Artist', 'AR/VR Designer', 'Previs Artist'],
    start: 'Look for behind-the-scenes videos of films shot on LED stages, and notice how the screens also light the actors.' },
  portfolio: {
    file: 'portfolio-projects.html',
    intro: 'In creative media, your portfolio speaks before you do. This area brings your other skills together in planned projects, then teaches you to select, present and talk about your work.',
    topics: [['Reading a brief', 'Understanding what is really being asked, and by when.'], ['Planning a project', 'Schedules, file organisation and sharing work in a team.'], ['Feedback', 'Giving it usefully, and using it without losing heart.'], ['Choosing your work', 'Showing fewer, stronger pieces that suit the job.'], ['Showreel editing', 'Putting your best work first and keeping it short.'], ['Interviews and freelancing', 'Presenting your process, pricing and communicating clearly.']],
    tools: ['Online portfolio websites', 'Premiere Pro', 'Figma'],
    projects: [['Team production', 'One project with a role for every member.'], ['Case study', 'A single project explained from brief to result.'], ['Final showreel', 'A focused reel that shows the work you want to do.']],
    roles: ['Every creative role', 'Freelance Creative', 'Production Assistant', 'Project Coordinator'],
    start: 'Save your work from today, with dates. Early pieces help you show how far you have come.' }
};

const moreFaqs = [
  ['Do I need to buy a laptop or a drawing tablet?', 'Please ask the admissions team before you buy anything. Creative software needs more power than everyday computers offer, and they can tell you what is provided and what specification is worth paying for.'],
  ['Will AI replace creative jobs?', 'AI is changing how creative work is done, and some routine tasks are becoming automated. Ideas, taste, storytelling and responsibility for the final result still need people. Learning to use AI well, alongside strong basics, is a sensible way to prepare.'],
  ['I am not good at drawing. Can I still study creative media?', 'Yes. Drawing helps, and it improves with practice, but areas such as editing, compositing, 3D and motion graphics rely on many other skills too.'],
  ['Which area should I specialise in?', 'You do not have to decide before joining. Trying different areas first usually makes the choice clearer. The learning area pages suggest something small to try in each one.'],
  ['Can I visit before applying?', 'Yes, please call first so that someone is available to meet you. We are on T K Road, Pathanamthitta.']
];

const parentFaqs = [
  ['Is creative media a real career?', 'Yes. Films, streaming services, games, advertising, news, education and online businesses all need people who can design, edit and animate. As in any field, results depend on skill, effort and the job market.'],
  ['Are jobs guaranteed?', 'No honest institution can promise a job to every student. Employers in this field look closely at the portfolio, so our focus is on helping students build good work and present it well.'],
  ['My child spends hours on games and videos. Is that the same thing?', 'Not quite, but it can be a starting point. Making media takes planning, patience and technical skill. Ask your child to make something small, and see whether they enjoy the process as well as the result.'],
  ['Does it suit students from any school background?', 'Creative ability is not limited to one subject group. The eligibility is Plus Two (+2). Please check with the admissions team whether any subject or mark rules apply.'],
  ['Can my child work from Kerala?', 'Many design, editing and animation tasks can be done remotely or as freelance work, and studios also hire in larger cities. The options depend on the role and the person’s experience.']
];
const parentAsk = ['The class timings and the yearly plan', 'The documents required for admission', 'The full fee, the instalments and what is not included', 'Which university or body awards the qualification, and its approvals', 'Who will teach, and their experience', 'The equipment and software students can use', 'How progress is reviewed and shared with parents'];
const parentHelp = [['Look at the work, not only the marks', 'Ask your child to explain why they made something a certain way.'], ['Give them regular time', 'Creative skill grows through steady practice, a little every day.'], ['Be patient with rough drafts', 'Unfinished and failed pieces are a normal part of learning.'], ['Visit with them', 'See the place, meet the people and ask every question you have.']];

module.exports = { detail, moreFaqs, parentFaqs, parentAsk, parentHelp };
