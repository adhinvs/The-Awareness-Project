/* The engine behind each experience: first page, sound, captions, restart, motion switch, reveal, narrator tour and quiz.
   A page calls experience({...}) and only describes its own scene. See job-work-employment-scams/dream-offer.html for an example.

   voices   folder of recordings          clips   names of the recordings, without .mp3
   phone    true for a phone-shaped scene
   hello    {title, text: [..]}
   play     async x => the ending's name. Every x.wait and x.choose from a scene that was left never continues.
   A spot is [x, y, title, text, its recording if it is not spot1, spot2 and so on].
   reveal   (how, log) => {head, lead, open, picture, from, zoom, spots, close, beats, stop, middle, quiz, act}
            how is 'skip' when the reader skipped to the reveal. log holds what the reader did, for the beats.
            spots: one to four, or up to six with your own words in count. stop: the number of the beat where the reader ended it.
            gentle: true when no choice was a danger, so the beats have blue dots and not red ones.
            beats can be left out. A beat whose second text is empty shows only what the reader did.
            act: {title, text, call}. It shows a "Call 1930" button for scams in India. Anywhere else, set call: false.

   Watch, Try, Look back. Give the page a watch function and it gets the newer first page:
     hello    {title: 'One short question?', art: a moving picture from the scene}
     watch    async x => {...}  plays the scene by itself and stops at the tense moment, before the answer.
              Build the scene, call x.controls() once for Pause and Skip, then await x.tell('Words of the recording.', 'clip') for each step.
     ask      the last words of Watch, such as 'What would you do?'

   Showing a person. Every communication needs a face. Describe it once, with its own hair, colours and background:
     const ANKIT = {hair: 'side', glasses: true, shirt: '#334a8c', tie: '#d9482b', bg: '#a7ecd2', dots: '#7fdcba'};
   A chat        x.scene(x.CHAT('Ankit', 'Recruiter', '', ANKIT)); then await x.them('A message'); x.me('A reply');
   A phone call  x.scene('<div class="callbox">' + x.CALLER('Ankit', 'Recruiter', '', ANKIT) + '</div><div class="foot"><div class="choices" id="choices"></div></div>', 'call');
                 then await x.speak('The words of the recording.', 'clip'); the mouth follows the voice.
   Anywhere else FACE(ANKIT, 'kind', 'face') gives the head on its own. The one that speaks with x.speak needs the id 'wave'.
   Expression    x.mood('kind'), or sure, unsure, push, sly, sad. x.chatter(ms) moves the mouth when there is no recording. */
(function () {
  /* The font is added from here so that a slow font server never holds up the page. */
  var font = document.createElement("link");
  font.rel = "stylesheet"; font.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap";
  document.head.append(font);
  var root = document.documentElement, up;
  root.setAttribute('data-own-theme', '');
  try { up = window.parent !== window && window.parent.document.documentElement; } catch (e) { /* embedded elsewhere */ }
  function apply() { root.setAttribute('data-theme', (up ? up.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'); }
  apply();
  if (up) new MutationObserver(apply).observe(up, {attributes: true, attributeFilter: ['data-theme']});
})();

const ICON = {
  web: '<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.9 6h-3a14 14 0 00-1.3-3.6A8 8 0 0118.9 8zM12 4.1Q13.3 6 13.9 8h-3.8Q10.7 6 12 4.1zM4.3 14a8 8 0 010-4h3.4a16 16 0 000 4zm.8 2h3q.5 2 1.3 3.6A8 8 0 015.1 16zm3-8h-3a8 8 0 014.3-3.6Q8.6 6 8.1 8zM12 19.9Q10.7 18 10.1 16h3.8q-.6 2-1.9 3.9zM14.3 14H9.7a14 14 0 010-4h4.6a14 14 0 010 4zm.3 5.6q.8-1.6 1.3-3.6h3a8 8 0 01-4.3 3.6zM16.3 14a16 16 0 000-4h3.4a8 8 0 010 4z"/>',
  mail: '<path d="M2 5h20v2l-10 6L2 7zM2 9.5l10 6 10-6V19H2z"/>',
  chat: '<path d="M3 4h18q1 0 1 1v11q0 1-1 1h-9l-6 5v-5H3q-1 0-1-1V5q0-1 1-1z"/>',
  call: '<path d="M6 2h4l2 6-3 2q2 4 5 5l2-3 6 2v4q0 3-3 3Q9 20 5 13 2 8 3 5q1-3 3-3z"/>',
  money: '<path d="M2 5h20v14H2zm10 3.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z" fill-rule="evenodd"/>',
  shield: '<path d="M12 2l8 3v6q0 8-8 11-8-3-8-11V5z"/>',
  paper: '<path d="M5 2h10l4 4v16H5zm3 8v2h8v-2zm0 4v2h8v-2z" fill-rule="evenodd"/>',
};

function experience(cfg) {
  const root = document.documentElement;
  document.body.innerHTML = `<div class="frame">
    <div class="bar"><strong>Practice. Nothing is real.</strong><div class="tools">
      <button id="restart" hidden>Restart</button>
      <button id="sound" aria-pressed="false">Sound: off</button>
      <button id="calm" aria-pressed="false">Motion: on</button>
      <button id="skip">Skip<span class="wide">&nbsp;to reveal</span></button></div></div>
    <main><section id="live" class="live ${cfg.phone ? 'phone' : ''}" aria-label="The practice scene">
      <div class="stage" id="stage"><div class="screen" id="screen"></div></div><div class="trick" id="trick"></div></section>
    <section class="after" id="after" hidden aria-label="What was really going on"></section></main></div>
    <p class="sr" id="say" aria-live="polite"></p>`;

  const $ = id => document.getElementById(id);
  const screen = $('screen');
  let run = 0, log = {}, started = 0, soundOn = false, audio, master, watching = false, paused = false;
  const calm = () => root.classList.contains('calm');
  const never = () => new Promise(() => {});

  /* Timing. A finished or skipped scene never fires late. */
  const wait = ms => { const id = run; if (watching) return hold(ms, id); return new Promise(ok => setTimeout(() => id === run && ok(), calm() ? Math.min(ms, 350) : ms)); };
  /* The same for Watch. It stops while the visitor has paused it or is looking at another tab, and Motion: off does not hurry it. */
  const hold = (ms, id) => new Promise(ok => {
    let left = ms, last = performance.now();
    const t = setInterval(() => {
      const now = performance.now();
      if (!paused && !document.hidden) left -= now - last;
      last = now;
      if (id !== run) clearInterval(t); else if (left <= 0) { clearInterval(t); ok(); }
    }, 40);
  });
  function pause(on) {
    paused = on; root.classList.toggle('paused', on);
    if (audio && soundOn && !document.hidden) on ? audio.suspend() : audio.resume();
    if ($('pause')) $('pause').textContent = on ? 'Carry on' : 'Pause';
  }
  const timers = new Set();
  const every = (ms, fn) => { const t = setInterval(fn, ms); timers.add(t); return () => clearInterval(t); };

  /* ---------- Sound: off until asked for ---------- */
  function tone(freq, at, len, vol) {
    if (!soundOn || !audio || document.hidden) return;
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
    o.frequency.value = freq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.linearRampToValueAtTime(0, t + len);
    o.connect(g).connect(master); o.start(t); o.stop(t + len + .05);
  }
  const ring = () => [0, .5].forEach(d => { tone(440, d, .38, .06); tone(480, d, .38, .06); });
  const blip = () => { tone(880, 0, .09, .05); tone(1180, .1, .12, .05); };
  const pop = () => tone(720, 0, .07, .035);
  const low = () => { tone(300, 0, .25, .06); tone(220, .2, .4, .06); };

  /* Recorded voices. Original characters made in VoiceStudio, not copies of real people. */
  const clips = {};
  let playing;
  function loadVoices() {
    (cfg.clips || []).forEach(n => {
      clips[n] = clips[n] || fetch(cfg.voices + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => new Promise((ok, no) => audio.decodeAudioData(b, ok, no))).catch(() => { delete clips[n]; return null; });
    });
  }
  /* A slow connection never holds things up: after 1.5 seconds the line runs as captions only. */
  const voice = name => soundOn && clips[name] ? Promise.race([clips[name], new Promise(ok => setTimeout(ok, 1500))]) : Promise.resolve();
  function stopVoice() { try { playing && playing.stop(); } catch (e) { /* already ended */ } playing = null; }
  function playClip(clip) {
    if (!clip) return false;
    stopVoice();
    playing = audio.createBufferSource();
    playing.buffer = clip; playing.connect(master); playing.start();
    return true;
  }
  function hush() { watching = false; pause(false); stopTour(); timers.forEach(clearInterval); timers.clear(); }

  /* ---------- What a scene can use ---------- */
  let tricks = 0;
  const say = text => { $('say').textContent = text; };
  function trick(title, text) {
    const t = $('trick');
    t.className = 'trick'; t.dataset.n = ++tricks; t.innerHTML = `<b>${title}</b>${text}`;
  }
  function noTrick() { tricks = 0; $('trick').className = 'trick none'; $('trick').innerHTML = cfg.quietNote || '<b>Nothing yet</b>Each trick will be explained here as it is used on you.'; }
  /* options: [[label, value]]. where: the id of the box for the buttons. */
  function choose(options, where = 'choices') {
    return new Promise(done => {
      const id = run, box = $(where);
      box.innerHTML = '';
      options.forEach(([label, value, cls]) => {
        const b = document.createElement('button');
        b.innerHTML = label; if (cls) b.className = cls;
        b.onclick = () => { if (id !== run) return; box.innerHTML = ''; pop(); done(value); };
        box.append(b);
      });
      const body = screen.querySelector('.body');
      if (body && body.classList.contains('thread')) body.scrollTop = body.scrollHeight;
      if (document.activeElement === document.body && started) box.firstChild.focus({preventScroll: true});
    });
  }
  const scene = (html, cls = '') => { screen.className = 'screen ' + cls; screen.innerHTML = html; };
  /* look: a comic head for the person, from COMIC. Without it, their first letter is shown. */
  const CHAT = (name, line, letter, look) => `<div class="top">${look ? FACE(look) : `<span class="face" aria-hidden="true">${letter || name[0]}</span>`}<div><b>${name}</b><small>${line}</small></div></div><div class="body thread" id="thread"></div><div class="foot"><div class="choices" id="choices"></div></div>`;
  const down = () => { const t = $('thread'); if (t) t.scrollTop = t.scrollHeight; };
  /* One message from the other person, after a short "typing" pause. */
  async function them(html, cls = '') {
    const t = $('thread'), f = $('face');
    if (f) f.classList.add('talk');
    t.insertAdjacentHTML('beforeend', '<div class="msg typing" aria-hidden="true"><i></i><i></i><i></i></div>'); down();
    await wait(Math.min(1500, 500 + html.replace(/<[^>]*>/g, '').length * 9));
    const wait1 = t.querySelector('.typing'); if (wait1) wait1.remove();
    t.insertAdjacentHTML('beforeend', `<div class="msg ${cls}">${html}</div>`); down(); pop();
    say(t.lastElementChild.textContent);
    await wait(350);
    if (f) f.classList.remove('talk');
  }
  function me(html) { $('thread').insertAdjacentHTML('beforeend', `<div class="msg me">${html}</div>`); down(); }
  function when(text) { $('thread').insertAdjacentHTML('beforeend', `<div class="when">${text}</div>`); down(); }
  /* A box that slides up, such as a payment. Gives back the choice. */
  async function sheet(html, options) {
    screen.insertAdjacentHTML('beforeend', `<div class="shade"></div><div class="sheet" role="group">${html}<div class="choices" id="sheetchoices"></div></div>`);
    say(screen.querySelector('.sheet').textContent);
    const c = await choose(options, 'sheetchoices');
    screen.querySelectorAll('.shade, .sheet').forEach(e => e.remove());
    return c;
  }
  /* A short dark pause, for time passing. */
  async function lapse(title, text = '', ms = 1700) {
    screen.insertAdjacentHTML('beforeend', `<div class="lapse"><b>${title}</b><p>${text}</p></div>`);
    say(title + '. ' + text);
    await wait(ms);
    const l = screen.querySelector('.lapse'); if (l) l.remove();
  }
  /* A caller. look: a comic head from COMIC, with the words in a speech bubble. Without it, a letter and a sound wave. */
  const CALLER = (name, line, letter, look) => look ? `<div class="talker">${FACE(look, 'kind', 'wave', '')}<div><b>${name}</b><span id="line">${line}</span></div></div><div class="speech"><div class="caption" id="caption"></div></div>` : `<div class="who"><span class="face" aria-hidden="true">${letter || name[0]}</span><div><b>${name}</b><span id="line">${line}</span></div>
    <div class="wave" id="wave" aria-hidden="true">${[.5, .85, .6, 1, .7, .4].map((h, i) => `<i style="--w:${h};--i:${i}"></i>`).join('')}</div></div><div class="caption" id="caption"></div>`;
  function captions(el, text, length) {
    const words = text.split(' ');
    /* Longer words and punctuation take longer to say, so captions follow the voice. */
    const weight = words.map(w => w.length + 2 + (/[.?!]$/.test(w) ? 11 : /,$/.test(w) ? 5 : 0));
    const total = weight.reduce((a, b) => a + b, 0);
    let at = 0;
    el.innerHTML = `<span aria-hidden="true">${words.map((w, i) => { const s = `<i style="animation-delay:${Math.round(at / total * length)}ms">${w}</i>`; at += weight[i]; return s; }).join(' ')}</span>`;
  }
  /* A line spoken by a character, with captions. Works the same without sound. */
  async function speak(text, name) {
    const id = run, clip = await voice(name);
    if (id !== run) return never();
    say(clip ? '' : text);
    const el = $('caption');
    if (!el) return;
    const length = clip ? clip.duration * 1000 : text.split(' ').length * 150 + 250;
    captions(el, text, length);
    const w = $('wave'); if (w) w.classList.add('talk');
    if (playClip(clip)) await new Promise(ok => setTimeout(() => id === run && ok(), length + 150));
    else await wait(length);
    if (w) w.classList.remove('talk');
  }

  /* A comic head on the screen: its expression, and moving its mouth for a moment when there is no recording. */
  const heads = () => screen.querySelector('.bubble');
  const mood = m => { const h = heads(); if (h) h.dataset.mood = m; };
  function chatter(ms) { const h = heads(); if (!h) return; h.classList.add('talk'); setTimeout(() => h.classList.remove('talk'), ms); }

  /* One step of Watch: the narrator's words stay beside the scene until she has said them. */
  async function tell(text, name) {
    const id = run, clip = await voice(name);
    if (id !== run) return never();
    $('trick').className = 'trick none tell'; $('trick').textContent = text;
    say(clip ? '' : text);
    await wait(playClip(clip) ? clip.duration * 1000 + 500 : text.split(' ').length * 330 + 700);
  }
  /* The buttons shown while Watch plays. */
  function controls() {
    $('choices').innerHTML = '<button id="pause">Pause</button><button id="jump">Skip to your turn</button>';
    $('pause').onclick = () => pause(!paused);
    $('jump').onclick = () => begin();
  }

  const x = {$, screen, tell, controls, mood, chatter, wait, every, choose, scene, trick, say, them, me, when, sheet, lapse, speak, ring, blip, pop, low, calm, CHAT, CALLER,
    get log() { return log; }, get run() { return run; },
    /* A promise the scene can settle from its own buttons, such as "Hang up". */
    until(set) { const id = run; return new Promise(ok => set(v => id === run && ok(v))); }};

  /* ---------- Beginning ---------- */
  function intro() {
    run++; hush(); log = {}; started = 0; noTrick();
    $('after').hidden = true; $('after').innerHTML = ''; $('live').hidden = false; $('skip').hidden = false; $('restart').hidden = true;
    const h = cfg.hello;
    if (cfg.watch) return hello(h);
    scene(`<div class="hello"><h2>${h.title}</h2>${h.text.map(t => `<p>${t}</p>`).join('')}
      <button class="btn go" id="start">Start with sound</button><button class="btn ghost" id="quiet">Start without sound</button></div>`, 'start');
    $('start').onclick = () => { setSound(true); begin(); };
    $('quiet').onclick = () => { setSound(false); begin(); };
  }
  /* The first page with Watch: a moving picture, one question, a sound switch and one button. Skipping is offered inside. The bar's own Sound and Skip wait until it starts. */
  function hello(h) {
    $('skip').hidden = $('sound').hidden = true; $('trick').innerHTML = '';
    scene(`<div class="open-art" aria-hidden="true">${h.art}</div><div class="open-say"><h2>${h.title}</h2>
      <button class="hear" id="hear" role="switch"><i aria-hidden="true"></i><span>Sound</span><b></b></button>
      <button class="btn go" id="start">Watch how it works</button></div>`, 'open');
    const show = () => { $('hear').setAttribute('aria-checked', soundOn); $('hear').lastElementChild.textContent = soundOn ? 'On' : 'Off'; };
    show();
    $('hear').onclick = () => { setSound(!soundOn); if (soundOn) blip(); show(); };
    $('start').onclick = watch;
  }
  async function watch() {
    const id = ++run; hush(); log = {}; started = 1; watching = true; noTrick();
    $('restart').hidden = $('skip').hidden = $('sound').hidden = false; callLive(true);
    scene(''); bringIntoView();
    setTimeout(() => $('pause') && $('pause').focus({preventScroll: true}));
    await cfg.watch(x);
    if (id !== run) return;
    watching = false;
    $('trick').className = 'trick none tell'; $('trick').innerHTML = `<b>${cfg.ask}</b>`;
    await choose([['Now you try', 1, 'main'], ['Watch again', 0]]) ? begin() : watch();
  }
  async function begin() {
    const id = ++run; hush(); log = {}; started = 1; noTrick();
    $('restart').hidden = $('skip').hidden = $('sound').hidden = false; callLive(true);
    scene(''); bringIntoView();
    const how = await cfg.play(x);
    if (id === run) finish(how);
  }
  function finish(how) { run++; hush(); reveal(how); }

  /* ---------- Quiz ---------- */
  /* {title, yes, no, right: [when yes, when no], items: [[colour, icon, where it appears, html, is it yes, why]], remember} */
  function quiz(box, set, i = 0, marks = []) {
    const all = set.items.length, q = s => box.querySelector(s);
    const top = (title, text) => `<div class="ask-top"><div class="dots" aria-hidden="true">${set.items.map((_, n) => `<i class="${n < marks.length ? marks[n] ? 'good' : 'miss' : n === i ? 'now' : ''}">${n < marks.length ? marks[n] ? '&#10003;' : '&#10005;' : n + 1}</i>`).join('')}</div><b>${title}</b><p>${text}</p></div>`;
    if (i === all) {
      box.innerHTML = top(`You got ${marks.filter(Boolean).length} of ${all} right`, 'Now you know what to look for.') + `<div class="ask-body"><div class="result sum"><b>What to remember</b><p>${set.remember}</p><button class="btn go next">Try these again</button></div></div>`;
      q('.next').onclick = () => { quiz(box, set); q('.yes').focus({preventScroll: true}); };
      return q('.next').focus({preventScroll: true});
    }
    const [tint, icon, place, html, real, why] = set.items[i];
    box.innerHTML = top(set.title, `Question ${i + 1} of ${all}. Read it, then choose.`)
      + `<div class="ask-body"><div class="q" style="--tint:${tint}"><small><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICON[icon]}</svg>${place}</small><div>${html}</div></div><div class="answer" aria-live="polite"><div class="two"><button class="btn yes">${set.yes}</button><button class="btn no">${set.no}</button></div></div></div>`;
    const pick = said => {
      const right = said === real;
      marks.push(right);
      q('.ask-top').outerHTML = top(set.title, `Question ${i + 1} of ${all}. You said: ${said ? set.yes : set.no}`);
      q('.answer').innerHTML = `<div class="result ${right ? '' : 'miss'}"><b>${right ? 'Correct!' : 'Not quite.'} ${set.right[real ? 0 : 1]}</b><p>${why}</p><button class="btn go next">${i + 1 < all ? 'Next question' : 'See my score'}</button></div>`;
      q('.next').onclick = () => { quiz(box, set, i + 1, marks); if (q('.yes')) q('.yes').focus({preventScroll: true}); };
      q('.next').focus({preventScroll: true});
    };
    q('.yes').onclick = () => pick(true); q('.no').onclick = () => pick(false);
  }

  /* ---------- The reveal ---------- */
  let tourId = 0, touring = false;
  function stopTour(starting) {
    stopVoice(); touring = !!starting;
    if ($('tour')) $('tour').textContent = touring ? 'Stop the explanation' : 'Listen to the explanation';
    return ++tourId;
  }
  function reveal(how) {
    const r = cfg.reveal(how, log), spots = r.spots || [];
    callLive(false);
    $('live').hidden = true; $('skip').hidden = true; $('restart').hidden = $('sound').hidden = false;
    const el = $('after'); el.hidden = false;
    el.innerHTML = `<h2 tabindex="-1" id="head">${r.head}</h2><p class="lead">${r.lead}</p>
      <div class="room" style="--from:${r.from || '50% 44%'};--zoom:${r.zoom || 2.4}"><svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" font-family="Poppins,system-ui,sans-serif">${r.picture}</svg>
        ${spots.map((s, i) => `<button class="spot" style="left:${s[0] / 8}%;top:${s[1] / 6}%" aria-pressed="false" aria-label="${i + 1}: ${s[2]}"><span>${i + 1}</span></button>`).join('')}</div>
      <div class="note" id="note" aria-live="polite"><b>Tap a number, or press Next</b><p>${r.count || ['', 'One thing', 'Two things', 'Three things', 'Four things'][spots.length] + ' you could not see at the time.'}</p></div>
      <div class="row tourbar"><button class="btn go" id="forward">Next</button><button class="btn ghost" id="tour"></button><span class="count" id="count"></span></div>
      ${r.beats ? `<h3>${r.beatsTitle || (how === 'skip' ? 'How it works, step by step' : 'What happened, step by step')}</h3>
      <ol class="replay" id="replay">${r.beats.map(([title, text, key], i) => {
        const out = i === r.stop, you = out ? 'You ended it here.' : r.stop > i ? log[key] : '';
        return `<li style="--i:${i}" class="${out || (you && r.gentle) ? 'out' : you ? 'stay' : ''}"><b>${title}</b>${you ? `<p class="you">${you}</p>` : ''}${text ? `<p>${text}</p>` : ''}</li>`;
      }).join('')}</ol>` : ''}
      <div id="middle"></div>
      ${r.quiz ? `<h3>${r.quiz.heading}</h3><div class="quiz" id="quiz"></div>` : ''}
      <div class="act"><h3>${r.act.title}</h3><p>${r.act.text}</p><div class="row">${r.act.call === false ? '' : '<a class="btn go" href="tel:1930" target="_top">Call 1930</a>'}<button class="btn ghost" id="again">${cfg.watch ? 'Restart' : how === 'skip' ? 'Try it yourself' : 'Try a different choice'}</button></div></div>`;
    const buttons = [...el.querySelectorAll('.spot')];
    /* Where the reader is: -1 before the first number, then each number, then the closing words. */
    let at = -1;
    const place = i => {
      const last = i === spots.length, had = document.activeElement === $('forward');
      at = i;
      $('forward').style.visibility = last ? 'hidden' : '';
      $('count').textContent = i >= 0 && !last ? `${i + 1} of ${spots.length}` : '';
      if (last && had) $('tour').focus({preventScroll: true});
    };
    const show = i => {
      place(i);
      buttons.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
      $('note').innerHTML = `<b>${spots[i][2]}</b><p>${spots[i][3]}</p>`;
    };
    const end = () => {
      place(spots.length);
      buttons.forEach(b => b.setAttribute('aria-pressed', 'false'));
      $('note').innerHTML = `<b>${r.close[0]}</b><p>${r.close[1]}</p>`;
    };
    const one = async i => {
      const id = stopTour(); i < spots.length ? show(i) : end();
      const clip = await voice(i < spots.length ? spots[i][4] || 'spot' + (i + 1) : r.close[2] || 'close');
      if (id === tourId) playClip(clip);
    };
    buttons.forEach((b, i) => b.onclick = () => one(i));
    /* Next leaves out the rest of this point only. If the narrator was explaining, she carries on from there. */
    $('forward').onclick = () => at < spots.length && (touring ? tour(at + 1) : one(at + 1));
    /* The narrator walks through the picture, one clue at a time. */
    const tour = async (from = -1) => {
      const id = stopTour(true), live = () => id === tourId;
      const line = async (name, before) => {
        const clip = await voice(name);
        if (!live()) return;
        before && before();
        const ms = playClip(clip) ? clip.duration * 1000 + 450 : 4500;
        await new Promise(ok => setTimeout(ok, ms));
      };
      if (from < 0) { place(-1); await line(r.open || 'open'); }
      for (let i = Math.max(0, from); i < spots.length && live(); i++) await line(spots[i][4] || 'spot' + (i + 1), () => show(i));
      if (live()) await line(r.close[2] || 'close', end);
      if (live()) stopTour();
    };
    $('tour').onclick = () => { if (touring) return stopTour(); if (!soundOn) setSound(true); tour(); };
    stopTour();
    if (soundOn) tour();
    if (r.middle) r.middle($('middle'), x);
    if (r.quiz) quiz($('quiz'), r.quiz);
    $('again').onclick = restart;
    if (r.beats) new IntersectionObserver((e, o) => e[0].isIntersecting && (e[0].target.classList.add('in'), o.disconnect()), {threshold: .1}).observe($('replay'));
    $('head').focus({preventScroll: true});
    toTop();
  }

  /* ---------- Fitting the visitor's screen ---------- */
  function room() {
    try {
      const up = window.parent, nav = up.document.querySelector('.navbar');
      return {up, top: nav ? nav.offsetHeight : 0, height: up.innerHeight};
    } catch (e) { return {up: window, top: 0, height: window.innerHeight}; }
  }
  let fittedWidth = 0;
  function fit() {
    if (fittedWidth === window.innerWidth) return; /* ignore the address bar sliding in and out */
    fittedWidth = window.innerWidth;
    const {top, height} = room(), small = window.innerWidth < 581;
    root.style.setProperty('--h', Math.max(window.innerWidth < 350 ? 590 : small ? 500 : 460, Math.min(small ? 590 : 575, height - top - 76)) + 'px');
  }
  window.addEventListener('resize', fit);
  function bringIntoView() {
    const {up, top, height} = room();
    if (up === window) return;
    const frame = window.frameElement.getBoundingClientRect().top;
    const toolbar = frame + document.querySelector('.tools').getBoundingClientRect().top - top - 8;
    const bottom = frame + $('stage').getBoundingClientRect().bottom - height + 10;
    if (toolbar < 0 || bottom > 0) up.scrollBy({top: Math.max(toolbar, bottom), behavior: calm() ? 'auto' : 'smooth'});
  }
  /* Keep the site's floating "back to top" button away from the buttons. */
  function callLive(on) { try { window.parent.document.documentElement.toggleAttribute('data-call-live', on); } catch (e) { /* opened on its own */ } }
  window.addEventListener('pagehide', () => callLive(false));
  function toTop() {
    try {
      const top = window.frameElement.getBoundingClientRect().top;
      if (top < 70) window.parent.scrollBy({top: top - 84, behavior: calm() ? 'auto' : 'smooth'});
    } catch (e) { /* opened on its own */ }
  }

  $('skip').onclick = () => finish('skip');
  /* Restart stops everything and goes back to the first page, so nothing starts until the visitor is ready. */
  function restart() { callLive(false); intro(); toTop(); $('start').focus({preventScroll: true}); }
  $('restart').onclick = restart;
  $('calm').onclick = e => {
    const on = root.classList.toggle('calm');
    e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? 'Motion: off' : 'Motion: on';
  };
  function setSound(on) {
    soundOn = on;
    if (on) {
      if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); master = audio.createGain(); master.connect(audio.destination); }
      /* Lets the sound be heard on an iPhone even when its silent switch is on. */
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
      if (!paused) audio.resume();
      loadVoices();
    }
    if (master) master.gain.value = on ? 1 : 0;
    if (!on) stopTour();
    $('sound').setAttribute('aria-pressed', on);
    $('sound').textContent = on ? 'Sound: on' : 'Sound: off';
  }
  $('sound').onclick = () => { setSound(!soundOn); if (soundOn) blip(); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) $('calm').click();
  document.addEventListener('visibilitychange', () => audio && (document.hidden ? audio.suspend() : soundOn && !paused && audio.resume()));
  fit();
  intro();
}

/* ---------- Comic heads ---------- */
/* A talking head for someone on a call or in a chat. Moods: kind, sure, unsure, push, sly, sad (set with x.mood).
   look: {hair: neat | wavy | side | long | older, colour, skin, shirt, bg, dots, glasses, tie, coat, grey} */
const COMIC = look => {
  const l = {hair: 'neat', colour: '#2c2a35', skin: '#e0a676', shirt: '#3b64d8', bg: '#ffd65c', dots: '#f5b92e', ...look};
  const ink = 'stroke="#14203f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
  const hair = {
    neat: 'M52 92q-8-66 44-70 60-2 54 70-6-4-8-26-28 0-46-20-10 20-36 22-2 18-8 24z',
    wavy: 'M50 90q-14-20-2-40 2-22 24-24 12-14 32-8 22-6 32 14 20 8 16 32 2 14-4 26-6-6-8-22-12 2-20-8-10 10-24 6-12 8-24 2-10 4-14 0-2 14-8 22z',
    side: 'M52 92q-8-66 44-70 60-2 54 70-6-4-8-24-46 0-62-22-6 18-20 22-2 18-8 24z',
    long: 'M54 96q-8-72 46-74 54 2 46 74-6-4-8-20-26-4-38-28-12 24-38 28-2 16-8 20z',
    older: 'M52 96q-8-30 6-46 16-26 42-26t42 26q14 16 6 46-6-6-8-24-6-16-18-16-22-8-44 0-12 0-18 16-2 18-8 24z',
  }[l.hair];
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M0 0h200v200H0z" fill="${l.bg}"/>
    <g fill="${l.dots}">${Array.from({length: 8}, (_, r) => Array.from({length: 9}, (_, c) => `<circle cx="${c * 25 + (r % 2) * 12}" cy="${r * 25 + 8}" r="4.5"/>`).join('')).join('')}</g>
    <g class="head">${l.hair === 'long' ? `<path d="M46 70q-12 70-6 108h120q6-38-6-108z" fill="${l.colour}" ${ink}/>` : ''}
      <path d="M42 204q4-30 40-36h36q36 6 40 36z" fill="${l.coat ? '#fff' : l.shirt}" ${ink}/>
      <path d="M80 150h40v22l-20 16-20-16z" fill="#c98a5c" ${ink}/>
      <path d="M80 170l20 18-14 14-14-28zM120 170l-20 18 14 14 14-28z" fill="${l.coat ? '#bfe3f7' : '#fff'}" ${ink}/>
      ${l.tie ? `<path d="M94 188h12l5 18H89z" fill="${l.tie}" ${ink}/>` : ''}
      <path d="M54 92q-14-4-12 12 2 16 16 15zM146 92q14-4 12 12-2 16-16 15z" fill="#d79a6a" ${ink}/>
      <path d="M54 82q0-50 46-50t46 50v24q0 54-46 58-46-4-46-58z" fill="${l.skin}" ${ink}/>
      <path d="${hair}" fill="${l.colour}" ${ink}/>
      ${l.grey ? '<path d="M57 88q0-9 3-15M143 88q0-9-3-15" fill="none" stroke="#aab3c8" stroke-width="5" stroke-linecap="round"/>' : ''}
      ${l.hair === 'long' ? '<g fill="#f2c14e" stroke="#14203f" stroke-width="3"><circle cx="49" cy="124" r="5"/><circle cx="151" cy="124" r="5"/></g>' : ''}
      <g fill="#fff" ${ink}><ellipse cx="80" cy="99" rx="11" ry="10"/><ellipse cx="120" cy="99" rx="11" ry="10"/></g>
      <g class="pupils" fill="#14203f"><circle cx="80" cy="100" r="5.5"/><circle cx="120" cy="100" r="5.5"/></g>
      <g fill="${l.skin}"><rect class="lid" x="67" y="87" width="26" height="25" rx="11"/><rect class="lid" x="107" y="87" width="26" height="25" rx="11"/></g>
      ${l.glasses ? '<g fill="none" stroke="#14203f" stroke-width="4.5"><circle cx="79" cy="100" r="18.5"/><circle cx="121" cy="100" r="18.5"/><path d="M97 97q3-3 6 0"/></g>' : ''}
      <g fill="none" stroke="${l.colour}" stroke-width="7" stroke-linecap="round"><path class="brow bl" d="M66 ${l.glasses ? 76 : 80}q14-7 27 0"/><path class="brow br" d="M107 ${l.glasses ? 76 : 80}q13-7 27 0"/></g>
      <path d="M101 104q-9 14-7 18 6 4 12 0" fill="none" ${ink}/>
      <g fill="none" ${ink}><path class="shut m-kind" d="M82 137q18 14 36 0"/><path class="shut m-unsure" d="M82 141q8-9 15-1t15-1 8-2"/><path class="shut m-push" d="M84 141h32"/><path class="shut m-sly" d="M82 141q22 6 38-9"/><path class="shut m-sad" d="M84 145q16-13 32 0"/></g>
      <g class="m-open"><ellipse cx="100" cy="140" rx="13" ry="10" fill="#7a1f22" ${ink}/><path d="M91 145q9-6 18 0-9 7-18 0z" fill="#f08a86"/></g>
      <path class="sweat" d="M152 58q-10 14 0 18 10-4 0-18z" fill="#7cc4ff" stroke="#14203f" stroke-width="3.5"/>
    </g></svg>`;
};
const FACE = (look, mood = 'kind', id = 'face', cls = 'small') => `<span class="bubble ${cls}" id="${id}" data-mood="${mood}" aria-hidden="true">${COMIC(look)}</span>`;

/* Small drawing helpers for the reveal pictures, which are 800 by 600. */
const FIGURE = (x, y, s = 1, c = '#475a8c') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cy="-34" r="25"/><path d="M-48 46q0-50 48-50t48 50z"/></g>`;
const TEXT = (x, y, size, text, fill = '#111827', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${text}</text>`;
const BOX = (x, y, w, h, fill, r = 14, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const MID = 'text-anchor="middle"', BOLD = 'font-weight="700"', SEMI = 'font-weight="600"';
const RS = n => 'Rs.\u00a0' + Math.round(n).toLocaleString("en-IN");

/* The Human Vulnerability Framework in four short lines, for middle: el => el.innerHTML = WHY([...], 'her'). */
const WHY = (answers, who = 'you', title = 'Why it happened, without blame') => `<h3>${title}</h3><dl class="why4">${[['How did it begin?', 'Vector'], ['What was open?', 'Door'], ['What opened it wider?', 'Catalyst'], [`What moved ${who}?`, 'Lever']].map(([q, n], i) => `<div><dt>${q}<small>${n}</small></dt><dd>${answers[i]}</dd></div>`).join('')}</dl>`;
