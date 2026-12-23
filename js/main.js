{
const $ = id => document.getElementById(id), root = document.documentElement;
root.classList.add('js');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const smooth = still ? 'auto' : 'smooth';

/* ---------- your inbox ----------
   Paste the web app address from google-sheet-inbox.gs between the quotes to receive notes in a Google Sheet.
   While it is empty, the invite section uses Instagram only. */
const INBOX = '';

/* ---------- content: edit words here ---------- */
const STOPS = [
  ['Pre-session', 'pad', 6, 71.4, 'Three hours before lift-off. Meet your crew, set up your tools and see the whole map.', 'A working setup, a shared starting point and people to ask.'],
  ['Zero Gravity', 'rock', 20, 25, 'Programming and systems groundwork, for when everything still feels weightless. Then databases, networking and a Python project of your own.', 'A steady base, and one Python project you wrote yourself.'],
  ['AstroMind', 'ring', 33.5, 62, 'Classic machine learning with Behind the Scenes sessions, where we work through the intuition and the maths under each algorithm.', 'The why behind the model, not only the library call.'],
  ['CometLinguist', 'comet', 48, 61, 'Natural language processing and neural networks. How machines learn to read, one layer at a time.', 'A feel for language models, built from the ground up.'],
  ['AstralGenAI', 'gas', 63.5, 21, 'Generative AI you take apart as well as use, explored through real use cases.', 'Experiments you can explain to someone else.'],
  ['Starlight Cohort', 'twin', 77.5, 63, 'Design thinking, the development lifecycle and an AI project, delivered as a team.', 'A project, a team and a story to tell in interviews.'],
  ['First internship', 'star', 94, 31, 'You step out ready for a workplace. Then you come back and guide the next crew.', 'Confidence, and someone behind you to help.']
];
const PHOTOS = [
  ['sru-lab', 'Our very first workshop, SR University', 'A full computer lab at SR University', -2, 0],
  ['sru-python', 'Palindromes in Python, chalk included', 'A GradStellar member teaching Python at a blackboard', 1.5, 10],
  ['sru-kmeans', 'K-means, taught the long way', 'A GradStellar member explaining a K-means clustering slide', -1, -4],
  ['guest-lecture', 'Back where it all began, now for a guest lecture on agentic AI', 'A GradStellar member smiling on campus steps', 2, 6],
  ['bits-goa-trio', 'Stay together, slay together. BITS Pilani, Goa', 'Three GradStellar members sitting together on campus', -1.5, 0],
  ['sru-help', 'Nobody debugs alone', 'Two members helping a student at a computer', 1, 12],
  ['kits-podium', 'Taking questions at KITS Warangal', 'Two GradStellar members speaking from a podium', -2, -2],
  ['kits-thanks', 'Guiding students is heartwork', 'A GradStellar member receiving a thank-you gift', 1.5, 8],
  ['sru-mentor', 'The best part of any session', 'A mentor laughing with students at their computers', -1, 0],
  ['sru-scaling', 'Feature scaling, live', 'A GradStellar member teaching feature scaling', 2, 6]
];
/* name, planet photo, photo focus, quote, who said it, story, photos [file, alt], link [text, url] */
const ORBIT = [
  ['T से Therapy', 'tse-launch', '92% 42%', 'Thank you guys. You have brought my entire vision to life.', 'Tejaswini, founder of T से Therapy',
    'Tejaswini brings women in Pune together in circles that turn into lunches, garba nights and real friendships. We sat down with them, often at 3 am, and made that community a home online.',
    [['tse-launch', 'Tejaswini cutting a red ribbon in front of the new website'], ['tse-together', 'Tejaswini with two GradStellar members on launch day']], ['See what we built ↓', '#built']],
  ['SR University', 'sru-lab', '50% 60%', 'An insightful session, an inspiring exchange of ideas.', 'SR University, after our talk on agentic AI',
    'Our first workshop happened in this computer lab. In 2026 we came back for an alumni talk called “Setting Sail into Agentic AI”, with more than 100 students in the room.',
    [['guest-lecture', 'Areefa back on campus for the talk'], ['sru-lab', 'A full computer lab at SR University']], null],
  ['KITS Warangal', 'kits-podium', '20% 40%', 'Guiding students is heartwork.', 'What we wrote afterwards',
    'We were invited to meet the students, and the questions kept coming. The way they welcomed us is the reason student meet-ups are still our favourite hours.',
    [['kits-podium', 'Two GradStellar members speaking from a podium'], ['kits-thanks', 'A GradStellar member receiving a thank-you gift']], null],
  ['BITS Goa', 'bits-goa-trio', '50% 30%', 'The bigger the dream, the more important the team.', 'What we wrote that day',
    'We were invited to present a community project that uses artificial intelligence for rural healthcare. Technology feels different when you know who it is for.',
    [['bits-goa-trio', 'Three GradStellar members on campus'], ['bits-goa-team', 'Seven GradStellar members in formal wear']], null],
  ['You?', null, '', 'This place is saved for you.', 'Everyone at GradStellar',
    'A college, a school, a circle, a club. If you are bringing people together and could use a few more hands, come and tell us.', [], ['Invite us in ↓', '#invite']]
];
const WHO = ['a college', 'a school', 'a student club', 'a support circle', 'a non-profit', 'friends with an idea'];
const WHAT = ['a hands-on workshop', 'a home online', 'an online booking system', 'a Grad Talk', 'mentors for our students', 'help with a hackathon', 'something we have not named yet'];
/* the booking system: title, words, screen photo (null = the playable demo), alt */
const BUILT = [
  ['Find the right person', 'Search by name, concern or language, then narrow it down by day and time.', 'site-find', 'The sessions page, with search and filters'],
  ['Choose a time', 'Open times only, in three short steps. Try it: this one is a playable demo.', null],
  ['Start from how you feel', 'Not sure what you need? Pick the sentence that sounds like you.', 'site-feel', 'The services page, with four sentences to choose from'],
  ['Learn over a few weeks', 'Small live courses on fixed dates, all joined from one account.', 'site-learn', 'The courses page']
];
const MORE = [
  ['One-to-one and groups', 'Private sessions online, and circles online or in person.'],
  ['Calendars that agree', 'Each session appears on the therapist’s own calendar.'],
  ['A safe space, clearly marked', 'Women-only sessions say so at every step.'],
  ['A control room', 'Tejaswini can manage bookings, settings and messages in one place.'],
  ['Verified profiles', 'Every therapist is checked before the profile goes live.'],
  ['A home after the circle', 'Meet-ups, memories and an invite into the community.'],
  ['Kind words', 'A place for the people who came to share how it felt.'],
  ['Easy on the eyes', 'Light and dark modes, comfortable on a phone.']
];
const SHELF = [
  ['Why does my model memorise?', 'You saved “Overfitting, drawn with a pencil” months ago. The word “memorise” is not in it, but the idea is. Shall I add an open notebook on regularisation?'],
  ['That thread on finding a first role', 'Found it: “What my first month as an intern taught me”. I also have two notes on team habits that sit close by.'],
  ['Something gentle on neural networks', 'Start with “A neuron is just a vote”. It is the shortest thing on this shelf, and three of your other saves build on it.']
];
const CURIOUS = [['Starting from zero', 1], ['How machine learning works', 2], ['Language and neural networks', 3], ['Generative AI', 4], ['Building with a team', 5], ['Helping others learn', 6]];

/* ---------- nav, comet that tracks reading progress ---------- */
const nav = $('nav'), burger = $('burger');
const menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
burger.onclick = () => menu(!nav.classList.contains('open'));
$('menu').onclick = e => e.target.closest('a') && menu(false);
addEventListener('keydown', e => e.key === 'Escape' && menu(false));

/* ---------- creed lights up word by word ---------- */
const creed = $('creed');
creed.innerHTML = creed.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
const words = [...creed.children];
function onScroll() {
  nav.classList.toggle('on', scrollY > 60);
  const p = scrollY / Math.max(1, root.scrollHeight - innerHeight);
  $('comet').style.transform = `translateX(${p * innerWidth}px)`;
  const b = creed.getBoundingClientRect(), q = (innerHeight * .85 - b.top) / (b.height + innerHeight * .25);
  words.forEach((w, i) => w.classList.toggle('lit', still || i / words.length < q));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

if (!still) {
  const count = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; count.unobserve(e.target);
    const n = +e.target.dataset.n, t0 = performance.now();
    (function tick(t) { const k = Math.min(1, (t - t0) / 1300); e.target.textContent = Math.round(n * (1 - (1 - k) ** 4)); if (k < 1) requestAnimationFrame(tick); })(t0);
  }), { threshold: .6 });
  document.querySelectorAll('[data-n]').forEach(n => count.observe(n));
}

/* ---------- the path ---------- */
const ART = {
  pad: '<path d="M14 66h50l-7-12H21z" fill="#c9c6bd"/><path d="M39 8c10 9 12 24 8 40H31c-4-16-2-31 8-40z" fill="#f3efe6"/><circle cx="39" cy="27" r="5" fill="#0d3338"/><path d="M31 38l-9 12h11zM47 38l9 12H45z" fill="#d9694a"/>',
  rock: '<path d="M18 20 42 8l22 14 6 24-18 22-28-2L8 44z" fill="#a89f8c"/><path d="M42 8l22 14 6 24-18 22-10-1c14-16 14-40 0-59z" fill="#6f6859"/><circle cx="28" cy="34" r="6" fill="#857c6a"/><circle cx="38" cy="53" r="4" fill="#857c6a"/>',
  ring: '<circle cx="39" cy="39" r="23" fill="#e3bd7b"/><path d="M39 16a23 23 0 0 1 0 46c12-12 12-34 0-46z" fill="#b5854a"/><path d="M17 33h43M17 43h45" stroke="#c99d5c" stroke-width="4"/><path d="M18 46C-2 56 0 62 20 56c22-6 54-24 56-32 1-5-8-4-17-1" fill="none" stroke="#f3efe6" stroke-width="4"/>',
  comet: '<path d="M2 14 52 34 40 58z" fill="#8fc9c6" opacity=".5"/><path d="M12 12 54 38 44 54z" fill="#cfeeea" opacity=".7"/><circle cx="52" cy="50" r="17" fill="#f3efe6"/><path d="M52 33a17 17 0 0 1 0 34c8-9 8-25 0-34z" fill="#a9cfcb"/>',
  gas: '<circle cx="39" cy="39" r="29" fill="#d9694a"/><path d="M12 29c18 8 34-7 54 0l2 9c-20-6-36 8-58 1zM14 52c16 6 32-6 50 1l-7 8c-13-5-25 3-36-1z" fill="#f0a27a"/><path d="M39 10a29 29 0 0 1 0 58c17-15 17-43 0-58z" fill="#7a2f22" opacity=".45"/>',
  twin: '<circle cx="28" cy="46" r="21" fill="#7fb6a4"/><path d="M28 25a21 21 0 0 1 0 42c11-11 11-31 0-42z" fill="#3f7768"/><circle cx="57" cy="22" r="13" fill="#f3efe6"/><path d="M57 9a13 13 0 0 1 0 26c7-7 7-19 0-26z" fill="#b9b5ab"/>',
  star: '<path d="M39 4l10 23 25 3-19 17 6 25-22-13-22 13 6-25L4 30l25-3z" fill="#ecb220"/><path d="M39 4l10 23 25 3-19 17 6 25-22-13z" fill="#c98a10"/>'
};
const orbit = $('orbit'), flown = $('flown'), ship = $('ship'), sky = $('sky'), len = orbit.getTotalLength();
flown.style.strokeDasharray = 1; flown.setAttribute('pathLength', 1);
/* place each world on the curve at its x */
const at = STOPS.map(s => { let lo = 0, hi = len; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; orbit.getPointAtLength(m).x < s[2] * 12 ? lo = m : hi = m; } return lo; });
STOPS.forEach((s, i) => {
  const p = orbit.getPointAtLength(at[i]), b = document.createElement('button');
  b.className = 'world'; b.style.left = p.x / 12 + '%'; b.style.top = p.y / 4.2 + '%';
  b.innerHTML = `<svg viewBox="0 0 78 78" aria-hidden="true">${ART[s[1]]}</svg><span>${s[0]}</span>`;
  b.onclick = () => fly(i); sky.append(b);
});
const worlds = [...sky.querySelectorAll('.world')];
let here = 0, pos = at[0], flight = 0, token = 0;
function place() {
  const p = orbit.getPointAtLength(pos), q = orbit.getPointAtLength(Math.min(len, pos + 4)), w = sky.clientWidth / 1200, h = sky.clientHeight / 420;
  const tilt = Math.max(-24, Math.min(24, Math.atan2((q.y - p.y) * h, (q.x - p.x) * w) * 28));
  ship.style.transform = `translate(${p.x * w}px,${p.y * h - 24}px) rotate(${flight ? tilt : 0}deg)`;
  flown.style.strokeDashoffset = 1 - pos / len;
}
function fly(i, move = true) {
  here = i; const s = STOPS[i];
  worlds.forEach((w, j) => w.setAttribute('aria-pressed', j === i));
  $('sName').textContent = s[0]; $('sWhat').textContent = s[4]; $('sGain').textContent = s[5];
  $('prev').disabled = !i; $('prev').style.opacity = i ? 1 : .35;
  $('next').textContent = i < STOPS.length - 1 ? 'Next stop →' : 'Fly again ↺';
  if (move) $('skyScroll').scrollTo({ left: STOPS[i][2] / 100 * sky.clientWidth - $('skyScroll').clientWidth / 2, behavior: smooth });
  const from = pos, to = at[i], t0 = performance.now(), dur = still ? 1 : 700 + Math.abs(to - from) * .9, my = ++token; flight = 1;
  (function step(t) {
    if (my !== token) return;
    const k = Math.min(1, Math.max(0, (t - t0) / dur)), e = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
    pos = from + (to - from) * e; if (k === 1) flight = 0; place();
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}
$('next').onclick = () => fly((here + 1) % STOPS.length); $('prev').onclick = () => here && fly(here - 1);
fly(0, false); addEventListener('resize', place);

/* ---------- star lab: k-means ---------- */
const HUE = ['#ecb220', '#6fd0c4', '#ee7f5e', '#f3efe6', '#b7a0ee'];
const km = $('km'), kx = km.getContext('2d');
let pts = [], cen = [], phase = 0, round = 0, running = 0, kw = 0, kh = 0, raf = 0;
const say = t => $('say').textContent = t;
const near = p => { let b = 0, d = 9; cen.forEach((c, i) => { const e = Math.hypot(c.x - p.x, c.y - p.y); if (e < d) d = e, b = i; }); return b; };
function seedGuides() {
  const k = +$('kNum').value; cen = []; phase = round = 0;
  for (let i = 0; i < k; i++) { const x = .14 + Math.random() * .72, y = .14 + Math.random() * .66; cen.push({ x, y, vx: x, vy: y }); }
  pts.forEach(p => p.g = -1);
}
function newSky() {
  stopRun(); pts = []; const n = 3 + Math.random() * 2 | 0;
  for (let i = 0; i < n; i++) { const a = i / n * 6.28 + Math.random(), cx = .5 + Math.cos(a) * .3, cy = .46 + Math.sin(a) * .27;
    for (let j = 0; j < 20; j++) { const r = Math.random() * .13, b = Math.random() * 6.28; pts.push({ x: Math.min(.97, Math.max(.03, cx + Math.cos(b) * r)), y: Math.min(.9, Math.max(.04, cy + Math.sin(b) * r)), g: -1, s: 1 + Math.random() * 1.8 }); } }
  seedGuides(); say('Tap the sky to add stars, then take a step.'); paint();
}
function kStep() {
  if (phase === 0) {
    let moved = 0; pts.forEach(p => { const g = near(p); if (g !== p.g) moved++; p.g = g; });
    if (!moved) { say(`Settled after ${round} ${round === 1 ? 'round' : 'rounds'}. No star wants to switch guides, so the constellations are done. Try a new sky, or change the number of guides.`); stopRun(); paint(); return false; }
    phase = 1; say(`Each star joins its nearest guide. ${moved} ${moved === 1 ? 'star' : 'stars'} changed sides. Nearest means the smallest straight-line distance.`);
  } else {
    cen.forEach((c, i) => { const m = pts.filter(p => p.g === i); if (m.length) { c.x = m.reduce((a, p) => a + p.x, 0) / m.length; c.y = m.reduce((a, p) => a + p.y, 0) / m.length; } });
    phase = 0; round++; say('Each guide moves to the average position of its stars. That average is the “mean” in k-means.');
  }
  paint(); return true;
}
function paint() { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
function frame() {
  let busy = false; kx.clearRect(0, 0, kw, kh);
  for (const c of cen) { const s = still ? 1 : .13; c.vx += (c.x - c.vx) * s; c.vy += (c.y - c.vy) * s; if (Math.abs(c.x - c.vx) + Math.abs(c.y - c.vy) > .001) busy = true; }
  kx.lineWidth = 1; let sum = 0;
  for (const p of pts) if (p.g >= 0) { const c = cen[p.g]; sum += (c.vx - p.x) ** 2 + (c.vy - p.y) ** 2; kx.globalAlpha = .4; kx.strokeStyle = HUE[p.g]; kx.beginPath(); kx.moveTo(p.x * kw, p.y * kh); kx.lineTo(c.vx * kw, c.vy * kh); kx.stroke(); }
  kx.globalAlpha = 1;
  for (const p of pts) { kx.fillStyle = p.g < 0 ? '#d9d4c8' : HUE[p.g]; kx.beginPath(); kx.arc(p.x * kw, p.y * kh, p.s + 1, 0, 7); kx.fill(); }
  cen.forEach((c, i) => { kx.save(); kx.translate(c.vx * kw, c.vy * kh); kx.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? 6 : 15, a = j * Math.PI / 5 - Math.PI / 2; kx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } kx.closePath(); kx.fillStyle = HUE[i]; kx.strokeStyle = '#08080a'; kx.lineWidth = 5; kx.stroke(); kx.fill(); kx.restore(); });
  $('kStat').textContent = `${pts.length} stars, round ${round}` + (sum ? `, total squared distance ${sum.toFixed(2)}` : '');
  if (busy) raf = requestAnimationFrame(frame);
}
function stopRun() { clearInterval(running); running = 0; $('kRun').textContent = 'Run it all'; }
$('kStep').onclick = () => { stopRun(); kStep(); };
$('kRun').onclick = () => { if (running) return stopRun(); $('kRun').textContent = 'Pause'; running = setInterval(kStep, 900); kStep(); };
$('kNew').onclick = newSky;
$('kNum').oninput = e => { $('kOut').value = e.target.value; stopRun(); seedGuides(); say(`${e.target.value} guides, dropped at random. That number is the “k”, and you are the one who picks it.`); paint(); };
km.onclick = e => { const b = km.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
  for (let i = 0; i < 5; i++) pts.push({ x: x + (Math.random() - .5) * .06, y: y + (Math.random() - .5) * .06, g: -1, s: 1 + Math.random() * 1.8 });
  phase = 0; paint(); };
const fit = (c, x) => { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); return [w, h]; };
const kmSize = new ResizeObserver(() => { [kw, kh] = fit(km, kx); paint(); }); kmSize.observe(km);
newSky();

/* ---------- photo reel: native scroll, plus mouse drag ---------- */
const reel = $('reel');
reel.innerHTML = PHOTOS.map(([f, c, a, r, y]) => `<figure style="--r:${r}deg;--y:${y}px"><img src="assets/photos/${f}.webp" alt="${a}" draggable="false"><figcaption>${c}</figcaption></figure>`).join('');
const slide = d => reel.scrollBy({ left: d * Math.min(700, innerWidth * .8), behavior: smooth });
$('rPrev').onclick = () => slide(-1); $('rNext').onclick = () => slide(1);
reel.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); slide(d); } };
let grab = null;
reel.onpointerdown = e => { if (e.pointerType === 'mouse') { grab = [e.clientX, reel.scrollLeft]; reel.classList.add('drag'); } };
addEventListener('pointermove', e => { if (grab) reel.scrollLeft = grab[1] - (e.clientX - grab[0]); });
addEventListener('pointerup', () => { grab = null; reel.classList.remove('drag'); });

/* ---------- community orbit: the chosen world swings round to the front ---------- */
const orb = $('orb'), N = ORBIT.length;
ORBIT.forEach((o, i) => {
  const b = document.createElement('button'); b.className = 'moon' + (o[1] ? '' : ' empty');
  b.innerHTML = `<i>${o[1] ? `<img src="assets/photos/${o[1]}.webp" alt="" style="object-position:${o[2]}">` : '+'}</i><span>${o[0]}</span>`;
  b.onclick = () => { visit(i); show(); }; orb.append(b);
});
const moons = [...orb.querySelectorAll('.moon')]; let turn = 0, aim = 0, orbRaf = 0, at0 = 0;
function spin() {
  orbRaf = 0; turn += (aim - turn) * (still ? 1 : .085);
  moons.forEach((m, i) => {
    const a = (i / N - turn) * Math.PI * 2, front = (Math.cos(a) + 1) / 2;
    m.style.transform = `translate(${orb.clientWidth * (.5 + Math.sin(a) * .41)}px,${orb.clientHeight * (.46 + Math.cos(a) * .3)}px) scale(${.68 + front * .5})`;
    m.style.zIndex = Math.round(front * 20);
  });
  if (Math.abs(aim - turn) > .0005) orbRaf = requestAnimationFrame(spin);
}
function visit(i) {
  const d = ((i - at0) % N + N) % N; aim += (d > N / 2 ? d - N : d) / N; at0 = i;
  const [name, , , quote, by, story, pics, link] = ORBIT[i];
  moons.forEach((m, j) => m.setAttribute('aria-pressed', j === i));
  $('lFrom').textContent = i === N - 1 ? 'We would love to listen to you' : by.startsWith('What we') ? `Our day with ${name}` : `Listen from ${name}`;
  $('lQuote').textContent = quote; $('lBy').textContent = by; $('lStory').textContent = story;
  const l = $('lLink'); l.hidden = !link; l.style.display = link ? '' : 'none';
  if (link) { l.textContent = link[0]; l.href = link[1]; if (link[1][0] === '#') l.removeAttribute('target'); else { l.target = '_blank'; l.rel = 'noopener'; } }
  /* landscape pairs stack, everything else sits side by side; photos are never cropped */
  $('pics').className = 'pics ' + (pics[0] && pics[0][0].startsWith('bits') ? 'wide' : 'tall');
  $('pics').innerHTML = pics.map(p => `<button type="button" aria-label="Enlarge: ${p[1]}"><img src="assets/photos/${p[0]}.webp" alt="${p[1]}"></button>`).join('');
  [...$('pics').children].forEach((b, j) => b.onclick = () => { $('bigImg').src = `assets/photos/${pics[j][0]}.webp`; $('bigImg').alt = pics[j][1]; $('big').showModal(); });
  $('pics').style.display = pics.length ? '' : 'none'; $('listen').style.gridTemplateColumns = pics.length ? '' : 'minmax(0,1fr)';
  for (const e of $('listen').children) { e.classList.remove('swap'); void e.offsetWidth; e.classList.add('swap'); }
  if (!orbRaf) orbRaf = requestAnimationFrame(spin);
}
/* bring the story on screen after a planet is picked */
function show() { const b = $('listen').getBoundingClientRect(); if (b.bottom > innerHeight) scrollBy({ top: Math.min(b.top - 90, b.bottom - innerHeight + 24), behavior: smooth }); }
$('bigX').onclick = () => $('big').close(); $('big').onclick = e => e.target === $('big') && $('big').close();
$('oNext').onclick = () => visit((at0 + 1) % N); $('oPrev').onclick = () => visit((at0 + N - 1) % N);
const orbSize = new ResizeObserver(() => { if (!orbRaf) orbRaf = requestAnimationFrame(spin); }); orbSize.observe(orb);
visit(0);

/* ---------- built together: laptop tour with a small playable demo ---------- */
$('more').innerHTML = MORE.map(f => `<li><b>${f[0]}</b>${f[1]}</li>`).join('');
$('feats').innerHTML = BUILT.map(f => `<button type="button"><b>${f[0]}</b><span>${f[1]}</span></button>`).join('');
const OPEN = { 3: ['4:30 PM', '5:45 PM', '7:00 PM'], 4: ['10:00 AM', '4:30 PM'], 6: ['11:15 AM', '3:00 PM', '6:15 PM'] }, WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
let day = 3, slot = '', done = false;
function demo(focus) {
  const now = new Date(), mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getDay() + 6) % 7 + 7);
  const date = i => new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i).getDate();
  const bar = n => `<div class="bar">${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`;
  $('screen').innerHTML = '<div class="demo">' + (done
    ? `${bar(3)}<h3>That is how it feels</h3><p>${WEEK[day]} ${date(day)}, ${slot}. On the real site, the details arrive by email and the session goes straight to the therapist’s calendar.</p><p>This was only a demo, so nothing was booked.</p><button type="button" class="go" data-again>Try again</button>`
    : `${bar(slot ? 2 : 1)}<h3>Choose a time</h3><div class="days">${WEEK.map((w, i) => `<button type="button" data-day="${i}" aria-pressed="${i === day}" ${OPEN[i] ? '' : 'disabled'}><small>${w}</small>${date(i)}</button>`).join('')}</div><p>Dimmed days have nothing open.</p><div class="slots">${OPEN[day].map(t => `<button type="button" data-slot="${t}" aria-pressed="${t === slot}">${t}</button>`).join('')}</div>${slot ? '<button type="button" class="go" data-done>Continue</button>' : '<p>Pick a time that suits you.</p>'}`) + '</div>';
  if (focus) $('screen').querySelector(focus)?.focus({ preventScroll: true });
}
$('screen').onclick = e => {
  const d = e.target.closest('button')?.dataset; if (!d) return;
  if (d.day) { day = +d.day; slot = ''; demo(`[data-day="${day}"]`); } else if (d.slot) { slot = d.slot; demo('[data-done]'); }
  else if ('done' in d) { done = true; demo('[data-again]'); } else { done = false; slot = ''; demo('[aria-pressed=true]'); }
};
function tour(i) {
  [...$('feats').children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  const f = BUILT[i]; $('screen').classList.toggle('play', !f[2]);
  if (f[2]) $('screen').innerHTML = `<img src="assets/photos/${f[2]}.webp" alt="${f[3]}">`; else { done = false; slot = ''; demo(); }
}
[...$('feats').children].forEach((b, i) => b.onclick = () => tour(i)); tour(0);

/* ---------- invite: builds a note, and names the empty world ---------- */
let who = 0, what = 0;
const chips = (id, list, set) => { $(id).innerHTML = list.map(t => `<button type="button">${t[0].toUpperCase() + t.slice(1)}</button>`).join('');
  [...$(id).children].forEach((b, i, all) => { b.setAttribute('aria-pressed', !i); b.onclick = () => { all.forEach(o => o.setAttribute('aria-pressed', o === b)); set(i); note(); }; }); };
const val = id => $(id).value.trim();
function note() {
  const n = val('cName'), w = WHO[who], me = val('cYou'), via = [val('cMail'), val('cTel')].filter(Boolean).join(' or ');
  $('cNote').textContent = `Hi GradStellar! ${n ? `We are ${n}, ${w}.` : `We are ${w}.`} We would love ${WHAT[what]}. Can we make it happen together?`
    + (me ? ` From ${me}.` : '') + (via ? ` You can reach me at ${via}.` : '');
  moons[N - 1].querySelector('span').textContent = n || 'You?';
}
chips('cWho', WHO, i => who = i); chips('cWhat', WHAT, i => what = i);
$('wish').oninput = note; note();
const tell = t => $('cStat').textContent = t;
if (INBOX) { $('cYou').required = $('cMail').required = true; tell('We usually write back by email.'); }
else { $('cSend').style.display = 'none'; $('cInsta').className = 'btn dark'; tell('This copies your note and opens our Instagram chat. Paste it there and press send.'); }
$('cInsta').onclick = () => { navigator.clipboard?.writeText($('cNote').textContent).then(() => tell('Copied. Paste it in the Instagram chat and press send.'), () => { getSelection().selectAllChildren($('cNote')); tell('Please copy the note above, then paste it in the chat.'); }); };
$('wish').onsubmit = async e => {
  e.preventDefault(); if (!INBOX || $('cSend').disabled) return;
  $('cSend').disabled = true; tell('Sending your note...');
  try {
    /* plain text keeps this a simple request, which Google Apps Script accepts */
    const r = await fetch(INBOX, { method: 'POST', body: JSON.stringify({ community: val('cName'), who: WHO[who], wish: WHAT[what], name: val('cYou'), email: val('cMail'), whatsapp: val('cTel'), website: val('cSite') }) });
    if (!(await r.json()).ok) throw 0;
    $('wish').reset(); note(); tell('Your note reached us. Thank you, we will write back soon.');
  } catch { tell('That did not go through. Your words are still here: try again, or use Instagram.'); }
  $('cSend').disabled = false;
};

/* ---------- C.O.O.P. ---------- */
const bot = $('bot'), poses = ['a', 'b', 'c', '']; let pose = -1;
const move = () => { pose = (pose + 1) % 4; bot.className = 'bot ' + poses[pose]; };
bot.onclick = move;
$('ask').innerHTML = SHELF.map(s => `<button aria-pressed="false">${s[0]}</button>`).join('');
[...$('ask').children].forEach((b, i) => b.onclick = () => { [...$('ask').children].forEach(o => o.setAttribute('aria-pressed', o === b)); $('reply').textContent = SHELF[i][1]; move(); });

/* ---------- your star ---------- */
const yc = $('yours'), yx = yc.getContext('2d'); let yw = 0, yh = 0, mine = null, seen = false, loop = 0, born = 0;
const dots = Array.from({ length: 150 }, () => [Math.random(), Math.random() * .7, .4 + Math.random() * 1.3, Math.random() * 6]);
/* the big dipper, with room for one more */
const DIP = [[.08, .24], [.14, .16], [.2, .18], [.26, .2], [.28, .3], [.38, .29], [.385, .17]].map(([x, y]) => [x * 1.15 + .02, 100 + (y - .16) * 850]);
function drawSky(t = 0) {
  loop = 0; yx.clearRect(0, 0, yw, yh);
  for (const [x, y, r, p] of dots) { yx.globalAlpha = still ? .7 : .45 + .4 * Math.sin(t / 900 + p); yx.fillStyle = '#f3efe6'; yx.beginPath(); yx.arc(x * yw, y * yh, r, 0, 7); yx.fill(); }
  yx.globalAlpha = 1; yx.strokeStyle = '#f3efe64d'; yx.lineWidth = 1; yx.beginPath(); DIP.forEach(([x, y]) => yx.lineTo(x * yw, y));
  const s = [.84, 125]; if (mine) yx.lineTo(s[0] * yw, s[1]); yx.stroke();
  DIP.forEach(([x, y]) => { yx.fillStyle = '#f3efe6'; yx.beginPath(); yx.arc(x * yw, y, 3, 0, 7); yx.fill(); });
  if (mine) {
    const k = still ? 1 : Math.min(1, (t - born) / 900), R = 17 * (k < 1 ? k * (2.4 - 1.4 * k) : 1 + .06 * Math.sin(t / 500));
    yx.save(); yx.translate(s[0] * yw, s[1]); yx.fillStyle = '#ecb220'; yx.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? R * .42 : R, a = j * Math.PI / 5 - Math.PI / 2; yx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } yx.fill();
    yx.font = '600 16px "Instrument Sans",sans-serif'; yx.textAlign = 'center'; yx.fillStyle = '#f3efe6'; yx.fillText(mine.name, 0, 42); yx.restore();
  }
  if (seen && !still) loop = requestAnimationFrame(drawSky);
}
const kick = () => { if (!loop) loop = requestAnimationFrame(drawSky); };
const ySize = new ResizeObserver(() => { [yw, yh] = fit(yc, yx); kick(); }); ySize.observe(yc);
const ySeen = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); }); ySeen.observe(yc);
$('why').innerHTML = CURIOUS.map((c, i) => `<option value="${i}">${c[0]}</option>`).join('');
function light(save) {
  const c = CURIOUS[mine.i] || CURIOUS[0], end = c[1] === 6;
  $('litText').textContent = end ? `Welcome, ${mine.name}. We are always looking for people who turn back to help. Come and guide a crew with us.` : `Welcome, ${mine.name}. Your first stop is ${STOPS[c[1]][0]}. See you up there.`;
  $('lit').hidden = false; born = performance.now(); fly(c[1], false); kick();
  if (save) try { localStorage.setItem('gradstellar-star', JSON.stringify(mine)); } catch {}
}
$('form').onsubmit = e => { e.preventDefault(); const name = $('who').value.trim(); if (!name) return $('who').focus(); mine = { name, i: +$('why').value }; light(true); };
$('copy').onclick = async () => {
  const c = CURIOUS[mine.i] || CURIOUS[0], text = `Hi GradStellar! I am ${mine.name}, and I am curious about: ${c[0].toLowerCase()}. I would love to join the community.`;
  try { await navigator.clipboard.writeText(text); $('copy').textContent = 'Copied'; } catch { $('litText').textContent = text; }
  setTimeout(() => $('copy').textContent = 'Copy my hello', 2200);
};
try { const s = JSON.parse(localStorage.getItem('gradstellar-star')); if (s && typeof s.name === 'string') { mine = { name: s.name.slice(0, 24), i: s.i | 0 }; $('who').value = mine.name; $('why').value = mine.i; light(false); } } catch {}

/* ---------- the crew on the hill ---------- */
const kid = (x, y, h, cap) => `<g transform="translate(${x} ${y}) scale(${h})"><path d="M-11 0c-2-26-1-42 11-42s13 16 11 42z"/><circle cy="-52" r="9"/>${cap ? '<path d="M0-70l17 8L0-54l-17-8z"/><path d="M-13-61v11" stroke="#ecb220" stroke-width="2.5"/>' : ''}</g>`;
$('hill').innerHTML = `<g fill="#050506"><path d="M0 200C240 150 420 128 720 148s500 62 720 14v98H0z"/>${kid(500, 146, 1, 1)}${kid(536, 146, .86, 0)}${kid(574, 146, 1.06, 1)}${kid(640, 148, .72, 0)}${kid(668, 148, 1, 1)}<path d="M584 104l28-34 5 4-24 38z"/><path d="M930 172V96M906 172l24-60 24 60" stroke="#050506" stroke-width="5" fill="none"/><path d="M898 112l66-34 7 13-66 34z"/>${kid(884, 170, 1, 0)}</g>`;
}
