{
const $ = i => document.getElementById(i), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t), out = t => 1 - (1 - t) ** 3;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const FONT = 'Any, Impact, sans-serif';
const fitCanvas = (c, cap = 2) => { const q = Math.min(cap, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; c.width = w * q; c.height = h * q; const g = c.getContext('2d'); g.setTransform(q, 0, 0, q, 0, 0); return [g, w, h] };
const onScreen = (el, fn) => { const o = new IntersectionObserver(e => fn(e[0].isIntersecting)); o.observe(el); return o };

/* ---------------- name: seven letters sharing one fixed amount of width ---------------- */
const nameEl = $('name'), BASE = 104;
nameEl.innerHTML = [...'SUHAS C'].map(c => `<span aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
const letters = [...nameEl.children];
let wd = letters.map(() => BASE), goal = wd.slice(), px = -1;
const setW = () => letters.forEach((l, i) => l.style.fontStretch = wd[i].toFixed(1) + '%');
const fitName = () => { wd = letters.map(() => BASE); setW(); nameEl.style.fontSize = '100px'; const r = document.createRange(); r.selectNodeContents(nameEl); nameEl.style.fontSize = Math.min(100 * innerWidth * .945 / r.getBoundingClientRect().width, innerHeight * .52) + 'px' };
const nameGoal = t => {
  if (px >= 0) { const v = letters.map(l => { const r = l.getBoundingClientRect(), d = (r.left + r.width / 2 - px) / (innerWidth * .15); return 44 * Math.exp(-d * d) }), m = v.reduce((a, b) => a + b) / v.length; goal = v.map(x => BASE + x - m) }
  else goal = letters.map((_, i) => BASE + 11 * Math.sin(t * .9 + i * .9) - 11 * [0, 1, 2, 3, 4, 5, 6].reduce((a, k) => a + Math.sin(t * .9 + k * .9), 0) / 7);
};

/* ---------------- opening film: neural network, then portrait, then photo ---------------- */
const hero = $('top'), me = $('me'), cv = $('gl'), flood = document.querySelector('.flood');
let gl = null, U = {}, N = 0, T = 99, playing = false, lens = 0, lensT = 0, lx = 0, ly = 0, prog = null, box = null;
const VS = `attribute vec4 a;attribute vec2 b;attribute vec3 c;attribute vec4 r;uniform vec2 res;uniform float t,m,burst,al,dpr,lens;uniform vec2 lp;uniform float lr;varying vec4 v;
void main(){float k=smoothstep(r.x*.45,r.x*.45+.55,m);float f=fract(r.y+t*(.10+.12*r.z));vec2 p0=mix(a.xy,a.zw,f);vec2 p1=b+vec2(sin(t*2.+r.y*40.),cos(t*1.7+r.z*40.))*mix(.7,2.2,lens);
vec2 d=p1-p0;vec2 n=vec2(-d.y,d.x);vec2 p=mix(p0,p1,k)+n*sin(k*3.1416)*(r.z-.5)*.7;p+=normalize(p1-res*vec2(.5,.45)+.001)*burst*burst*(300.+900.*r.y);
gl_Position=vec4(p/res*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);float node=step(length(a.xy-a.zw),40.);float big=mix(2.3+node*1.1,2.1+r.y*1.3,k);gl_PointSize=big*dpr;
vec3 net=mix(vec3(.85,.8,1.),vec3(1.,.42,.25),step(.8,r.z));vec3 face=c*mix(1.25,1.,lens)+mix(.12,.0,lens);float vis=mix(1.,step(distance(p1,lp),lr),lens);v=vec4(mix(net,face,k),al*vis*mix(.45+.55*sin(f*3.1416),1.,max(k,node)));}`;
const FS = `precision mediump float;varying vec4 v;void main(){float d=length(gl_PointCoord-.5);float e=smoothstep(.5,.32,d);gl_FragColor=vec4(v.rgb*v.a*e,v.a*e);}`;
const initGL = () => {
  if (!window.PTS) return; gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true }); if (!gl) return;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o };
  prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
  for (const u of ['res', 't', 'm', 'burst', 'al', 'dpr', 'lens', 'lp', 'lr']) U[u] = gl.getUniformLocation(prog, u);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
};
const place = () => {
  if (!gl) return; const q = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; cv.width = W * q; cv.height = H * q; gl.viewport(0, 0, cv.width, cv.height);
  me.style.setProperty('--mx', '0px'); me.style.setProperty('--my', '0px'); const h = hero.getBoundingClientRect(), r = me.getBoundingClientRect(); box = { x: r.left - h.left, y: r.top - h.top, w: r.width, h: r.height };
  const bin = atob(PTS), u8 = Uint8Array.from(bin, c => c.charCodeAt(0)), dv = new DataView(u8.buffer); N = u8.length / 8;
  const L = W < 700 ? [4, 6, 6, 3] : [5, 8, 9, 7, 3], nodes = L.map((n, i) => Array.from({ length: n }, (_, j) => [W * (.12 + .76 * i / (L.length - 1)), H * .5 + (j - (n - 1) / 2) * H * .74 / Math.max(...L)]));
  const edges = []; for (let i = 0; i < L.length - 1; i++) for (const a of nodes[i]) for (const b of nodes[i + 1]) edges.push([a, b]);
  const all = nodes.flat(), D = new Float32Array(N * 13); let s = 5; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) {
    let A; if (R() < .3) { const n = all[i % all.length], g = R() * 6.283, d = Math.sqrt(R()) * (W < 700 ? 8 : 13); A = [n[0] + Math.cos(g) * d, n[1] + Math.sin(g) * d, n[0] + Math.cos(g + .8) * d, n[1] + Math.sin(g + .8) * d] } else { const e = edges[Math.floor(R() * edges.length)]; A = [...e[0], ...e[1]] }
    const o = i * 8, x = dv.getUint16(o, true) / 60 / 1073, y = dv.getUint16(o + 2, true) / 40 / 1465;
    D.set([...A, box.x + x * box.w, box.y + y * box.h, u8[o + 4] / 255, u8[o + 5] / 255, u8[o + 6] / 255, R(), R(), R(), 0], i * 13);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, D, gl.STATIC_DRAW);
  [['a', 4, 0], ['b', 2, 4], ['c', 3, 6], ['r', 4, 9]].forEach(([n, k, o]) => { const l = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, 52, o * 4) });
  gl.uniform2f(U.res, W, H); gl.uniform1f(U.dpr, q);
};
const drawGL = (t, m, burst, al, ln) => { gl.uniform1f(U.t, t); gl.uniform1f(U.m, m); gl.uniform1f(U.burst, burst); gl.uniform1f(U.al, al); gl.uniform1f(U.lens, ln); gl.uniform2f(U.lp, lx, ly); gl.uniform1f(U.lr, ln ? lens : 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N) };
const settle = () => { playing = false; if (gl) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT) } T = 99; hero.classList.remove('play'); flood.style.setProperty('--r', '150%'); me.style.opacity = ''; me.style.scale = ''; letters.forEach(l => l.style.opacity = ''); nav() };
const play = () => { if (calm || !gl) return settle(); scrollTo({ top: 0, behavior: 'instant' }); place(); playing = true; T = 0; hero.classList.add('play'); flood.style.setProperty('--r', '0%'); letters.forEach(l => l.style.opacity = 0); wd = letters.map(() => 50); setW(); me.style.opacity = 0; nav() };
const film = (dt, now) => {
  T += dt; const m = clamp((T - 1.9) / 1.7), fl = clamp((T - 3.9) / 1.0), ph = clamp((T - 3.95) / .55);
  drawGL(now, m, clamp((T - 4.2) / 1.3), clamp(T / .7) * (1 - clamp((T - 4.35) / .9)), 0);
  flood.style.setProperty('--r', ease(fl) * 130 + '%'); me.style.opacity = ph; me.style.scale = 1 + .04 * (1 - out(ph));
  letters.forEach((l, i) => { const k = clamp((T - 4.05 - Math.abs(i - 2.6) * .07) / .8); l.style.opacity = k > 0 ? 1 : 0; const b = 1 + 1.9 * (k - 1) ** 3 + .9 * (k - 1) ** 2; wd[i] = mix(50, BASE, b) }); setW();
  if (T > 4.5) nav(true); if (T > 4.9) hero.classList.remove('play'); if (T > 5.6) settle();
};
const nav = lit => { const y = scrollY, n = $('nav'), big = innerWidth > 860; n.classList.toggle('s', y > hero.offsetHeight - 70); n.style.setProperty('--nc', playing && !lit ? '#fff' : '#12153a') };
$('again').onclick = play; $('skip').onclick = settle;
for (const e of ['wheel', 'touchmove']) addEventListener(e, () => { if (playing && T > .4) settle() }, { passive: true }); addEventListener('keydown', e => { if (playing && !['Tab', 'Shift'].includes(e.key)) settle() });
hero.addEventListener('pointermove', e => { if (playing || e.pointerType === 'touch') return; const r = me.getBoundingClientRect(), h = hero.getBoundingClientRect(); px = e.clientX; if (!calm) { me.style.setProperty('--mx', (e.clientX / innerWidth - .5) * -14 + 'px'); me.style.setProperty('--my', Math.max(0, (e.clientY / innerHeight - .5) * 10) + 'px') }
  const inside = e.clientX > r.left + r.width * .12 && e.clientX < r.right - r.width * .12 && e.clientY > r.top + 20 && e.clientY < r.bottom; lensT = inside ? Math.min(78, r.width * .17) : 0; lx = e.clientX - h.left; ly = e.clientY - h.top; me.style.setProperty('--lx', e.clientX - r.left + 'px'); me.style.setProperty('--ly', e.clientY - r.top + 'px') });
hero.addEventListener('pointerleave', () => { px = -1; lensT = 0 });
let heroOn = true; onScreen(hero, v => heroOn = v);

/* ---------------- headings stretch as they arrive; project shots scroll inside their frame ---------------- */
const heads = [...document.querySelectorAll('.k')], pjs = [...document.querySelectorAll('.pj')], mail = document.querySelector('.mail');
// fix each heading's line breaks at full width, so stretching never reflows the page
const lockLines = () => { for (const h of heads) { const t = h.dataset.t ??= h.textContent; h.style.fontStretch = '112%'; h.innerHTML = t.split(' ').map(w => `<i style="font-style:normal">${esc(w)}</i>`).join(' '); h.style.textWrap = 'balance'; const L = []; let y = null; for (const w of [...h.children]) { if (y === null || w.offsetTop > y + 4) { L.push([]); y = w.offsetTop } L.at(-1).push(w.textContent) } h.innerHTML = L.map(l => `<span>${esc(l.join(' '))} </span>`).join('') } };
const scrollFx = () => {
  nav(); if (calm) return; const vh = innerHeight;
  for (const h of heads) { const r = h.getBoundingClientRect(); if (r.top < vh * 1.1 && r.bottom > -60) h.style.fontStretch = mix(62, 112, ease(clamp((vh - r.top) / (vh * .55)))).toFixed(1) + '%' }
  for (const p of pjs) { const r = p.getBoundingClientRect(); if (r.top > vh || r.bottom < 0) continue; const f = p.querySelector('.fr'), i = f.firstElementChild, k = clamp((vh * .55 - r.top) / (r.height + vh * .1)); i.style.setProperty('--ty', -Math.max(0, i.offsetHeight - f.clientHeight) * ease(k) + 'px') }
  const r = mail.getBoundingClientRect(); if (r.top < vh) mail.style.fontStretch = mix(50, 78, ease(clamp((vh - r.top) / (vh * .5)))) + '%';
};
addEventListener('scroll', scrollFx, { passive: true });
if (matchMedia('(hover:hover)').matches && !calm) for (const p of pjs) { const f = p.querySelector('.fr'); p.onpointermove = e => { const r = f.getBoundingClientRect(); f.style.setProperty('--ry', clamp((e.clientX - r.left) / r.width - .5, -.6, .6) * 9 + 'deg'); f.style.setProperty('--rx', -clamp((e.clientY - r.top) / r.height - .5, -.6, .6) * 7 + 'deg'); f.style.setProperty('--sc', 1.02) }; p.onpointerleave = () => { for (const v of ['--ry', '--rx', '--sc']) f.style.removeProperty(v) } }

/* ---------------- AI: a small naive Bayes router, drawn as its own evidence ---------------- */
const TEAM = { Refunds: 'refund money back return charged twice wrong amount cancel order payment failed refund please invoice billing', Delivery: 'parcel late delivery where is my order shipping courier delayed tracking not arrived address package lost', Support: 'app not working error crash login password broken bug screen help cannot open slow website down', Sales: 'price quote buy demo plan discount how much cost interested new website want to order bulk hire' };
const stop = new Set('my is and i a the to it in of me want please am are was has have for on you your with this that'.split(' ')), tn = Object.keys(TEAM), cnt = {}, tot = {}, voc = new Set();
for (const t of tn) { cnt[t] = {}; tot[t] = 0; for (const w of TEAM[t].split(' ')) if (!stop.has(w)) { cnt[t][w] = (cnt[t][w] || 0) + 1; tot[t]++; voc.add(w) } }
const route = () => {
  const ws = [...new Set($('msg').value.toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter(w => w && !stop.has(w)))].slice(0, 6), s = $('net'), W = s.clientWidth || 400, H = 270;
  const near = w => voc.has(w) ? w : w.length > 3 ? [...voc].find(v => v.length > 3 && (v.startsWith(w) || w.startsWith(v))) : null, P = (w, t) => ((cnt[t][w] || 0) + .25) / (tot[t] + .25 * voc.size);
  const sc = tn.map(t => ws.reduce((a, w) => { const k = near(w); return k ? a + Math.log(P(k, t)) : a }, 0)), mx = Math.max(...sc), z = sc.map(x => Math.exp(x - mx)), sum = z.reduce((a, b) => a + b), p = z.map(x => x / sum), known = ws.some(near), best = p.indexOf(Math.max(...p));
  const y = (i, n) => H * (i + .5) / n, x0 = Math.min(120, W * .29), x1 = W - Math.min(150, W * .4); let o = '';
  ws.forEach((w, i) => { const k = near(w), q = k ? tn.map(t => P(k, t)) : [0, 0, 0, 0], m = q.reduce((a, b) => a + b) || 1; q.forEach((v, j) => { const e = v / m; o += `<path d="M${x0} ${y(i, ws.length)}C${(x0 + x1) / 2} ${y(i, ws.length)} ${(x0 + x1) / 2} ${y(j, 4)} ${x1} ${y(j, 4)}" fill="none" stroke="${known && j === best && e > .3 ? '#db310a' : '#12153a'}" stroke-opacity="${.12 + e * .8}" stroke-width="${.8 + e * 9}"/>` }); o += `<text x="${x0 - 10}" y="${y(i, ws.length) + 6}" text-anchor="end" font-size="17" font-weight="600" fill="#12153a" opacity="${k ? 1 : .45}">${esc(w.slice(0, 12))}</text>` });
  tn.forEach((t, j) => { const v = known ? p[j] : .25, b = known && j === best; o += `<circle cx="${x1}" cy="${y(j, 4)}" r="${7 + v * 16}" fill="${b ? '#db310a' : '#12153a'}"/><text x="${x1 + 30}" y="${y(j, 4)}" font-size="18" font-weight="700" fill="#12153a">${t}</text><text x="${x1 + 30}" y="${y(j, 4) + 20}" font-size="15" fill="#12153a">${known ? Math.round(v * 100) + '%' : 'not sure'}</text>` }); s.innerHTML = o;
};
$('msg').oninput = route;

/* ---------------- CRM board ---------------- */
const crm = $('crm'), LN = [['Gym chatbot', 'Asked for a price'], ['Clinic website', 'Booked a call'], ['Bakery ads', 'Filled the form'], ['Store dashboard', 'Asked for a demo'], ['Tuition CRM', 'Replied to email'], ['Travel videos', 'Clicked the ad'], ['Salon booking', 'Called today'], ['Farm shop site', 'Filled the form']];
let leads = [], li = 0; const colL = i => `calc((100% + 10px) / 3 * ${i} + 8px)`;
const board = () => { const c = [0, 0, 0]; for (const l of leads) { l.e.style.left = colL(l.s); l.e.style.top = 48 + c[l.s]++ * (crm.clientWidth < 420 ? 66 : 78) + 'px'; l.e.classList.toggle('won', l.s === 2) } [...crm.children].slice(0, 3).forEach((d, i) => d.lastElementChild.textContent = c[i]) };
const addLead = s => { const [n, w] = LN[li++ % LN.length], e = document.createElement('div'); e.className = 'lead'; e.innerHTML = `${n}<i>${w}</i>`; e.style.left = colL(0); e.style.top = '-30px'; crm.append(e); leads.unshift({ e, s }); e.offsetWidth; const same = leads.filter(l => l.s === s); if (same.length > 3) { const d = same.at(-1); leads.splice(leads.indexOf(d), 1); d.e.style.opacity = 0; setTimeout(() => d.e.remove(), 500) } board() };
[2, 2, 1, 1, 0, 0].forEach(addLead); $('lead').onclick = () => addLead(0);
let crmOn = false, ct = 0; onScreen(crm, v => crmOn = v);
const crmTick = () => { const n = leads.filter(l => l.s < 2); if (Math.random() < .35 || !n.length) return addLead(0); const l = n[n.length - 1 - Math.floor(Math.random() * Math.min(2, n.length))]; l.s++; const f = leads.filter(x => x.s === l.s); if (f.length > 3) { const d = f.find(x => x !== l && f.indexOf(x) === f.length - 1) || f.find(x => x !== l); leads.splice(leads.indexOf(d), 1); d.e.style.opacity = 0; setTimeout(() => d.e.remove(), 500) } leads.splice(leads.indexOf(l), 1); leads.unshift(l); board() };

/* ---------------- responsive sample and ad funnel ---------------- */
const wide = () => { $('site').style.width = mix(230, $('site').parentElement.clientWidth - 40, $('wd').value / 100) + 'px' }; $('wd').oninput = wide;
let fun = [], fc, fOn = false; const fmt = n => Math.round(n).toLocaleString('en-IN'); onScreen($('fun'), v => fOn = v);
const drawFun = dt => {
  if (!fc) fc = fitCanvas($('fun')); const [g, W, H] = fc, b = +$('bud').value, V = b / 150 * 1000, C = V * .015, L = C * .05, xs = [W * .02, W * .4, W * .74, W * .99], hs = [H * .8, H * .36, H * .15], my = H * .44; g.clearRect(0, 0, W, H); $('budv').textContent = '₹' + fmt(b);
  ['#d9ccff', '#8f7be0', '#db310a'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); const a = hs[i], z = i < 2 ? hs[i + 1] : hs[2]; g.moveTo(xs[i], my - a / 2); g.bezierCurveTo(mix(xs[i], xs[i + 1], .5), my - a / 2, mix(xs[i], xs[i + 1], .5), my - z / 2, xs[i + 1], my - z / 2); g.lineTo(xs[i + 1], my + z / 2); g.bezierCurveTo(mix(xs[i], xs[i + 1], .5), my + z / 2, mix(xs[i], xs[i + 1], .5), my + a / 2, xs[i], my + a / 2); g.fill() });
  const want = 30 + b / 100000 * 200; while (fun.length < want) fun.push({ x: Math.random(), u: Math.random() - .5, v: .06 + Math.random() * .08, d: Math.random() }); fun.length = Math.min(fun.length, Math.ceil(want));
  g.fillStyle = '#12153a'; for (const p of fun) { p.x += p.v * dt; if (p.x > 1) { p.x = 0; p.u = Math.random() - .5; p.d = Math.random() } const X = mix(xs[0], xs[3], p.x), i = X < xs[1] ? 0 : X < xs[2] ? 1 : 2; if ((i > 0 && p.d < .5) || (i > 1 && p.d < .75)) continue; const h = mix(hs[i], i < 2 ? hs[i + 1] : hs[2], ease((X - xs[i]) / (xs[i + 1] - xs[i]))); if (i === 2) g.fillStyle = '#fff'; g.beginPath(); g.arc(X, my + p.u * h * .86, 2.4, 0, 7); g.fill(); g.fillStyle = '#12153a' }
  [[V, 'see it'], [C, 'click'], [L, L < 1.5 ? 'lead' : 'leads']].forEach(([n, l], i) => { g.fillStyle = '#12153a'; g.font = `800 ${W < 420 ? 17 : 23}px ${FONT}`; g.fillText(fmt(n), xs[i], H - 24); g.font = '600 16px Ins, sans-serif'; g.fillText(l, xs[i], H - 4) });
}; $('bud').oninput = () => drawFun(0);

/* ---------------- editing studio ---------------- */
const ED = [['Beat cuts', 'Every cut lands on the beat, with a small punch-in to carry the energy. Good for reels and product drops.'], ['Moving captions', 'Words appear as they are spoken, so the video works with the sound off.'], ['Speed ramps', 'Fast into the moment, slow through it, fast out again.'], ['Colour grading', 'One look across every shot. Drag the timeline and the grade wipes across.'], ['AI visuals and prompting', 'A clear prompt first, then the edit. I use AI for shots that would be costly to film.']];
$('tabs').innerHTML = ED.map((e, i) => `<button aria-pressed="${!i}" data-i="${i}">${e[0]}<span>${e[1]}</span></button>`).join('');
let ei = 0, et = 0, eon = true, eVis = false; const LEN = 8, sc = $('scr'), G = sc.getContext('2d'), track = $('track'); let tk = null;
const X = 540, Y = 960, rr = (x, y, w, h, r, c) => { G.fillStyle = c; G.beginPath(); G.roundRect(x, y, w, h, r); G.fill() }, ell = (x, y, a, b, c) => { G.fillStyle = c; G.beginPath(); G.ellipse(x, y, a, b, 0, 0, 7); G.fill() }, sky = (a, b, h = Y) => { const g = G.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); G.fillStyle = g; G.fillRect(-60, -60, X + 120, Y + 120) };
const SHOT = [
  t => { sky('#f7b267', '#f4845f'); G.fillStyle = '#6b2b1c'; G.fillRect(-60, 690, 700, 400); G.fillStyle = '#8a3b26'; G.fillRect(-60, 690, 700, 26); ell(270, 742, 190, 34, '#4d1c12'); const pour = clamp(t / 2.2); G.fillStyle = '#7a3f1d'; G.fillRect(262, 210, 16, 330 + 60 * pour); rr(170, 90, 200, 130, [10, 10, 60, 60], '#c7ced9'); G.fillStyle = '#929bad'; G.beginPath(); G.moveTo(290, 90); G.lineTo(370, 90); G.lineTo(355, 190); G.lineTo(300, 218); G.fill(); G.fillStyle = '#dfe4ec'; G.beginPath(); G.moveTo(160, 470); G.lineTo(380, 470); G.lineTo(352, 740); G.lineTo(188, 740); G.fill(); G.fillStyle = '#a9b1c2'; G.beginPath(); G.moveTo(285, 470); G.lineTo(380, 470); G.lineTo(352, 740); G.lineTo(285, 740); G.fill(); ell(270, 470, 110, 24, '#f3f5f9'); ell(270, 473, 98, 19, '#5a2c14'); ell(270, 471, 80 * pour + 8, 14 * pour + 2, '#e2b07a'); G.strokeStyle = '#ffffffaa'; G.lineWidth = 9; G.lineCap = 'round'; for (const k of [-1, 0, 1]) { G.beginPath(); for (let i = 0; i < 20; i++) { const yy = 430 - i * 9; G.lineTo(390 + k * 40 + Math.sin(i * .5 + t * 3 + k) * 13, yy - 40) } G.stroke() } },
  t => { sky('#5bc4ef', '#ffe6b5', 620); ell(420, 210, 62, 62, '#fff3c4'); G.fillStyle = '#d96a8a'; G.fillRect(-60, 330, 250, 330); G.fillStyle = '#ffd98a'; G.fillRect(190, 270, 190, 390); G.fillStyle = '#4fa8a0'; G.fillRect(380, 360, 260, 300); G.fillStyle = '#00000022'; G.fillRect(330, 270, 50, 390); G.fillRect(150, 330, 40, 330); for (let i = 0; i < 9; i++) rr([20, 90, 215, 280, 410, 480][i % 6], 390 + (i / 6 | 0) * 100 + (i % 3) * 8, 38, 56, 3, '#274b6b'); G.fillStyle = '#3a3d4b'; G.fillRect(-60, 650, 700, 400); G.fillStyle = '#ffffffaa'; for (let i = -1; i < 5; i++) G.fillRect(((i * 200 - t * 520) % 800 + 800) % 800 - 160, 850, 110, 12); const b = Math.sin(t * 22) * 3; G.save(); G.translate(270, 770 + b); G.fillStyle = '#0003'; G.fillRect(-170, 62, 350, 14); rr(-160, -30, 320, 84, [14, 34, 16, 16], '#1c7a4a'); rr(-150, -170, 270, 40, [30, 50, 6, 6], '#ffcb2e'); G.fillStyle = '#ffcb2e'; G.fillRect(-150, -140, 14, 120); G.beginPath(); G.moveTo(92, -140); G.lineTo(120, -140); G.lineTo(150, -28); G.lineTo(134, -28); G.fill(); G.fillStyle = '#bfe6f5'; G.beginPath(); G.moveTo(60, -130); G.lineTo(96, -130); G.lineTo(126, -34); G.lineTo(60, -34); G.fill(); G.fillStyle = '#2b2f3f'; G.fillRect(-120, -80, 90, 56); ell(40, -92, 26, 28, '#a9683f'); G.fillStyle = '#1a1420'; G.beginPath(); G.arc(40, -98, 28, Math.PI, 0); G.fill(); rr(12, -64, 58, 50, 14, '#d8a24a'); for (const k of [-96, 112]) { ell(k, 56, 34, 34, '#15171f'); ell(k, 56, 15, 15, '#cfd4de') } ell(152, 4, 11, 11, '#fff6c9'); G.restore() },
  t => { sky('#ff9a6b', '#ffd9a0', 560); ell(270, 470, 90, 90, '#fff0c2'); G.fillStyle = '#1f7f9c'; G.fillRect(-60, 480, 700, 500); for (let j = 0; j < 9; j++) { G.strokeStyle = j < 4 ? '#ffd9a0' : '#5cb8c9'; G.globalAlpha = .75; G.lineWidth = 4 + j; G.beginPath(); for (let i = -2; i <= 28; i++) G.lineTo(i * 22, 505 + j * 40 + Math.sin(i * .7 + t * (1.6 + j * .15) + j * 2) * (3 + j)); G.stroke() } G.globalAlpha = 1; G.fillStyle = '#5a3a2e'; G.beginPath(); G.moveTo(290, 990); G.quadraticCurveTo(360, 720, 620, 700); G.lineTo(620, 990); G.fill(); G.fillStyle = '#fff'; G.beginPath(); G.moveTo(428, 330); G.lineTo(486, 330); G.lineTo(508, 730); G.lineTo(406, 730); G.fill(); G.fillStyle = '#db310a'; [[400, 460], [540, 610]].forEach(([a, b]) => { const f = y => (y - 330) / 400 * 22; G.beginPath(); G.moveTo(428 - f(a), a); G.lineTo(486 + f(a), a); G.lineTo(486 + f(b), b); G.lineTo(428 - f(b), b); G.fill() }); G.fillStyle = '#0002'; G.beginPath(); G.moveTo(466, 330); G.lineTo(486, 330); G.lineTo(508, 730); G.lineTo(474, 730); G.fill(); rr(424, 262, 66, 68, 6, '#2a2438'); rr(434, 274, 46, 44, 4, '#ffe9a0'); G.fillStyle = '#db310a'; G.beginPath(); G.moveTo(418, 264); G.lineTo(457, 222); G.lineTo(496, 264); G.fill(); const a = -2.7 + Math.sin(t * .8) * .35; G.fillStyle = '#fff2b855'; G.beginPath(); G.moveTo(457, 296); G.lineTo(457 + Math.cos(a - .1) * 600, 296 - Math.sin(-a + .1) * 600 * -.4 - 60); G.lineTo(457 + Math.cos(a + .1) * 600, 296 - 200); G.fill() },
  t => { sky('#161a4a', '#7b3f8f', 700); for (let i = 0; i < 26; i++) ell((i * 97) % 540, (i * 53) % 360, 2, 2, '#ffffffaa'); ell(120, 170, 46, 46, '#fff4d6'); for (let l = 0; l < 2; l++) { let x = -40 - ((t * (l ? 90 : 30)) % 140); for (let i = 0; i < 9; i++) { const h = [360, 520, 300, 450, 250][(i + l * 2) % 5] * (l ? .72 : 1), w = 100; G.fillStyle = l ? '#12153a' : '#3a2a6b'; G.fillRect(x, 960 - h - 60, w, h + 80); for (let a = 0; a < 3; a++) for (let b = 0; b < h / 46 - 1; b++) if ((i * 7 + a * 3 + b * 5 + l) % 3) { G.fillStyle = l ? '#ffcf70' : '#c98fe0'; G.fillRect(x + 16 + a * 26, 960 - h - 36 + b * 44, 15, 20) } x += w + (l ? 18 : 10) } } G.fillStyle = '#0b0d28'; G.fillRect(-60, 890, 700, 100); for (let i = 0; i < 5; i++) { const x = ((i * 150 + t * 420) % 760) - 100; G.fillStyle = '#ff5a36'; G.fillRect(x, 920, 90, 5); G.fillStyle = '#fff2c0'; G.fillRect(540 - x, 940, 90, 5) } }];
const words = 'Good coffee needs no caption but your video does'.split(' ');
const frame = (i, t, z = 1, dx = 0) => { G.save(); G.beginPath(); G.rect(0, 0, X, Y); G.clip(); G.translate(X / 2 + dx, Y / 2); G.scale(z, z); G.translate(-X / 2, -Y / 2); SHOT[i](t); G.restore() };
const ramp = t => { const f = u => u < .32 ? u / .32 * .42 : u < .72 ? .42 + (u - .32) / .4 * .12 : .54 + (u - .72) / .28 * .46; return f((t % 4) / 4) * 4 };
let noise = null; const drawEd = () => {
  const t = et; G.setTransform(1, 0, 0, 1, 0, 0); G.filter = 'none';
  if (ei === 0) { const b = Math.floor(t * 2), f = t * 2 - b, z = 1.03 + .16 * (1 - out(clamp(f * 2.2))); frame([0, 1, 2, 3, 1, 0, 3, 2][b % 8], t * .8 + b * .3, z); if (f < .12) { G.fillStyle = `rgba(255,255,255,${.7 * (1 - f / .12)})`; G.fillRect(0, 0, X, Y) } }
  if (ei === 1) { frame(0, t * .5, 1.02 + t * .008); const k = Math.min(words.length - 1, Math.floor(t / LEN * words.length)), s = Math.floor(k / 3) * 3; G.textAlign = 'center'; words.slice(s, s + 3).forEach((w, j) => { const on = s + j === k; if (s + j > k) return; const age = clamp((t - (s + j) / words.length * LEN) * 6), z = mix(.6, 1, 1 + 2.7 * (age - 1) ** 3 + 1.7 * (age - 1) ** 2); G.save(); G.translate(X / 2, 610 + j * 92); G.scale(z, z); G.font = `900 78px ${FONT}`; const w0 = G.measureText(w).width + 44; if (on) rr(-w0 / 2, -72, w0, 90, 8, '#db310a'); G.fillStyle = '#fff'; if (!on) { G.strokeStyle = '#12153a'; G.lineWidth = 14; G.lineJoin = 'round'; G.strokeText(w, 0, 0) } G.fillText(w, 0, 0); G.restore() }); G.textAlign = 'left' }
  if (ei === 2) { const p = ramp(t), u = (t % 4) / 4, fast = u < .32 || u > .72; if (fast) { for (let k = 0; k < 4; k++) { G.globalAlpha = 1 / (k + 1); frame(1, p - k * .035, 1.06 + k * .02) } G.globalAlpha = 1 } else frame(1, p, 1.22); const v = fast ? '3x' : '0.3x'; rr(30, 40, 150, 70, 8, '#12153acc'); G.fillStyle = '#fff'; G.font = `900 40px ${FONT}`; G.fillText(v, 52, 89) }
  if (ei === 3) { const s = t < 4 ? 2 : 3, w = X * ease(clamp((t % 4) / 3)); frame(s, t); G.save(); G.globalCompositeOperation = 'saturation'; G.globalAlpha = .72; G.fillStyle = '#808080'; G.fillRect(w, 0, X - w, Y); G.globalCompositeOperation = 'source-over'; G.globalAlpha = .22; G.fillStyle = '#c4c8d0'; G.fillRect(w, 0, X - w, Y); G.globalAlpha = .34; G.globalCompositeOperation = 'soft-light'; G.fillStyle = '#ff8a3c'; G.fillRect(0, 0, w, Y * .55); G.fillStyle = '#0a7f9c'; G.fillRect(0, Y * .55, w, Y * .45); G.restore(); G.fillStyle = '#fff'; G.fillRect(w - 3, 0, 6, Y); G.font = '700 28px Ins, sans-serif'; if (w > 150) G.fillText('Graded', 28, 60); if (w < X - 150) G.fillText('Original', X - 140, 60) }
  if (ei === 4) { const pr = 'A lighthouse at sunset, calm sea, warm low sun, painted poster style, vertical 9:16', k = clamp((t - 2.6) / 3.6); frame(2, t); if (k < 1) { const q = Math.max(1, Math.round(64 * (1 - ease(k)))); noise ??= document.createElement('canvas'); const w = Math.max(6, Math.round(X / q)), h = Math.max(10, Math.round(Y / q)); noise.width = w; noise.height = h; const n = noise.getContext('2d'); n.drawImage(sc, 0, 0, w, h); G.imageSmoothingEnabled = false; G.drawImage(noise, 0, 0, w, h, 0, 0, X, Y); G.imageSmoothingEnabled = true; const a = (1 - k) ** 1.5; if (a > .02) { G.globalAlpha = a; for (let y = 0; y < Y; y += 30) for (let x = 0; x < X; x += 30) { const v = Math.sin(x * 12.9 + y * 78.2 + Math.floor(t * 12) * 3.1) * 43758.5; const r = v - Math.floor(v); G.fillStyle = r < .33 ? '#12153a' : r < .6 ? '#d9ccff' : r < .8 ? '#db310a' : '#fff'; G.fillRect(x, y, 30, 30) } G.globalAlpha = 1 } } rr(24, 24, X - 48, 206, 12, '#12153af2'); G.fillStyle = '#fff'; G.font = '600 29px Ins, sans-serif'; const tx = pr.slice(0, Math.floor(t / 2.4 * pr.length)); let ln = '', y = 72; for (const w of tx.split(' ')) { if (G.measureText(ln + w).width > X - 110) { G.fillText(ln, 50, y); y += 40; ln = '' } ln += w + ' ' } G.fillText(ln, 50, y); if (tx.length < pr.length && t % .6 < .4) G.fillRect(52 + G.measureText(ln).width, y - 24, 4, 30) }
};
const drawTrack = () => {
  if (!tk) tk = fitCanvas(track); const [g, W, H] = tk, x = t => t / LEN * (W - 8) + 4, sm = W < 520; g.clearRect(0, 0, W, H); g.font = `600 ${sm ? 13 : 15}px Ins, sans-serif`; g.textBaseline = 'middle';
  const clip = (a, b, y, h, c, s, k = '#fff') => { g.fillStyle = c; g.beginPath(); g.roundRect(x(a) + 1, y, x(b) - x(a) - 2, h, 4); g.fill(); if (s && g.measureText(s).width < x(b) - x(a) - 16) { g.fillStyle = k; g.fillText(s, x(a) + 9, y + h / 2 + 1) } };
  g.fillStyle = '#c5c8ea'; for (let s = 0; s <= LEN; s++) { g.fillRect(x(s), 0, 1.5, 7); if (s < LEN) g.fillText(s + 's', x(s) + 5, 7) }
  const nm = ['Coffee', 'Street', 'Sea', 'City'];
  if (ei === 0) for (let b = 0; b < 16; b++) { const s = [0, 1, 2, 3, 1, 0, 3, 2][b % 8]; clip(b / 2, b / 2 + .5, 22, 38, ['#a4552e', '#2b8f7a', '#1f7f9c', '#6a4bb0'][s], sm ? '' : nm[s]) }
  if (ei === 1) { clip(0, 8, 22, 38, '#a4552e', 'Coffee'); words.forEach((w, i) => clip(i / words.length * LEN, (i + 1) / words.length * LEN, 66, 26, '#db310a', w)) }
  if (ei === 2) { clip(0, 4, 22, 38, '#2b8f7a', 'Street'); clip(4, 8, 22, 38, '#2b8f7a', 'Street'); g.strokeStyle = '#ff8a66'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 160; i++) { const u = (i / 20 % 4) / 4, f = 1 / (1 + Math.exp((u - .32) * 60)) + 1 / (1 + Math.exp((.72 - u) * 60)); g.lineTo(x(i / 20), 92 - f * 24) } g.stroke() }
  if (ei === 3) { clip(0, 4, 22, 38, '#1f7f9c', 'Sea'); clip(4, 8, 22, 38, '#6a4bb0', 'City'); clip(0, 8, 66, 26, '#d9ccff', 'Warm highlights, teal shadows', '#12153a') }
  if (ei === 4) { clip(0, 2.6, 22, 38, '#db310a', 'Write prompt'); clip(2.6, 6.2, 22, 38, '#d9ccff', 'Generate', '#12153a'); clip(6.2, 8, 22, 38, '#1f7f9c', 'Final shot') }
  g.fillStyle = '#8b90d0'; const n = Math.floor(W / 5); for (let i = 0; i < n; i++) { const s = i / n * LEN, b = (s * 2) % 1, a = (.25 + .75 * Math.exp(-b * 5)) * (.55 + .45 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .37))); g.fillRect(4 + i * 5, 121 - a * 22, 3, a * 44) }
  g.fillStyle = '#fff'; g.fillRect(x(et) - 1.5, 0, 3, H); g.beginPath(); g.moveTo(x(et) - 8, 0); g.lineTo(x(et) + 8, 0); g.lineTo(x(et), 12); g.fill(); track.setAttribute('aria-valuenow', et.toFixed(1)); track.setAttribute('aria-valuetext', et.toFixed(1) + ' seconds');
};
const redraw = () => { drawEd(); drawTrack() };
$('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; ei = +b.dataset.i; et = calm ? [0.3, 5, 2, 2, 7][ei] : 0; [...$('tabs').children].forEach(x => x.setAttribute('aria-pressed', x === b)); redraw() };
const pause = v => { eon = v; $('pp').textContent = v ? 'Pause' : 'Play' }; $('pp').onclick = () => pause(!eon);
const seek = e => { const r = track.getBoundingClientRect(); et = clamp((e.clientX - r.left - 4) / (r.width - 8)) * (LEN - .01); redraw() }; let drag = false;
track.onpointerdown = e => { drag = true; track.setPointerCapture(e.pointerId); pause(false); seek(e) }; track.onpointermove = e => drag && seek(e); track.onpointerup = track.onpointercancel = () => drag = false;
track.onkeydown = e => { const d = { ArrowRight: .1, ArrowLeft: -.1, PageUp: 1, PageDown: -1 }[e.key]; if (d) { e.preventDefault(); pause(false); et = clamp(et + d, 0, LEN - .01); redraw() } };
onScreen($('editing'), v => eVis = v);

/* ---------------- lists ---------------- */
$('cert').innerHTML = [['Agentforce', 'Salesforce', 2025], ['Introduction to Modern AI', 'Ideathon', 2026], ['Introduction to Data Science', 'Ideathon', 2026], ['Python Essentials 1', 'Ideathon', 2026], ['Relational to Document Model', 'MongoDB', 2025], ['Web Development Bootcamp', 'Udemy', 2025], ['Introduction to Internet of Things', 'NPTEL', 2025], ['Introduction to Networks', 'Cisco', 2024]].map(c => `<div class="r" style="padding:10px 0"><span>${c[2]}</span><b style="font-size:18px">${c[0]}</b>${c[1]}</div>`).join('');
$('skills').innerHTML = '<h3 style="font-size:clamp(25px,2.8vw,36px);margin-bottom:18px">What I work with</h3>' + [['AI and ML', 'Machine learning, deep learning, LLMs, Scikit-learn, TensorFlow, Pandas, NumPy'], ['CRM and cloud', 'Salesforce, Agentforce, AWS'], ['Web', 'React, Node.js, Express, REST APIs, HTML, CSS'], ['Languages', 'Python, Java, C, JavaScript'], ['Data', 'MySQL, MongoDB'], ['Marketing', 'Digital marketing, campaigns, landing pages'], ['Editing', 'CapCut, AI editing, prompting'], ['Tools', 'Git, GitHub, VS Code, Postman, Jupyter Notebook']].map(s => `<div class="sk"><b>${s[0]}</b><p>${s[1]}</p></div>`).join('');

/* ---------------- contact ---------------- */
const MAIL = 'suhasmohan2404@gmail.com', KEY = 'suhas-draft', TOP = ['AI feature', 'Web app', 'Salesforce CRM', 'Digital marketing', 'Video editing'];
$('ch').innerHTML = TOP.map((t, i) => `<label><input type="checkbox" id="c${i}" value="${t}">${t}</label>`).join('');
const letter = () => { const s = TOP.filter((_, i) => $('c' + i).checked), n = $('cn').value.trim(), d = $('cd').value.trim(), m = $('cm').value.trim(); return { sub: `${s.length ? s.join(', ') : 'New'} project${n ? ' for ' + n : ''}`, body: `Hi Suhas,\n\n${m || 'I have a project I would like to talk about.'}\n${s.length ? `\nWhat I need: ${s.join(', ')}` : ''}${d ? `\nWhen: ${d}` : ''}\n\n${n || ''}`.trim() } };
const sync = () => { const l = letter(), e = encodeURIComponent; $('gm').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}&su=${e(l.sub)}&body=${e(l.body)}`; $('ml').href = `mailto:${MAIL}?subject=${e(l.sub)}&body=${e(l.body)}`; try { sessionStorage.setItem(KEY, JSON.stringify([TOP.map((_, i) => $('c' + i).checked), $('cn').value, $('cd').value, $('cm').value])) } catch { } };
try { const d = JSON.parse(sessionStorage.getItem(KEY)); if (d) { d[0].forEach((v, i) => $('c' + i).checked = v);[$('cn').value, $('cd').value, $('cm').value] = d.slice(1) } } catch { }
$('cf').oninput = sync; $('cf').onsubmit = e => { e.preventDefault(); $('gm').click() }; sync();
const copy = async (t, el, ok) => { const o = el.textContent; try { await navigator.clipboard.writeText(t); el.textContent = ok } catch { el.textContent = 'Copying is blocked here' } setTimeout(() => el.textContent = o, 2400) };
$('cpm').onclick = e => copy(MAIL, e.currentTarget, 'Copied address'); $('cpx').onclick = e => { const l = letter(); copy(`To: ${MAIL}\nSubject: ${l.sub}\n\n${l.body}`, e.currentTarget, 'Copied message') };

/* ---------------- one clock for everything ---------------- */
let last = 0; const loop = ms => {
  const dt = Math.min(.05, (ms - last) / 1000), now = ms / 1000; last = ms;
  if (heroOn) { if (playing) film(dt, now); else { nameGoal(now); wd = wd.map((w, i) => w + (goal[i] - w) * .09); setW(); const was = lens; lens += (lensT - lens) * .16; if (lens < .5) lens = 0; if (gl && (lens || was)) { me.style.setProperty('--lr', lens + 'px'); drawGL(now, 1, 0, lens ? 1 : 0, 1) } } }
  if (crmOn && (ct += dt) > 1.5) { ct = 0; crmTick() } if (fOn) drawFun(dt); if (eVis && eon) { et = (et + dt) % LEN; redraw() }
  requestAnimationFrame(loop);
};
const start = () => { fitName(); lockLines(); try { initGL() } catch (e) { gl = null; console.warn(e) } place(); route(); wide(); drawFun(0); redraw(); scrollFx(); if (scrollY > 40 || location.hash) settle(); else play(); if (!calm) requestAnimationFrame(loop) };
let rw = innerWidth; addEventListener('resize', () => { if (rw === innerWidth) return; rw = innerWidth; if (playing) settle(); fitName(); lockLines(); place(); fc = tk = null; route(); wide(); board(); drawFun(0); redraw(); scrollFx() });
Promise.race([Promise.all([document.fonts.load('800 40px Any'), document.fonts.load('600 16px Ins'), me.decode().catch(() => { })]), new Promise(r => setTimeout(r, 2500))]).then(start);
window.__film = t => { T = t; playing = true };
window.__edit = (i, t) => { ei = i; et = t; pause(false); [...$('tabs').children].forEach((x, k) => x.setAttribute('aria-pressed', k === i)); redraw() };
}
