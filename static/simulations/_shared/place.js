/* Drawing and scene helpers for a place with a person in it. Load after experience.js, together with place.css.
   const p = place(x, DEN())   draws the scene with its two buttons. DEN() returns <div class="den" id="den"><svg …>…</svg><div class="night"></div></div>.
   p.top('<span>…</span>')  labels along the top     p.think('…')  her thought     p.told('…')  what happened or was said
   p.hold(html, cls)  the phone in her hand          p.up()  puts it away          p.cls('name', on)   p.other('sad')  the other person's face */
const INK = 'stroke="#14203f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"', THIN = 'stroke="#14203f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const INNER = look => COMIC({...look, bg: 'none', dots: 'none'}).replace(/^<svg[^>]*>/, '').replace('</svg>', '');
/* A person drawn into the scene. The first one is the reader: id "face". A second one: id "other". */
const PERSON = (look, x, y, s, id = 'face', mood = 'calm') => `<path d="M${x + 22 * s} ${y + 330 * s}q-6-${150 * s} ${50 * s}-${150 * s}h${56 * s}q${56 * s} 0 ${50 * s} ${150 * s}v260H${x + 22 * s}z" fill="${look.shirt}" ${INK}/><g transform="translate(${x} ${y}) scale(${s})"><g class="bubble" id="${id}" data-mood="${mood}">${INNER(look)}</g></g>`;
const SCENE = (sky, body, cls = '') => `<div class="den ${cls}" id="den" style="--sky:${sky}"><svg viewBox="0 0 900 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${body}</svg><div class="night"></div></div>`;
const PIC = (bg, body) => `<svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h320v150H0z" fill="${bg}"/>${body}</svg>`;
const G = '#14532d', K = '#14203f', ico = (c, body) => `<svg viewBox="0 0 30 30" aria-hidden="true"><g fill="none" stroke="${c}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const ICONS = {
  sure: ico(K, '<path d="M15 4v14"/><path d="M15 25v.5"/>'), ask: ico(G, '<path d="M10 10q0-6 5.5-6t5.5 6q0 4-6 7v2M15 25v.5"/>'), talk: ico(G, '<path d="M4 5h22v14H14l-6 6v-6H4z" fill="#fff"/>'), point: ico(K, '<path d="M4 5h22v14H14l-6 6v-6H4z" fill="#fff"/><path d="M15 9v3M15 15.5v.1"/>'),
  play: ico(K, '<path d="M8 5l16 10L8 25z" fill="#fff"/>'), look: ico(G, '<path d="M2 15q13-17 26 0-13 17-26 0z" fill="#fff"/><circle cx="15" cy="15" r="3.5" fill="#14532d"/>'),
  yes: ico(K, '<path d="M5 16l7 7L25 7"/>'), stop: ico(G, '<path d="M15 3v24M7 9v14M23 9v14M3 14h24"/>'), door: ico(K, '<path d="M7 27V4h16v23M3 27h24M18 15v1"/>'), wait: ico(G, '<circle cx="15" cy="15" r="11" fill="#fff"/><path d="M15 8v7l5 3"/>'),
  heart: ico(K, '<path d="M15 26Q2 17 3 9q2-6 7-5 4 0 5 5 1-5 5-5 5-1 7 5 1 8-12 17z" fill="#fff"/>'), work: ico(K, '<path d="M4 10h22v15H4z" fill="#fff"/><path d="M11 10V5h8v5M4 17h22"/>'), pay: ico(K, '<path d="M4 9v12q0 4 11 4t11-4V9" fill="#fff"/><path d="M4 15q0 4 11 4t11-4"/><ellipse cx="15" cy="9" rx="11" ry="4" fill="#fff"/>'), buy: ico(K, '<path d="M5 10h20l2 17H3z" fill="#fff"/><path d="M10 14V8q0-5 5-5t5 5v6"/>'), sum: ico(G, '<path d="M6 3h18v24H6z" fill="#fff"/><path d="M10 8h10M10 14h.1M15 14h.1M20 14h.1M10 20h.1M15 20h.1M20 20h.1"/>'), pen: ico(K, '<path d="M5 25l2-7L20 5l5 5-13 13z" fill="#fff"/>'),
  link: ico(K, '<path d="M4 15h20M16 7l8 8-8 8"/>'), hang: ico(G, '<path d="M7 7l16 16M23 7L7 23"/>'), one: ico(K, '<path d="M11 9l5-4v20M10 25h12"/>'),
};
const DO = (icon, text) => `<span>${ICONS[icon]}${text}</span>`;
function place(x, den) {
  x.scene(`${den}<div class="foot"><div class="choices duo" id="choices"></div></div>`);
  const el = document.getElementById('den'), drop = q => el.querySelectorAll(q).forEach(e => e.remove());
  const add = (cls, text) => { drop('.cloud'); if (!text) return; el.insertAdjacentHTML('beforeend', `<div class="cloud ${cls}">${text}</div>`); x.say(text); };
  return {
    el,
    cls: (name, on = true) => el.classList.toggle(name, on),
    top(html) { drop('.chips'); if (html) el.insertAdjacentHTML('beforeend', `<div class="chips">${html}</div>`); },
    think: text => add('', text), told: text => add('told', text), clear: () => drop('.cloud'),
    hold(html, cls = '') { drop('.held'); drop('.cloud'); el.classList.add('looking'); el.insertAdjacentHTML('beforeend', `<div class="held ${cls}">${html}</div>`); x.pop(); },
    up() { drop('.held'); el.classList.remove('looking'); },
    other(mood) { const o = document.getElementById('other'); if (o) o.dataset.mood = mood; },
  };
}

/* A scene with two people: the reader on the left (id "me") and someone on the right (id "them"). "back" and "front" can be changed with PUT. */
const PUT = (id, html) => { document.getElementById(id).innerHTML = html; };
const ME = look => PERSON(look, 250, 128, .9), THEM = (look, mood = 'kind') => PERSON(look, 450, 116, .86, 'other', mood);
const STAGE = ({sky = '#f6d9a8', back = '', me, them, mood, front = '', cls = ''}) => SCENE(sky, `<g id="back">${back}</g><g id="me">${ME(me)}</g><g id="them">${them ? THEM(them, mood) : ''}</g><g id="front">${front}</g>`, 'duet ' + cls);
const WALLS = colour => `<path d="M-300-500h1500v1000H-300z" fill="${colour}"/>`;
const TABLETOP = (fill, y = 388) => `<path d="M-300 ${y}h1500v300H-300z" fill="${fill}"/><path d="M-300 ${y}h1500" ${INK}/>`;
const PANE = (x, y, w, h, fill = '#aee0fb', extra = '') => `<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${fill}" ${INK}/>${extra}<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" ${INK}/>`;
const WORDS = (x, y, size, text, fill = '#14203f') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}">${text}</text>`;
/* A big phone on the right of the scene. Its page is 164 wide, from x 452 to 616 and y 190 to 424. */
const SCREEN = (head, body, bg = '#fff') => `<rect x="440" y="148" width="188" height="290" rx="22" fill="#0b1220"/><path d="M452 190h164v234H452z" fill="${bg}"/><path d="M452 160h164v30H452z" fill="#eaf0fe"/>${WORDS(534, 181, 16, head, '#1d4ed8')}${body}`;
/* A message on the phone in the reader's hand. Without a face it comes from someone unknown. */
const TEXTED = (from, text, look) => `<div class="texted"><div class="from">${look ? FACE(look, 'kind', 'sender', '') : '<i>?</i>'}<b>${from}</b></div><p>${text}</p></div>`;
