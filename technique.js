// Technique visuals: each entry is an animated scene, a "common mistake" version of it, tips and sources.
// drawTech paints one frame at u (0 to 1). techHits lists the notes for the sound button. Times are counted in slots.
const TECH = (() => {
  const GW = 'https://www.guitarworld.com/lessons/', JG = 'https://justinguitar.com/guitar-lessons/', JC = 'https://community.justinguitar.com/t/', PG = 'https://www.premierguitar.com/';
  const PEND = ['Guitar World: pendulum strumming', GW + 'beginner-lessons/pendulum-strumming'], FEN = ['Fender: how to strum', 'https://www.fender.com/articles/techniques/how-to-strum-beginner-guitar-tips'], JSM = ['JustinGuitar: strumming mechanics', JG + 'strumming-mechanics-b1-204'];
  const map = (sc, seq, fing) => ({ scene: 'map', kind: 'scale', sc, fing, btn: 'How to play it', clean: 'Four fingers', miss: 'One finger',
    keys: [['#a8ecd0', 'The finger playing now'], ['#d5dedd', 'Fingers waiting, close to the strings'], ['#ff9c63', 'Home notes']] });
  const scaleTips = first => ({ t: [first, 'Lift each finger only a little. A light touch keeps your fingers near the strings, so the next note is already close.', 'Pick down, up, down, up the whole way, including when you change strings.'],
    s: [['Premier Guitar: clean up your technique', PG + 'lessons/clean-up-your-technique'], ['Acoustic Life: one finger per fret', 'https://acousticlife.tv/?p=6149'], ['MusicRadar: speed in 3 steps', 'https://musicradar.com/news/speed-up-your-guitar-playing-in-3-steps']] });
  return {
    strum: { name: 'The steady strum', btn: 'How to strum', scene: 'pick', beats: 'D-D-D-D-', x: 3, clean: 'Hand keeps swinging', miss: 'Hand stops',
      keys: [['#ff9c63', 'The pick, and the strings it just hit'], ['#a8ecd0', 'The stroke happening now'], ['#d5dedd', 'Swinging back up, clear of the strings']],
      t: ['Swing down on the click and float back up between clicks. The way up is what sets up the next strum on time.', 'Stay loose. Hold the pick just firmly enough that it does not turn, and let everything else relax.', 'Teachers split on where the swing starts. Fender says a loose wrist, JustinGuitar says the forearm. Use whichever feels easy, and never lock your wrist.', 'Late to a chord? Strum the open strings and fix your fingers on the way. The hand never waits.'],
      s: [FEN, JSM, ['JustinGuitar: forcing the changes', JG + 'forcing-the-changes-bc-145']] },
    folk: { name: 'Down, down-up, up-down-up', btn: 'How to strum', scene: 'pick', beats: 'D-DU-UDU', x: 3, clean: 'Hand keeps swinging', miss: 'Hand stops',
      keys: [['#ff9c63', 'The pick, and the strings it just hit'], ['#a8ecd0', 'A stroke that hits'], ['#d5dedd', 'A ghost stroke: same swing, no strings']],
      t: ['Your hand goes down on every number and up on every "and". The pattern comes only from which strokes touch the strings.', 'The hard spot is beat 3. Swing down past the strings without hitting them, then catch the up.', 'On upstrokes, brush just the thinnest three or four strings.', 'Say it out loud first: "down, down-up, miss-up, down-up". Then mute the strings with your left hand and strum it.'],
      s: [PEND, ['Guitar Pro: strumming', 'https://www.guitar-pro.com/academy/l/49330-strumming'], ['Guitar Tricks forum', 'https://www.guitartricks.com/forum/t/57455']] },
    chug: { name: 'The palm mute', btn: 'How to palm mute', scene: 'pick', beats: 'DDDDDDDD', x: -.6, mute: true, clean: 'At the bridge', miss: 'Too far forward',
      keys: [['#a8ecd0', 'Where the side of your hand rests'], ['#ff9c63', 'The pick, and the string ringing']],
      t: ['Rest the fleshy side of your picking hand where the strings leave the bridge. Half on metal, half on string.', 'Let the bridge hold the weight of your hand. If you lean on the strings, the note chokes.', 'Hunt for the sweet spot a millimeter at a time. You want a thud that still has a pitch.', 'Keep the pick stroke short, from the wrist.'],
      s: [['Guitar World: palm muting', GW + 'techniques/palm-muting'], ['Guitar World: palm muted rhythm', GW + 'palm-muting-rhythm-guitar'], ['Premier Guitar: heavy metal rhythms', PG + 'lessons/rock/master-heavy-metal-rhythms']] },
    alt: { name: 'Down-up picking', btn: 'How to pick', scene: 'pick', beats: 'DUDUDUDU', x: 1, one: 3, clean: 'Small strokes', miss: 'Big strokes',
      keys: [['#ff9c63', 'The pick, and the string ringing'], ['#a8ecd0', 'The stroke happening now']],
      t: ['Stop the pick just past the string. The less it travels, the less it has to come back.', 'Down on the click, up in between. Never two the same way in a row.', 'Listen for the ups. They should be exactly as loud as the downs.', 'Mute the strings with your left hand for a minute so you can focus on the pick alone.'],
      s: [['MusicRadar: speed in 3 steps', 'https://musicradar.com/news/speed-up-your-guitar-playing-in-3-steps'], ['Premier Guitar: alternate picking', PG + 'articles/23477-cram-session-alternate-picking']] },
    arp: { name: 'Picking across strings', btn: 'How to cross strings', scene: 'pick', beats: 'DDDDDD', x: 2, path: [0, 3, 4, 5, 4, 3], clean: 'Stay close', miss: 'Bouncing away',
      keys: [['#ff9c63', 'The pick, and the strings still ringing'], ['#a8ecd0', 'The string being picked']],
      t: ['Land the pick near the next string as soon as you leave the last one. Get there early, then wait for the count.', 'Let the notes run together. Your left hand holds the chord the whole time.', 'The jump from low E to G skips two strings. Practice just that jump, slowly, until you can do it without looking.'],
      s: [['Premier Guitar: clean up your technique', PG + 'lessons/clean-up-your-technique'], ['JustinGuitar forum: Nothing Else Matters', JC + 'metallica-nothing-else-matters-intro/77465']] },
    seven: { name: 'Seven, in groups', btn: 'How to count it', scene: 'pick', beats: 'DDDDDDD', x: -.6, mute: true, group: [2, 2, 3], clean: 'With accents', miss: 'All the same',
      keys: [['#ff9c63', 'Accents: the first note of each group'], ['#a8ecd0', 'Where the side of your hand rests']],
      t: ['Lean on the first note of each group and keep the rest light: ONE-two, ONE-two, ONE-two-three.', 'Say it without the guitar first, tapping your foot at the start of each group.', 'If you get lost, stop picking but keep counting. Come back in on the next "one".'],
      s: [['MusicRadar: play like Adam Jones', 'https://www.musicradar.com/how-to/tool-guitar-lesson-adam-jones'], ['MusicRadar: metal downpicking', 'https://www.musicradar.com/how-to/30-day-guitar-challenge-day-16-improve-your-metal-downpicking-speed']] },
    press: { name: 'A clean note', btn: 'How to get it clean', scene: 'press', n: 10, clean: 'Close and curved', miss: 'Far and flat',
      keys: [['#a8ecd0', 'A string ringing clearly'], ['#ff9c63', 'A string buzzing or blocked']],
      t: ['Press right behind the fret wire. In the middle of the gap you need much more force for the same note.', 'Curve the finger and land on its tip, so it stands clear of the string next door.', 'Find your minimum: press until it rings, ease off until it buzzes, then add back just a little.', 'One string still dead? Check whether a neighbor finger is leaning on it before you squeeze harder.'],
      s: [['Guitar World: 10 ways to improve', GW + 'techniques/how-to-get-better-at-guitar-10-ways-to-improve-your-playing-fast'], ['Good Guitarist: fret buzz', 'https://goodguitarist.com/fret-buzz-guitar'], ['Heartwood Guitar: first notes', 'https://www.heartwoodguitar.com/lesson/fretting-your-first-notes/']] },
    quiet: { name: 'Quiet the other strings', btn: 'How to mute the rest', scene: 'press', quiet: true, n: 6, clean: 'Finger lies flat', miss: 'Finger arched',
      keys: [['#a8ecd0', 'The strings you want'], ['#d5dedd', 'Touched lightly, so they stay silent'], ['#ff9c63', 'Open strings ringing by accident']],
      t: ['This is the opposite of a clean open chord. Press with the tip and let the rest of your index rest across the thinner strings.', 'Touch them, do not press them. Any pressure and they sound.', 'With the root on the A string, let the tip of your index bump the low E to quiet it too.', 'Test it: strum all six strings. You should hear only the chord.'],
      s: [['JustinGuitar: power chords', JG + 'power-chords-bg-1201'], ['JustinGuitar: string muting', JG + 'string-muting-techniques-im-134'], ['Guitar World: power chords', GW + 'power-chords']] },
    shape: { name: 'Slide the power chord', btn: 'How to move it', scene: 'map', kind: 'shape', n: 16, lo: 2, hi: 10, frets: [3, 5, 8, 5], names: ['G5', 'A5', 'C5', 'A5'], strs: [[0, 0, 1], [1, 2, 3]], clean: 'Slide it', miss: 'Lift it off',
      keys: [['#a8ecd0', 'Pressing: the chord sounds'], ['#ffe38f', 'Relaxed: still touching, ready to slide']],
      t: ['Play, relax, slide, squeeze. Your fingers stay on the strings the whole time, but press only when you arrive.', 'Lock the gap between index and ring. The distance never changes, so your hand can forget about it.', 'Look at the fret you are going to, not the one you are leaving.', 'If you hear a squeal or a slur, you are still pressing while you slide.'],
      s: [['JustinGuitar: power chord shifts', JG + 'power-chord-shifts-palm-mutes-bc-192'], ['JustinGuitar: power chords', JG + 'power-chords-bg-1201']] },
    drop: { name: 'One-finger power chords', btn: 'How to barre it', scene: 'map', kind: 'bar', n: 16, lo: 0, hi: 7, frets: [0, 3, 5, 3], names: ['D5', 'F5', 'G5', 'F5'], clean: 'Flat across three', miss: 'Finger curls',
      keys: [['#a8ecd0', 'All three strings sounding'], ['#ff9c63', 'The string you lost']],
      t: ['Lay your index or ring finger straight across the three thickest strings, close to the fret.', 'Pick each string on its own once. The middle one is usually the first to go quiet.', 'Keep your pick strokes small so you do not catch the other three strings.', 'Try F5 with your index and G5 with your ring finger. Then you do not have to slide at all.'],
      s: [['Guitar World: drop D', GW + 'techniques/drop-d-tuning'], ['JamPlay: drop D primer', 'https://jamplay.com/weekend-warrior/w/drop-d-tuning-for-guitar'], ["D'Addario: drop D guide", 'https://www.daddario.com/blogs/guitar/drop-d-tuning-guide-for-guitar-setup-playing-and-techniques']] },
    bend: { name: 'Bends', btn: 'How to bend', scene: 'map', kind: 'bend', n: 8, lo: 4, hi: 9, clean: 'In tune', miss: 'Falls short',
      keys: [['#a8ecd0', 'Ring finger, with index and middle pushing behind it'], ['#ffe38f', 'The note you are aiming for, two frets up']],
      t: ['Play the note two frets higher first and remember it. That is your target.', 'On the three thin strings, push up toward the ceiling with three fingers together. Turn from the wrist, like opening a door.', 'Hold it at the top for a moment before you let it down. That is where you hear whether you got there.', 'A tuner app settles arguments. Bend, hold, and look.'],
      s: [['Guitar World: how to bend', GW + 'techniques/how-to-bend-guitar-strings'], ['JG Music Lessons: bends', 'https://jgmusiclessons.com/guitar-string-bending/'], ['Andy Guitar: string bending', 'https://www.andyguitar.co.uk/videos/07-int-elec-l2-string-bending-whole-and-half-step']] },
    jam: { name: 'Play a phrase, leave a gap', btn: 'How to jam', scene: 'map', kind: 'jam', n: 16, lo: 0, hi: 4, clean: 'Phrase and land', miss: 'Nonstop notes',
      line: [[4, 0], [4, 3], [4, 0], [3, 2], [3, 0], 0, 0, [3, 2], [3, 0], 0, [2, 2], [3, 0], [2, 2], 0, 0, 0], run: [[4, 0], [4, 3], [5, 0], [4, 3], [4, 0], [3, 2], [3, 0], [2, 2], [2, 0], [2, 2], [3, 0], [3, 2], [4, 0], [3, 2], [4, 3], [4, 0]],
      keys: [['#a8ecd0', 'Notes inside the chord right now'], ['#5d7f80', 'The rest of the scale'], ['#fff', 'The note being played']],
      t: ['Play four or five notes, then stop. The silence is what turns notes into a sentence.', 'Hear the next chord coming and land on a mint note as it arrives.', 'Answer yourself: play the phrase again and change only the ending.', 'Try a round with one finger only. You run out of habits fast and start using your ears.'],
      s: [['Guitar World: target notes', 'https://guitarworld.com/lessons/techniques/how-to-get-out-of-the-pentatonic-rut'], ['JustinGuitar: one finger solos', JG + 'major-scale-one-finger-solos-im-133'], ['JustinGuitar forum: first improvising', JC + 'first-steps-in-blues-improvisation-using-minor-pentatonic-scale-pattern-1/78164/4']] },
    epent: { name: 'Fingers for E minor pentatonic', ...map('epent', 0, () => ({ 2: 2, 3: 3 })), ...scaleTips('Down here the fret number is the finger number: middle on 2, ring on 3. Open strings give you time to move.') },
    apent: { name: 'Fingers for the box', ...map('apent', 0, () => ({ 5: 1, 7: 3, 8: 4 })), ...scaleTips('One finger per fret: index on 5, ring on 7, pinky on 8. Your hand never has to move along the neck.') },
    anat: { name: 'Fingers for natural minor', ...map('anat', 0, s => s === 3 ? { 4: 1, 5: 2, 7: 4 } : { 5: 1, 6: 2, 7: 3, 8: 4 }), ...scaleTips('One finger per fret from the 5th, with one shift: slide back a fret for the G string, then forward again for B.') },
    dpent: { name: 'Fingers for drop D', ...map('dpent', 0, () => ({ 2: 1, 3: 2, 5: 4 })), ...scaleTips('Index covers the 2nd fret, middle the 3rd and pinky the 5th. The low D rings under everything.') }
  };
})();

// Which visual belongs to a practice step
function techFor(x) {
  const pow = c => /5/.test(c);
  if (x.k === 'rhythm') return x.c === 'down' ? 'strum' : x.c;
  if (x.k === 'play') return x.meter === 7 ? 'seven' : x.c.some(pow) ? 'chug' : 'strum';
  if (x.k === 'check') return pow(x.c) ? 'quiet' : 'press';
  if (x.k === 'scale') return x.c === 'roots' ? 'shape' : x.c;
  if (x.k === 'jam') return 'jam';
  if (x.k === 'song') return { mid: 'folk', joy: 'folk', comeout: 'shape', sandman: 'chug', alone: 'folk', nutshell: 'arp', strangers: 'arp', stink: 'drop', conceive: 'strum', faith: 'chug', cirice: 'chug', cirsolo: 'bend' }[x.c];
  return x.k === 'tune' && x.c === 'drop' ? 'drop' : null;
}

const TX = {
  ORANGE: '#ff9c63', MINT: '#a8ecd0', PALE: '#d5dedd', YEL: '#ffe38f', INK: '#14272a',
  clamp: (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease: t => t * t * (3 - 2 * t),
  slots: T => T.beats ? T.beats.length : T.kind === 'scale' ? SCALES[T.sc].notes.length * 2 - 2 : T.n,
  seq: T => { const n = SCALES[T.sc].notes.length; return [...Array(n).keys(), ...[...Array(n - 1).keys()].reverse()].slice(0, 2 * n - 2) },
  // Every stroke of the picking hand: when it crosses, from where to where, and which strings it hits
  strokes(T, miss) {
    const n = T.beats.length, out = [], acc = new Set([0]); let k = 0; (T.group || []).forEach(v => { acc.add(k); k += v });
    const steady = T.name === 'The steady strum' || T.beats.includes('-');
    for (let i = 0; i < n; i++) {
      const b = T.beats[i];
      if (steady) {
        const down = i % 2 === 0, hit = b !== '-'; if (miss && !hit) continue;
        const late = miss && T.beats[(i + n - 1) % n] === '-' && i ? .34 : 0;
        out.push({ i, t: i + late, y0: down ? -4.1 : 4.1, y1: down ? 4.1 : -4.1, half: miss ? .24 : .5, hit: !hit ? [] : down ? [0, 1, 2, 3, 4, 5] : [5, 4, 3, 2], ghost: !hit, late })
      } else if (T.path) { const s = T.path[i] - 2.5; out.push({ i, t: i + (miss ? .22 : 0), y0: s - .55, y1: s + .55, half: .16, hit: [T.path[i]], hop: miss ? 1.7 : .28 }) }
      else if (T.one != null) { const s = T.one - 2.5, A = miss ? 3.4 : .62, d = b === 'D' ? 1 : -1; out.push({ i, t: i, y0: s - A * d, y1: s + A * d, half: .5, hit: miss && A > 1 ? [T.one] : [T.one] }) }
      else { const a = !miss || !T.group ? acc.has(i) && !!T.group : false, A = a ? 1.25 : .6; out.push({ i, t: i, y0: -2.5 - A, y1: -2.5 + A, half: .2, hit: [0], hop: .5, acc: a }) }
    }
    return out
  },
  cross(s, str) { const m = (s.y0 + s.y1) / 2, h = (s.y1 - s.y0) / 2; return s.t + s.half * Math.asin(TX.clamp((str - 2.5 - m) / h, -1, 1)) * 2 / Math.PI },
  // Where the pick is at slot time t, how far it is off the strings, and the stroke it is making
  pick(ss, t, n) {
    for (const s of ss) for (const o of [-n, 0, n]) { const x = (t - s.t - o) / s.half; if (x >= -1 && x < 1) return { y: (s.y0 + s.y1) / 2 + (s.y1 - s.y0) / 2 * Math.sin(x * Math.PI / 2), z: s.ghost ? Math.cos(x * Math.PI / 2) ** 2 : 0, s } }
    let a = null, b = null, ta = -1e9, tb = 1e9; for (const s of ss) for (const o of [-n, 0, n]) { const e = s.t + o + s.half, f = s.t + o - s.half; if (e <= t && e > ta) { ta = e; a = s } if (f > t && f < tb) { tb = f; b = s } }
    const p = TX.clamp((t - ta) / (tb - ta)), wait = a.hop == null, q = wait ? TX.ease(TX.clamp((p - .62) / .38)) : TX.ease(p); return { y: a.y1 + (b.y0 - a.y1) * q, z: Math.sin(Math.PI * q) * (a.hop ?? 1), s: null, rest: wait && p < .62 }
  }
};

function techHits(key, miss) {
  const T = TECH[key], op = key === 'drop' || key === 'dpent' ? [38, 45, 50, 55, 59, 64] : [40, 45, 50, 55, 59, 64], out = [];
  if (T.scene === 'pick') { const em = [0, 2, 2, 0, 0, 0], f = T.mute || T.one != null ? [0, 0, 0, 0, 0, 0] : em; for (const s of TX.strokes(T, miss)) for (const g of s.hit) out.push({ t: TX.cross(s, g), m: op[g] + f[g], v: T.mute ? s.acc ? .5 : .3 : s.hit.length > 1 ? .16 : .3, cut: T.mute ? miss ? .02 : .09 : 0 }) }
  else if (T.kind === 'scale') TX.seq(T).forEach((k, i) => { const [s, f] = SCALES[T.sc].notes[k]; out.push({ t: i + .12, m: op[s] + f, v: .3 }) });
  else if (T.kind === 'bend') out.push({ t: .4, m: 62, v: .3, to: miss ? 1.2 : 2 });
  else if (T.kind === 'jam') (miss ? T.run : T.line).forEach((v, i) => v && out.push({ t: i + .1, m: op[v[0]] + v[1], v: .3 }));
  else if (T.kind === 'shape' || T.kind === 'bar') T.frets.forEach((f, i) => { for (const j of [0, 1, 2]) { if (T.kind === 'bar' && miss && j === 1 && f) continue; const s = j, g = T.kind === 'bar' ? f : j ? f + 2 : f; out.push({ t: i * 4 + (miss && T.kind === 'shape' ? .9 : .15) + j * .06, m: op[s] + g, v: .22 }) } });
  else { const q = T.n; if (T.quiet) [0, 1, 2, ...(miss ? [3, 4, 5] : [])].forEach((s, i) => out.push({ t: 2.2 + i * .08, m: op[s] + (s === 1 || s === 2 ? 2 : 0), v: .2 })); else { out.push({ t: 1.8, m: 52, v: .35, cut: miss ? .06 : 0 }); [2, 3, 4].forEach((s, i) => out.push({ t: q / 2 + 1.8 + i * .5, m: [0, 0, 52, 55, 59][s], v: .28, cut: miss && s > 2 ? .02 : 0 })) } }
  return out
}

function techCap(key, u, miss) {
  const T = TECH[key], n = TX.slots(T), t = u * n;
  if (T.scene === 'pick') {
    const ss = TX.strokes(T, miss), p = TX.pick(ss, t, n);
    if (T.mute && !T.group) return miss ? 'Hand on open string: the note dies' : 'Hand by the bridge: a thud with a pitch';
    if (T.group) { const i = Math.floor(t + .5) % n; let a = i; for (const v of T.group) { if (a < v) return miss ? 'No accents, so the "one" gets lost' : `Count ${a + 1}${a ? '' : ', and lean on it'}`; a -= v } }
    if (T.one != null) return miss ? 'Long way out, long way back' : Math.floor(t + .5) % 2 ? 'Up, just past the string' : 'Down, just past the string';
    if (T.path) return miss ? 'Bouncing off makes the next note late' : `Pick ${['low E', 'A', 'D', 'G', 'B', 'high E'][T.path[Math.floor(t + .5) % n]]}, then glide to the next`;
    if (miss) return p.rest ? 'The hand waits here…' : '…so the next strum comes late';
    const i = Math.floor(t + .5) % n; return T.beats[i] === '-' ? i % 2 ? 'Float back up' : 'Swing past, miss on purpose' : i % 2 ? `Up on the "and" of ${(i + 1) / 2}` : `Down on ${i / 2 + 1}`
  }
  if (T.scene === 'press') { if (T.quiet) return miss ? 'Arched: the open strings ring too' : 'Lying flat: only the chord sounds'; const a = t < T.n / 2; return a ? miss ? 'Too far from the fret: it buzzes' : 'Right behind the fret: it rings' : miss ? 'Flat finger: it blocks the next strings' : 'Curved finger: the neighbors ring' }
  if (T.kind === 'scale') { const [s, f] = SCALES[T.sc].notes[TX.seq(T)[Math.floor(t)]], q = ['low E', 'A', 'D', 'G', 'B', 'high E'][s]; return f ? `${miss ? 'Index' : ['', 'Index', 'Middle', 'Ring', 'Pinky'][T.fing(s)[f]]} on the ${q} string, fret ${f}` : `Open ${q} string` }
  if (T.kind === 'bend') return t < 1.6 ? 'Pick the note' : t < 3.4 ? miss ? 'One finger pushes alone' : 'Three fingers push together' : t < 5.6 ? miss ? 'Stops short: it sounds sour' : 'Hold it at the target' : 'Ease it back down';
  if (T.kind === 'jam') { const i = Math.floor(t); return miss ? i === 8 ? 'The chord changed and nobody noticed' : 'No gaps, no shape' : i < 5 ? 'Play a short phrase' : i < 7 ? 'Leave a gap' : i < 10 ? 'Land on a mint note with the new chord' : i < 13 ? 'Answer it' : 'Breathe' }
  const i = Math.floor(t / 4), p = t / 4 - i; if (T.kind === 'bar') return miss && T.frets[i] ? `${T.names[i]}, but the middle string is dead` : T.frets[i] ? `${T.names[i]}: one finger, three strings` : 'D5: no fingers at all';
  return p < .55 ? miss && p < .22 ? 'Fingers land one at a time' : `Squeeze: ${T.names[i]}` : miss ? 'Off the strings, then hunt for it' : 'Relax and slide'
}

const techHand = document.createElement('canvas');
function drawTech(g, W, H, key, u, miss, o = {}) {
  const T = TECH[key], n = TX.slots(T), t = u * n, { ORANGE, MINT, PALE, YEL, INK, clamp, ease } = TX, r = o.scale || 1;
  g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H); g.lineCap = g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const font = (s, w = 700) => `${w} ${s}px Figtree,system-ui,sans-serif`;
  const text = (s, x, y, c = '#fff', z = 15, w = 700) => { g.font = font(z, w); g.fillStyle = c; g.fillText(s, x, y) };
  const RAMP = [[74, 46, 38], [118, 78, 62], [158, 109, 87], [190, 140, 114], [212, 167, 140], [229, 192, 167]];
  const tone = v => { const q = v * 4.999, i = Math.floor(q); return `rgb(${RAMP[i].map((c, j) => Math.round(c + (RAMP[i + 1][j] - c) * (q - i))).join()})` };
  // A soft rounded limb through [x, y, radius] points, lit from the upper left
  const curve = js => { const p = []; for (let i = 0; i < js.length - 1; i++) { const a = js[i - 1] || js[i], b = js[i], d = js[i + 1], e = js[i + 2] || d; for (let m = 0; m < 8; m++) { const s = m / 8; p.push([0, 1, 2].map(j => .5 * (2 * b[j] + (d[j] - a[j]) * s + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * s * s + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * s ** 3))) } } p.push(js[js.length - 1]); return p };
  // Parts passed together are shaded as one piece, so a thumb grows out of a palm without a seam
  const limb = (c, k, ...parts) => {
    const ps = parts.map(curve), N = k > 20 ? 14 : 9;
    for (let l = -1; l < N; l++) { const v = Math.max(0, l) / (N - 1), f = 1 - v * .88, sh = v * .32; c.strokeStyle = l < 0 ? '#2b1b17' : tone(.1 + v * .88); for (const p of ps) for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; c.lineWidth = a[2] * 2 * f * k + (l < 0 ? 2.5 : 0); c.beginPath(); c.moveTo((a[0] - a[2] * sh * .7) * k, (a[1] - a[2] * sh) * k); c.lineTo((b[0] - b[2] * sh * .7) * k, (b[1] - b[2] * sh) * k); c.stroke() } }
  };
  const nail = (c, x, y, a, w, h, k) => { c.save(); c.translate(x * k, y * k); c.rotate(a); c.beginPath(); c.ellipse(0, 0, w * k, h * k, 0, 0, 7); c.fillStyle = '#f4dccd'; c.globalAlpha = .9; c.fill(); c.strokeStyle = '#a87862'; c.lineWidth = 1; c.stroke(); c.restore() };
  const crease = (c, x, y, a, s, k) => { c.save(); c.translate(x * k, y * k); c.rotate(a); c.strokeStyle = '#8a5b47'; c.lineWidth = 1.2; for (const d of [-.12, .12]) { c.beginPath(); c.moveTo(d * k, -s * k); c.quadraticCurveTo((d + .14) * k, 0, d * k, s * k); c.stroke() } c.restore() };

  if (T.scene === 'pick') {
    const strip = Math.max(44, H * .15), hh = H - strip, k = Math.min(W / 21, hh / 13.5), cx = W / 2 + 2.2 * k, cy = hh * .53, ss = TX.strokes(T, miss), P = TX.pick(ss, t, n);
    const X = x => cx + x * k, Y = y => cy + y * k, L = -(cx / k) - 1, Rr = (W - cx) / k + 1;
    g.save(); if (o.lefty) { g.translate(W, 0); g.scale(-1, 1) }
    // guitar body, pickups and bridge
    g.beginPath(); g.rect(0, 0, W, hh); g.clip(); g.fillStyle = '#20292c'; g.beginPath(); g.moveTo(X(L), Y(-5.6)); g.bezierCurveTo(X(-4), Y(-7), X(3), Y(-5.6), X(9), Y(-5.2)); g.bezierCurveTo(X(12), Y(-5), X(13), Y(-4), X(12.4), Y(-3.2)); g.lineTo(X(Rr), Y(-3.2)); g.lineTo(X(Rr), Y(3.2)); g.lineTo(X(11.4), Y(3.2)); g.bezierCurveTo(X(12.4), Y(4.6), X(10), Y(6), X(6), Y(6)); g.bezierCurveTo(X(0), Y(6.4), X(-4), Y(7.6), X(L), Y(6.6)); g.closePath(); g.fill(); g.strokeStyle = '#3f6f70'; g.lineWidth = 2.5; g.stroke();
    g.fillStyle = '#101719'; g.fillRect(X(9.6), Y(-3.2), X(Rr) - X(9.6), 6.4 * k); g.strokeStyle = '#b9c4c4'; g.lineWidth = 2; for (const f of [10.8, 12.2, 13.7, 15.3]) { g.beginPath(); g.moveTo(X(f), Y(-3.2)); g.lineTo(X(f), Y(3.2)); g.stroke() }
    for (const px of [-4.8, 6]) { g.fillStyle = '#0c1214'; g.beginPath(); g.roundRect(X(px - 1.1), Y(-3.5), 2.2 * k, 7 * k, .3 * k); g.fill(); g.strokeStyle = '#4b6668'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#8fa3a3'; for (let i = 0; i < 6; i++)for (const d of [-.45, .45]) { g.beginPath(); g.arc(X(px + d), Y(i - 2.5), .16 * k, 0, 7); g.fill() } }
    const bx = -8.6; g.fillStyle = '#9fb0b0'; g.beginPath(); g.roundRect(X(bx - .45), Y(-3.3), .9 * k, 6.6 * k, .2 * k); g.fill(); g.fillStyle = '#5b7072'; for (let i = 0; i < 6; i++)g.fillRect(X(bx - .3), Y(i - 2.5) - .22 * k, .6 * k, .44 * k);
    // strings, ringing from the last time each was hit
    const px = T.x + (miss && T.mute && !T.group ? 4.2 : 0), slotSec = o.slotSec || .5;
    for (let i = 0; i < 6; i++) {
      let age = 1e9; for (const s of ss) if (s.hit.includes(i)) { const d = (((t - TX.cross(s, i)) % n) + n) % n; if (d < age) age = d }
      const dec = T.mute ? miss && !T.group ? 14 : 4.5 : 1.1, sec = age * slotSec, acc = T.group ? 1 : 1, a = Math.exp(-sec * dec) * .2 * acc, on = a > .02; g.beginPath(); for (let j = 0; j <= 60; j++) { const x = bx + (Rr - bx) * j / 60, v = Math.sin(j / 60 * Math.PI) * a * Math.sin(sec * 60 + i); g[j ? 'lineTo' : 'moveTo'](X(x), Y(i - 2.5 + v)) }
      g.strokeStyle = on ? ORANGE : '#dfe6e2'; g.globalAlpha = on ? .6 + .4 * Math.min(1, a / .1) : 1; g.lineWidth = (3.3 - i * .4) * (k > 26 ? 1.15 : .9) + (on ? 1 : 0); g.stroke(); g.globalAlpha = 1
    }
    // path of the pick
    const lo = Math.min(...ss.map(s => Math.min(s.y0, s.y1))), hi = Math.max(...ss.map(s => Math.max(s.y0, s.y1)));
    // hand
    const rest = 0, base = T.mute ? -.3 : T.one != null || T.path ? -.12 : 0, lift = 1 + P.z * .05, wr = [-8.5, -4.3], mid = (lo + hi) / 2, dy = P.y - mid;
    const rot = (p, a, q = [0, 0]) => { const c = Math.cos(a), s = Math.sin(a), x = p[0] - q[0], y = p[1] - q[1]; return [q[0] + x * c - y * s, q[1] + x * s + y * c] };
    const big = Math.abs(hi - lo) > 3, fw = big ? .42 : .12, swing = Math.asin(clamp(dy * (1 - fw) / 8.6, -.7, .7));
    const w0 = rot(wr, base), tr = p => { const a = rot(p, base), b = rot(a, swing, w0); return [px + b[0] * lift, mid + dy * fw + b[1] * lift + (big ? 0 : 0)] };
    const tipFix = (() => { const a = tr([0, 0]); return [px - a[0], P.y - a[1]] })(), M = (x, y, q) => { const a = tr([x, y]); return [a[0] + tipFix[0], a[1] + tipFix[1], q * lift] };
    const heel = M(-7.4, -.6, 1);
    const zone = () => { if (!T.mute) return; const c = miss && !T.group ? ORANGE : MINT; g.fillStyle = g.strokeStyle = c; g.lineWidth = 2.5; g.beginPath(); g.ellipse(X(miss && !T.group ? heel[0] + .6 : bx + 1), Y(-1.7), 1 * k, 1.9 * k, .1, 0, 7); g.globalAlpha = .38; g.fill(); g.globalAlpha = 1; g.setLineDash([5, 5]); g.stroke(); g.setLineDash([]) };
    if (!o.noHand) {
      const hr = Math.min(r, 1.6), c = techHand.getContext('2d'), w = Math.round(W * hr), h = Math.round(hh * hr); if (techHand.width !== w || techHand.height !== h) { techHand.width = w; techHand.height = h }
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); c.setTransform(hr, 0, 0, hr, cx * hr, cy * hr); c.lineCap = c.lineJoin = 'round';
      const wrist = M(-8.5, -4.3, 1.95), elbow = [px - 21, mid - 13 + (T.mute ? 5 : 0), 3.1];
      const F = [[[-6, 1, .85], [-4.7, 2.5, .8], [-3.5, 2.8, .66], [-3.1, 2.3, .56]], [[-5.3, .3, .95], [-3.7, 1.9, .9], [-2.4, 2.1, .74], [-2.1, 1.5, .62]], [[-4.5, -.6, 1], [-2.7, .9, .93], [-1.4, 1.1, .76], [-1.1, .5, .64]], [[-4, -1.8, 1], [-2.1, -.5, .92], [-.9, -.15, .74], [-.35, -.45, .6]]];
      F.forEach(f => { limb(c, k, f.map(v => M(...v))); const a = M(...f[1]), b = M(...f[2]); crease(c, a[0] + .1, a[1] - .1, Math.atan2(b[1] - a[1], b[0] - a[0]) - .25, .42, k) });
      const q = [M(-1.25, -1.25, 1), M(-.05, -1.05, 1), M(.12, .12, 1), M(-1.05, -.1, 1)]; c.beginPath(); c.moveTo(q[0][0] * k, q[0][1] * k); c.quadraticCurveTo(q[1][0] * k, q[1][1] * k, q[2][0] * k, q[2][1] * k); c.quadraticCurveTo(q[3][0] * k, q[3][1] * k, q[0][0] * k, q[0][1] * k); c.fillStyle = ORANGE; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.6; c.stroke();
      limb(c, k, [elbow, [(elbow[0] + wrist[0]) / 2, (elbow[1] + wrist[1]) / 2 - .3, 2.6], wrist, M(-6.8, -2.9, 2.1)], [M(-8.4, -4, 1.9), M(-6.9, -2.2, 2.1), M(-6, -.9, 1.75)], [M(-7.6, -3.9, 1.9), M(-5.6, -2.9, 1.9), M(-4.9, -2.1, 1.3)], [M(-6.8, -3.9, 1.55), M(-4.9, -3.35, 1.3), M(-3.2, -2.55, .98), M(-2, -1.8, .92), M(-1, -1.1, .68)]);
      const a = M(-1.35, -1.55, 1), b = M(-.7, -.95, 1), an = Math.atan2(b[1] - a[1], b[0] - a[0]); c.save(); c.translate(a[0] * k, a[1] * k); c.rotate(an); c.beginPath(); c.ellipse(.12 * k, -.12 * k, .55 * k, .4 * k, 0, 0, 7); c.fillStyle = '#f4dccd'; c.globalAlpha = .9; c.fill(); c.strokeStyle = '#a87862'; c.lineWidth = 1; c.stroke(); c.restore(); const kn = M(-2.7, -2.6, 1); crease(c, kn[0], kn[1], an, .45, k);
      g.save(); g.globalAlpha = 1 - .22 * P.z; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = (6 + P.z * 12) * r; g.shadowOffsetX = (3 + P.z * 12) * r * (o.lefty ? -1 : 1); g.shadowOffsetY = (4 + P.z * 14) * r; g.drawImage(techHand, 0, 0, W, hh); g.restore()
    } else { g.beginPath(); g.moveTo(X(px - .8), Y(P.y - 1.5)); g.lineTo(X(px + .8), Y(P.y - 1.5)); g.lineTo(X(px), Y(P.y + .1)); g.closePath(); g.fillStyle = ORANGE; g.globalAlpha = 1 - P.z * .4; g.fill(); g.globalAlpha = 1 }
    zone();
    // direction arrow beside the hand
    if (P.s && !(T.mute && miss)) { const d = P.s.y1 > P.s.y0 ? 1 : -1, ax = X(px + (big ? 2.6 : 2.1)), l = Math.max(1.1, Math.min(3.2, Math.abs(P.s.y1 - P.s.y0) * .4)) * k, ay = Y(big ? 0 : P.y); g.strokeStyle = g.fillStyle = P.s.ghost ? PALE : MINT; g.lineWidth = 5; if (P.s.ghost) g.setLineDash([3, 9]); g.beginPath(); g.moveTo(ax, ay - d * l); g.lineTo(ax, ay + d * l * .75); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(ax - 9, ay + d * l * .7); g.lineTo(ax + 9, ay + d * l * .7); g.lineTo(ax, ay + d * (l * .7 + 14)); g.fill() }
    g.restore();
    // the pattern, with the current slot lit
    const bw = Math.min(58, (W - 8) / n - 5), x0 = W / 2 - (n * (bw + 5) - 5) / 2, now = Math.floor(t + .5) % n, acc = new Set(); let z = 0; (T.group || []).forEach(v => { acc.add(z); z += v });
    for (let i = 0; i < n; i++) { const b = T.beats[i], x = x0 + i * (bw + 5), y = hh + 6, bh = strip - 10, on = i === now && !(miss && T.beats.includes('-') && !(P.s && P.s.i === i)); g.beginPath(); g.roundRect(x, y, bw, bh, 9); g.fillStyle = on ? b === '-' ? '#ffffff30' : ORANGE : '#164a4fcc'; g.fill(); g.strokeStyle = acc.has(i) ? ORANGE : '#ffffff55'; g.lineWidth = acc.has(i) ? 2.5 : 1.5; g.stroke(); text(b === 'D' ? '↓' : b === 'U' ? '↑' : i % 2 ? '·' : 'miss', x + bw / 2, y + bh * .38, on && b !== '-' ? INK : '#fff', b === '-' && i % 2 === 0 ? Math.min(12, bw * .34) : Math.min(22, bh * .55)); let lb = n === 6 ? i + 1 : i % 2 ? '&' : i / 2 + 1; if (T.group) { let a = i; for (const v of T.group) { if (a < v) { lb = a + 1; break } a -= v } } text(lb, x + bw / 2, y + bh * .8, on && b !== '-' ? INK : '#ffffffcc', Math.min(12, bh * .3), 500) }
    return
  }

  if (T.scene === 'press') {
    const h2 = T.n / 2, side = !T.quiet && t < h2, p = T.quiet ? t : t % h2, down = ease(clamp((p - .5) / 1.1)) - (T.quiet ? 0 : ease(clamp((p - 4.4) / .55))), live = p > 1.75 && (T.quiet || p < 4.5), sec = (p - 1.75) * (o.slotSec || .6), lab = (s, x, y, c) => { g.font = font(15); const w = g.measureText(s).width + 20; g.fillStyle = c; g.beginPath(); g.roundRect(clamp(x - w / 2, 4, W - w - 4), y - 15, w, 30, 9); g.fill(); text(s, clamp(x, w / 2 + 4, W - w / 2 - 4), y + 1, INK) };
    g.save(); if (o.lefty) { g.translate(W, 0); g.scale(-1, 1) } const flips = [];
    if (side) {
      const k = Math.min(W / 17, H / 12), cx = W * .5, cy = H * .74, X = x => cx + x * k, Y = y => cy + y * k, fx = miss ? -4 : -1.15, e = W / k;
      g.fillStyle = '#20292c'; g.fillRect(0, Y(.55), W, H); g.fillStyle = '#5b4034'; g.fillRect(0, Y(.55), W, .5 * k);
      for (const f of [-6.6, 0, 6.2]) { g.fillStyle = '#dfe6e2'; g.beginPath(); g.ellipse(X(f), Y(.55), .34 * k, .62 * k, 0, Math.PI, 0); g.fill(); }
      
      const sy = -.55, bend = down * .72, vib = live ? Math.exp(-sec * (miss ? 1.8 : .55)) * .3 : 0; g.beginPath(); g.moveTo(X(-e), Y(sy)); g.lineTo(X(-6.6), Y(sy + .1 * down)); g.lineTo(X(fx), Y(sy + bend)); const q = miss ? .34 : .5; g.lineTo(X(0), Y(sy + q * down)); for (let j = 1; j <= 60; j++) { const x = j / 60 * e; g.lineTo(X(x), Y(sy + q * down * Math.max(0, 1 - x / 9) + Math.sin(Math.min(1, x / 9) * Math.PI * .8) * vib * (miss ? Math.sin(sec * 47 + j) * (j % 2 ? 1 : .2) : Math.sin(sec * 42)))) } g.strokeStyle = live ? miss ? ORANGE : MINT : '#dfe6e2'; g.lineWidth = Math.max(3, .15 * k); g.stroke();
      if (live && miss) { g.strokeStyle = ORANGE; g.lineWidth = 3; for (let i = 0; i < 7; i++) { const a = -Math.PI * i / 6, R = 1.1 + .25 * Math.sin(sec * 60 + i * 2); g.beginPath(); g.moveTo(X(Math.cos(a) * .8), Y(-.2 + Math.sin(a) * .8)); g.lineTo(X(Math.cos(a) * R), Y(-.2 + Math.sin(a) * R)); g.stroke() } }
      if (live && !miss) for (const R of [1, 1.9, 2.8]) { g.globalAlpha = .5 / R; g.strokeStyle = MINT; g.lineWidth = 3; g.beginPath(); g.arc(X(3.4), Y(sy), R * k * (.8 + .2 * Math.sin(sec * 6)), -1.9, -1.2); g.stroke(); g.globalAlpha = 1 }
      const ty = -2.35 + bend * 1.12 - (1 - down) * 1.7; g.save(); g.translate(cx, cy); const L = ty + 1.55; limb(g, k, [[fx + 2.4, -13.5 + L, 1.7], [fx + 1.5, -8 + L, 1.62], [fx + .55, -4.6 + L, 1.4], [fx, ty + .55, 1.08]]); crease(g, fx + .75, -4.9 + L, 1.4, .95, k); crease(g, fx + 1.6, -8.4 + L, 1.4, 1.1, k); nail(g, fx + .12, ty - .5, 1.42, .95, .68, k); g.restore();
      flips.push([miss ? 'middle of the gap' : 'right behind the fret', X(fx), Y(2.25), miss ? ORANGE : MINT], ['fret', X(0) + (miss ? 0 : 2.6 * k), Y(miss ? 1.35 : 1.35), PALE])
    } else {
      const k = Math.min(W / 17, H / 11.5), cx = W * .46, cy = H * .74, X = x => cx + x * k, Y = y => cy + y * k, sx = i => (i - 2.5) * 2, root = T.quiet ? 1 : 2, flat = T.quiet ? !miss : miss;
      g.fillStyle = '#20292c'; g.beginPath(); g.moveTo(X(-6.6), Y(.7)); g.quadraticCurveTo(X(0), Y(.2), X(6.6), Y(.7)); g.lineTo(X(6.2), Y(2)); g.quadraticCurveTo(X(0), Y(4.6), X(-6.2), Y(2)); g.closePath(); g.fill(); g.strokeStyle = '#5b4034'; g.lineWidth = .3 * k; g.beginPath(); g.moveTo(X(-6.5), Y(.7)); g.quadraticCurveTo(X(0), Y(.2), X(6.5), Y(.7)); g.stroke();
      const a = 1 - down, tipX = sx(root), F = flat ? [[8.8, .6, 1.15], [6.4, -1.65 - a * 2.2, 1.1], [tipX + 3.4, -1.28 - a * 2.2, 1.04], [tipX + .1, -.98 - a * 2, .86]] : [[8.6, .4, 1.2], [6.2, -5 - a, 1.12], [tipX + 1.5, -5.1 - a * 1.4, 1.05], [tipX + .1, -1.15 - a * 2, .82]];
      for (let i = 0; i < 6; i++) { const under = flat && i > root && down > .8, want = T.quiet ? i <= 2 : i >= root, dead = T.quiet ? under && i > 2 : under, col = !live || i < root && !T.quiet ? '#dfe6e2' : T.quiet ? i <= 2 ? MINT : dead ? '#7f9596' : ORANGE : dead ? ORANGE : MINT, sing = live && (T.quiet ? !dead : i >= root && !dead), v = sing ? Math.exp(-sec * .5) * .16 * Math.sin(sec * 44 + i) : 0, y = -.18 + (i === root ? down * .2 : 0);
        if (sing) { g.globalAlpha = .35; g.fillStyle = col; g.beginPath(); g.ellipse(X(sx(i)), Y(y), .3 * k, (.42 + .2 * Math.exp(-sec * .5)) * k, 0, 0, 7); g.fill(); g.globalAlpha = 1 } g.fillStyle = col; g.beginPath(); g.arc(X(sx(i)), Y(y + v), (.27 - i * .024) * k, 0, 7); g.fill(); text(NMS[i], X(sx(i)), Y(1.6), '#fff', 0) ; flips.push([NMS[i], X(sx(i)), Y(1.55), 0, col]) }
      g.save(); g.translate(cx, cy); limb(g, k, F); F.slice(1, 3).forEach((v, i) => crease(g, v[0], v[1], Math.atan2(F[i + 2][1] - F[i][1], F[i + 2][0] - F[i][0]), v[2] * .7, k)); { const m = F[3], q = F[2], an = Math.atan2(m[1] - q[1], m[0] - q[0]), ox = Math.sin(an) , oy = -Math.cos(an), h = flat ? 1 : -1; nail(g, m[0] - Math.cos(an) * .5 + ox * .62 * h * (flat ? -1 : 1), m[1] - Math.sin(an) * .5 + oy * .62 * (flat ? -1 : -1), an, .62, .2, k) } g.restore();
      flips.push(T.quiet ? [miss ? 'ringing by accident' : 'touched, not pressed', X(sx(4)), Y(-3.6 - (miss ? 3.4 : 0)), miss ? ORANGE : PALE] : [miss ? 'blocked' : 'room underneath', X(sx(3.7)), miss ? Y(-4) : Y(-2.1), miss ? ORANGE : MINT])
    }
    g.restore(); flips.forEach(([s, x, y, c, tc]) => { const q = o.lefty ? W - x : x; if (c) lab(s, q, y, c); else text(s, q, y, tc, 14) }); return
  }

  // Fretboard laid flat like a tab: high E on top
  const sc = T.kind === 'scale' ? SCALES[T.sc] : null, fs = sc ? sc.notes.map(v => v[1]) : [], lo = sc ? Math.max(0, Math.min(...fs) - 1) : T.lo, hi = sc ? Math.max(...fs, lo + 4) : T.hi, top = 40, bot = 26, gh = Math.min(H - top - bot - 8, W * .5), y0 = top + (H - top - bot - gh) / 2, x0 = lo ? 12 : W * .11, fw = (W - x0 - 12) / (hi - lo), mir = x => o.lefty ? W - x : x, X = f => mir(f === 0 && lo === 0 ? x0 * .48 : x0 + (f - lo - .5) * fw), Y = s => y0 + gh * (.09 + (5 - s) * .164), R = Math.min(gh * .092, fw * .3, lo ? 24 : x0 * .4);
  g.fillStyle = '#20292c'; g.fillRect(o.lefty ? W - x0 - fw * (hi - lo) : x0, y0, fw * (hi - lo), gh); for (let f = lo; f <= hi; f++) { const x = mir(x0 + (f - lo) * fw); g.strokeStyle = f ? '#b9c4c4' : '#f4efe2'; g.lineWidth = f ? 2.5 : 8; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + gh); g.stroke(); if (f > lo) text(f, X(f), y0 + gh + 15, '#ffffffcc', 14, 500) }
  for (const f of [3, 5, 7, 9]) if (f > lo && f <= hi) { g.fillStyle = '#5f8f8d'; g.beginPath(); g.moveTo(X(f), y0 + gh / 2 - 9); g.lineTo(X(f) + 7, y0 + gh / 2); g.lineTo(X(f), y0 + gh / 2 + 9); g.lineTo(X(f) - 7, y0 + gh / 2); g.fill() }
  const ring = (s, f, a, c) => { g.beginPath(); const xa = mir(0), xb = mir(W); for (let j = 0; j <= 50; j++) { const x = xa + (xb - xa) * j / 50, past = (x - X(f)) * (o.lefty ? -1 : 1) > 0, v = past ? Math.sin(a * 52) * 3.2 * Math.exp(-a * 1.8) * Math.sin(j / 50 * Math.PI) : 0; g[j ? 'lineTo' : 'moveTo'](x, Y(s) + v) } g.strokeStyle = c || '#dfe6e2'; g.lineWidth = 3.2 - s * .4 + (c ? 1 : 0); g.stroke() };
  const dot = (s, f, c, label, q = 1, y = 0, al = 1, tc = INK, st) => { g.globalAlpha = al; if (y) { g.fillStyle = '#0006'; g.beginPath(); g.ellipse(X(f) + 3, Y(s) + 4, R * q * .9, R * q * .6, 0, 0, 7); g.fill() } g.beginPath(); g.arc(X(f), Y(s) - y, R * q, 0, 7); g.fillStyle = c; g.fill(); g.strokeStyle = st || INK; g.lineWidth = st ? 4 : 2; g.stroke(); if (label !== '') text(label, X(f), Y(s) - y + 1, tc, R * q * 1.05); g.globalAlpha = 1 };
  const slotSec = o.slotSec || .5;
  if (sc) {
    const q = TX.seq(T), i = Math.floor(t), f0 = t - i, cur = sc.notes[q[i]], nx = sc.notes[q[(i + 1) % q.length]], a = (f0 - .12) * slotSec, on = f0 > .12 && f0 < .82;
    for (let s = 0; s < 6; s++)ring(s, cur[1], on && s === cur[0] ? a : 9, on && s === cur[0] ? MINT : null);
    sc.notes.forEach(([s, f]) => { const pc = ((T.sc === 'dpent' && !s ? 38 : [40, 45, 50, 55, 59, 64][s]) + f) % 12; dot(s, f, pc === sc.root ? ORANGE : '#5d7f80', '', .62) });
    if (miss) { const land = clamp(f0 / .12), go = clamp((f0 - .55) / .45), e = ease(go), P0 = [X(cur[1]), Y(cur[0])], P1 = [X(nx[1]), Y(nx[0])], x = P0[0] + (P1[0] - P0[0]) * e, y = P0[1] + (P1[1] - P0[1]) * e, z = Math.sin(Math.PI * go) * 46; g.strokeStyle = ORANGE; g.globalAlpha = .6; g.lineWidth = 3; g.setLineDash([4, 6]); g.beginPath(); g.moveTo(...P0); g.quadraticCurveTo((P0[0] + P1[0]) / 2, Math.min(P0[1], P1[1]) - 80, ...P1); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; g.fillStyle = '#0007'; g.beginPath(); g.ellipse(x + 4, y + 5, R, R * .7, 0, 0, 7); g.fill(); g.beginPath(); g.arc(x, y - z, R * (1.15 + z / 150), 0, 7); g.fillStyle = cur[1] || go > 0 ? ORANGE : PALE; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); text(1, x, y - z + 1, INK, R * 1.15) }
    else { const mv = ease(clamp((f0 - .7) / .3)), S = cur[0] + (nx[0] - cur[0]) * mv, m0 = T.fing(cur[0]), m1 = T.fing(nx[0]), seen = {}; for (const f in m0) seen[m0[f]] = [+f, +f]; for (const f in m1) (seen[m1[f]] ??= [+f, +f])[1] = +f; for (const k in m0) { }
      for (const j in seen) { const [fa, fb] = seen[j], act = m0[cur[1]] == j, f = fa + (fb - fa) * mv, press = act ? on ? 1 : f0 < .12 ? f0 / .12 : clamp(1 - (f0 - .82) / .1) : 0, x = X(1) !== undefined && x0 + (f - lo - .5) * fw, X2 = mir(x), y = Y(S), h = 15 * (1 - press) + (m1[nx[1]] == j && f0 > .7 && !act ? -6 : 0); g.globalAlpha = act && press > .5 ? 1 : .78; g.fillStyle = '#0006'; g.beginPath(); g.ellipse(X2 + 3, y + 4, R * .9, R * .6, 0, 0, 7); g.fill(); g.beginPath(); g.arc(X2, y - h, R * (act && press > .5 ? 1.2 : .92), 0, 7); g.fillStyle = act && press > .5 ? MINT : PALE; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); text(j, X2, y - h + 1, INK, R * 1.05); g.globalAlpha = 1 }
      if (!cur[1] && on) { g.strokeStyle = MINT; g.lineWidth = 4; g.beginPath(); g.arc(X(0), Y(cur[0]), R * .85, 0, 7); g.stroke() } }
    text(`${sc.name}`, W / 2, y0 - 20, '#fff', 17); return
  }
  if (T.kind === 'jam') {
    const c = t < 8 ? 'Em' : 'C', tones = c === 'Em' ? [4, 7, 11] : [0, 4, 7], L2 = miss ? T.run : T.line, i = Math.floor(t); let j = i, held = null; for (let d = 0; d < 4; d++) { if (L2[i - d]) { j = i - d; held = L2[j]; break } } const a = (t - j) * slotSec, sound = held && t - j < 3;
    for (let s = 0; s < 6; s++)ring(s, 0, sound && held[0] === s ? a : 9, sound && held[0] === s ? '#fff' : null);
    SCALES.epent.notes.forEach(([s, f]) => { const pc = ([40, 45, 50, 55, 59, 64][s] + f) % 12, m = tones.includes(pc), now = sound && held[0] === s && held[1] === f; dot(s, f, now ? '#fff' : m ? MINT : '#5d7f80', ['C', '', 'D', '', 'E', '', '', 'G', '', 'A', '', 'B'][pc], now ? 1.25 : .95, 0, 1, now || m ? INK : '#fff', now ? m ? MINT : ORANGE : 0) });
    text(c === 'Em' ? 'E minor' : 'C major', W / 2 - 70, y0 - 21, '#fff', 18); const bw = Math.min(13, (W / 2 - 20) / 16); for (let q = 0; q < 16; q++) { g.fillStyle = q === i ? '#fff' : L2[q] ? miss ? ORANGE : MINT : '#ffffff30'; g.globalAlpha = q <= i ? 1 : .55; g.fillRect(W / 2 + 4 + q * bw + (q > 7 ? 5 : 0), y0 - (L2[q] ? 30 : 23), bw - 3, L2[q] ? 18 : 4); g.globalAlpha = 1 } return
  }
  if (T.kind === 'bend') {
    const up = ease(clamp((t - 1.6) / 1.8)) * (1 - ease(clamp((t - 5.6) / 1.6))), amt = up * (miss ? .55 : 1), s0 = 3, dy = (Y(1) - Y(3)) * .62 * amt, live = t > .4 && t < 7.6, a = (t - .4) * slotSec, fx = X(7), top = Y(s0) + dy;
    for (let s = 5; s >= 0; s--) if (s !== s0) ring(s, 7, 9, null);
    g.beginPath(); for (let j = 0; j <= 60; j++) { const x = W * j / 60, d = Math.abs(x - fx) / W, past = (x - fx) * (o.lefty ? -1 : 1) > 0; g[j ? 'lineTo' : 'moveTo'](x, Y(s0) + (top - Y(s0)) * Math.max(0, 1 - d * 1.15) + (live && past ? Math.sin(a * 52) * 3 * Math.exp(-a * .5) * Math.sin(d * Math.PI * 1.5) : 0)) } g.strokeStyle = live ? miss ? ORANGE : MINT : '#dfe6e2'; g.lineWidth = 3.4; g.stroke();
    dot(s0, 9, YEL, 'E', .85, 0, .95); const fs2 = miss ? [[7, 3]] : [[5, 1], [6, 2], [7, 3]]; fs2.forEach(([f, l]) => { const d = Math.abs(X(f) - fx) / W, y = Y(s0) + (top - Y(s0)) * Math.max(0, 1 - d * 1.15); g.fillStyle = '#0006'; g.beginPath(); g.ellipse(X(f) + 3, y + 4, R, R * .7, 0, 0, 7); g.fill(); g.beginPath(); g.arc(X(f), y, R * (l === 3 ? 1.15 : 1), 0, 7); g.fillStyle = l === 3 ? miss ? ORANGE : MINT : PALE; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); text(l, X(f), y + 1, INK, R * 1.1) });
    const mx = W / 2 - 80, my = y0 - 26; g.fillStyle = '#164a4f'; g.beginPath(); g.roundRect(mx, my, 160, 12, 6); g.fill(); g.fillStyle = miss ? ORANGE : MINT; g.beginPath(); g.roundRect(mx, my, Math.max(12, 160 * amt), 12, 6); g.fill(); text('D', mx - 16, my + 7, '#fff', 16); text('E', mx + 176, my + 7, YEL, 16); return
  }
  const i = Math.floor(t / 4) % 4, p = t / 4 - Math.floor(t / 4), nx = (i + 1) % 4, go = ease(clamp((p - .6) / .4)), fA = T.frets[i], fB = T.frets[nx], xf = f => f === 0 && lo === 0 ? x0 * .48 : x0 + (f - lo - .5) * fw, xo = off => { const a = T.kind === 'bar' ? xf(fA) : xf(fA + off), b = T.kind === 'bar' ? xf(fB) : xf(fB + off); return mir(a + (b - a) * go) }, late = miss && T.kind === 'shape', hold = p < .55, on = hold && p > (late ? .22 : .04), a = (p - (late ? .22 : .04)) * 4 * slotSec;
  const lost = T.kind === 'bar' && miss && fA > 0; for (let s = 0; s < 6; s++) { const mine = s < 3 && on && !(lost && s === 1); ring(s, T.kind === 'bar' ? fA : s ? fA + 2 : fA, mine ? a : 9, mine ? MINT : lost && s === 1 && on ? ORANGE : null) }
  text(T.names[i], W / 2, y0 - 21, '#fff', 22);
  if (T.kind === 'bar') { const z = miss ? Math.sin(Math.PI * go) * 20 : 0, open = !fA && !go, al = !fA ? go : !fB ? 1 - go : 1; if (!open) { const x = xo(0), w = R * .95; g.globalAlpha = al; g.fillStyle = '#0006'; g.beginPath(); g.roundRect(x - w + 4, Y(2) - R + 5, w * 2, Y(0) - Y(2) + 2 * R, w); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.fillStyle = hold ? MINT : YEL; g.beginPath(); if (miss) { g.moveTo(x - w, Y(0) + R - z); g.quadraticCurveTo(x - w + 26, Y(1), x - w, Y(2) - R - z); g.lineTo(x + w, Y(2) - R - z); g.quadraticCurveTo(x + w + 26, Y(1), x + w, Y(0) + R - z); g.closePath() } else g.roundRect(x - w, Y(2) - R, w * 2, Y(0) - Y(2) + 2 * R, w); g.fill(); g.stroke(); text(1, x + (miss ? 13 : 0), Y(1), INK, R); g.globalAlpha = 1 } if (lost && on) { g.strokeStyle = ORANGE; g.lineWidth = 4; g.beginPath(); g.arc(xo(0) + 13, Y(1), R * 1.15, 0, 7); g.stroke() } if (!fA && hold) for (const s of [0, 1, 2]) { g.strokeStyle = MINT; g.lineWidth = 3.5; g.beginPath(); g.arc(X(0), Y(s), R * .7, 0, 7); g.stroke() } return }
  const fg = [[0, 0, 1], [1, 2, 3], [2, 2, 4]], xs = fg.map(([, o2]) => xo(o2)); if (!miss) { g.strokeStyle = hold ? MINT : YEL; g.globalAlpha = .5; g.lineWidth = R * .8; g.beginPath(); g.moveTo(xs[0], Y(0)); g.lineTo(xs[1], Y(1)); g.lineTo(xs[2], Y(2)); g.stroke(); g.globalAlpha = 1 }
  fg.forEach(([s, , lab], j) => { const z = miss ? hold ? Math.max(0, 1 - p / (.06 + j * .07)) * 34 : (p > .55 ? Math.min(1, (p - .55) / .15) : 0) * 34 : 0, c = z > 3 ? ORANGE : hold ? MINT : YEL; g.fillStyle = '#0006'; g.beginPath(); g.ellipse(xs[j] + 3, Y(s) + 4, R * .9, R * .65, 0, 0, 7); g.fill(); g.beginPath(); g.arc(xs[j], Y(s) - z, R * (hold && !z ? 1.12 : 1), 0, 7); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); text(lab, xs[j], Y(s) - z + 1, INK, R * 1.1) })
}
const NMS = ['E', 'A', 'D', 'G', 'B', 'E'];
