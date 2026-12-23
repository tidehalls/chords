// The course: scales, jams, songs, daily drills and lessons. The app reads this file and draws everything from it.
// Notes are [string, fret], with string 0 = low E and 5 = high E.
const SCALES = {
  epent: { name: 'E minor pentatonic', where: 'open position', root: 4, notes: [[0,0],[0,3],[1,0],[1,2],[2,0],[2,2],[3,0],[3,2],[4,0],[4,3],[5,0],[5,3]] },
  apent: { name: 'A minor pentatonic', where: '5th fret, box 1', root: 9, notes: [[0,5],[0,8],[1,5],[1,7],[2,5],[2,7],[3,5],[3,7],[4,5],[4,8],[5,5],[5,8]] },
  anat: { name: 'A natural minor', where: '5th fret', root: 9, notes: [[0,5],[0,7],[0,8],[1,5],[1,7],[1,8],[2,5],[2,7],[3,4],[3,5],[3,7],[4,5],[4,6],[4,8],[5,5],[5,7],[5,8]] },
  roots: { name: 'Low E string roots', where: 'open to 10th fret', root: 4, names: true, notes: [[0,0],[0,1],[0,3],[0,5],[0,7],[0,8],[0,10]] },
  dpent: { name: 'D minor pentatonic', where: 'drop D, open position', root: 2, drop: true, notes: [[0,0],[0,3],[0,5],[1,0],[1,3],[2,0],[2,3],[2,5],[3,2],[3,5],[4,3]] }
};

const JAMS = {
  em: { name: 'E minor groove', scale: 'epent', prog: ['Em', 'Em', 'C', 'D'] },
  g: { name: 'Key of G', scale: 'epent', prog: ['G', 'D', 'Em', 'C'] },
  am: { name: 'A minor drive', scale: 'apent', prog: ['Am', 'G', 'C', 'Em'] },
  dm: { name: 'Drop D doom', scale: 'dpent', prog: ['Dm', 'Dm', 'C', 'Am'] }
};

// D = down, U = up, - = rest. pm marks palm muting.
const RHYTHMS = {
  down: { name: 'Steady downstrokes', beats: 'D-D-D-D-', say: 'One downstroke per beat. Let your arm swing like a pendulum.' },
  folk: { name: 'Down, down-up, up-down-up', beats: 'D-DU-UDU', say: 'Your hand never stops. On the gaps, it still moves but misses the strings.' },
  chug: { name: 'Palm-muted eighths', beats: 'DDDDDDDD', pm: true, say: 'Low E string only. Rest the side of your hand where the strings meet the bridge.' },
  alt: { name: 'Alternate picking', beats: 'DUDUDUDU', say: 'One open string. Down on the beat, up between. Small, even strokes.' },
  arp: { name: 'Picking across strings', beats: 'DDDDDD', say: 'Hold Em. Pick low E, G, B, high E, B, G, one string per count, and let them ring.' },
  bend: { name: 'Slow bends', beats: 'D---D---', say: 'G string, 7th fret. Pick, push up to the pitch of the 9th fret by the next beat, then ease it down.' },
  seven: { name: 'Seven-count chug', beats: 'DDDDDDD', group: [2, 2, 3], pm: true, say: 'Count 1-2, 1-2, 1-2-3. Hit the first note of each group harder.' }
};

const SONGS = {
  caravan: { t: 'Planet Caravan', a: 'Black Sabbath', q: 'Black Sabbath Planet Caravan', tune: 'Standard', style: 'Psychedelic metal',
    note: 'Sabbath at their quietest. The chords drift between Em and D the whole way, so all your attention can go to the groove.',
    goals: ['Loop Em and D without stopping', 'Strum it softly and evenly, all at one volume', 'Play along with the recording'] },
  horse: { t: 'A Horse with No Name', a: 'America', q: 'America Horse With No Name', tune: 'Standard', style: 'Folk rock',
    note: 'Two chords all the way through. The recording uses D6/9 where you play D. Plain D works while you settle in.',
    goals: ['Loop Em and D without stopping', 'Add the down, down-up, up-down-up strum', 'Play along with the recording'] },
  iron: { t: 'Iron Man', a: 'Black Sabbath', q: 'Black Sabbath Iron Man', tune: 'Standard', style: 'Classic metal',
    note: 'Slow, heavy power chords that slide along the neck. Learn the main riff first and leave the solo for later.',
    goals: ['Play the main riff slowly from the tab', 'Slide between chords without lifting off', 'Play the main riff along with the recording'] },
  sandman: { t: 'Enter Sandman', a: 'Metallica', q: 'Metallica Enter Sandman', tune: 'Standard', style: 'Classic metal',
    note: 'The clean intro is just a few notes, so it is a good test of even picking. The heavy riff adds palm muting.',
    goals: ['Clean intro, every note even', 'Heavy main riff at half speed', 'Main riff along with the recording'] },
  gold: { t: 'Heart of Gold', a: 'Neil Young', q: 'Neil Young Heart of Gold', tune: 'Standard', style: 'Folk rock',
    note: 'The verse loops Em, C, D, G: the four chords you just worked on.',
    goals: ['Loop Em, C, D, G in time', 'Add the intro on Em and D', 'Play a verse and chorus with the recording'] },
  nothing: { t: 'Nothing Else Matters (intro)', a: 'Metallica', q: 'Metallica Nothing Else Matters', tune: 'Standard', style: 'Metal ballad',
    note: 'It opens on open strings only, so your picking hand does all the work. Aim for the intro, not the full song.',
    goals: ['Open-string pattern, slow and even', 'Add the first fretted melody notes', 'Play the intro along with the recording'] },
  law: { t: 'Breaking the Law', a: 'Judas Priest', q: 'Judas Priest Breaking the Law', tune: 'Standard', style: 'Classic metal',
    note: 'The main riff is a melody built from the natural minor scale you just learned.',
    goals: ['Main riff at half speed', 'Verse chugs with palm muting', 'Play the full rhythm part with the recording'] },
  sober: { t: 'Sober', a: 'Tool', q: 'Tool Sober', tune: 'Drop D', style: 'Prog metal',
    note: 'One of the friendlier ways into Tool. Pick a drop D tab rather than a drop C or drop B version.',
    goals: ['Main riff slowly from the tab', 'Chorus power chords with one finger', 'Play the riff and chorus with the recording'] },
  credits: { t: 'Ending Credits', a: 'Opeth', q: 'Opeth Ending Credits', tune: 'Standard', style: 'Prog',
    note: 'Fans on one Opeth forum call it the simplest song to play, though tab sites rate it intermediate. Start with the chords and add the melody later.',
    goals: ['Play the opening chord loop', 'Learn the first phrase of the melody', 'Play the chords along with the recording'] },
  skull: { t: 'Crystal Skull', a: 'Mastodon', q: 'Mastodon Crystal Skull', tune: 'Check the tab, usually tuned down', style: 'Prog metal',
    note: 'A real stretch goal. It leans on alternate picking and an unusual 6/8 feel. Take one riff at a time.',
    goals: ['First riff at half speed', 'First riff at three-quarter speed', 'Two riffs back to back'] },
  cirice: { t: 'Cirice', a: 'Ghost', q: 'Ghost Cirice', tune: 'D standard (every string down two frets)', style: 'Doom and melodic metal',
    note: 'The main riff borrows notes from more than one scale, so the hard part is remembering it. Learn it in short pieces.',
    goals: ['Clean intro, letting the notes ring', 'Main riff at half speed, from memory', 'Rhythm guitar with the recording, solo aside'] },
  cirsolo: { t: 'Cirice: the solo', a: 'Ghost', q: 'Ghost Cirice', tune: 'D standard (every string down two frets)', style: 'Lead guitar',
    note: 'It starts around the four-minute mark. Work on one phrase a week. Tabbers note that the second solo is a synth, so the guitar one is your target.',
    goals: ['First phrase at half speed, bends in tune', 'The whole solo at three-quarter speed', 'The whole song with the recording, solo included'] }
};

// Daily drills. Lessons unlock them, and "Today" rotates through whichever you did longest ago.
const DRILLS = {
  wake: { name: 'Chord wake-up', steps: [['check', 'Em', 30], ['check', 'Am', 30], ['check', 'D', 30]] },
  changes: { name: 'Quick changes', steps: [['switch', 'Em-Am', 60], ['switch', 'Am-D', 60]] },
  strum: { name: 'Strumming clock', steps: [['rhythm', 'folk', 60], ['play', ['Em', 'D'], 60]] },
  power: { name: 'Power chord hops', steps: [['switch', 'E5-A5', 60], ['switch', 'A5-D5', 60]] },
  chug: { name: 'Chug builder', steps: [['rhythm', 'chug', 120]] },
  roots: { name: 'Find the roots', steps: [['scale', 'roots', 120]] },
  epent: { name: 'E minor pentatonic', steps: [['scale', 'epent', 120]] },
  pick: { name: 'Even picking', steps: [['rhythm', 'alt', 120]] },
  jamem: { name: 'Jam in E minor', steps: [['jam', 'em', 150]] },
  cg: { name: 'C and G changes', steps: [['switch', 'Am-C', 60], ['switch', 'G-C', 60]] },
  four: { name: 'Four-chord loop', steps: [['play', ['G', 'D', 'Em', 'C'], 120]] },
  jamg: { name: 'Jam in G', steps: [['jam', 'g', 150]] },
  apent: { name: 'A minor pentatonic', steps: [['scale', 'apent', 120]] },
  anat: { name: 'A natural minor', steps: [['scale', 'anat', 150]] },
  jamam: { name: 'Jam in A minor', steps: [['jam', 'am', 150]] },
  arp: { name: 'String crossing', steps: [['rhythm', 'arp', 120]] },
  seven: { name: 'Count in seven', steps: [['rhythm', 'seven', 90], ['play', ['E5', 'D5'], 60, { meter: 7 }]] },
  bend: { name: 'Bends in tune', steps: [['rhythm', 'bend', 120]] },
  jamd: { name: 'Drop D jam', drop: true, steps: [['tune', 'drop', 40], ['jam', 'dm', 150]] }
};

const L_JG = 'https://justinguitar.com/', L_JC = 'https://community.justinguitar.com/t/', L_GW = 'https://www.guitarworld.com/lessons/';

// goals: {switch, n} and {scale} and {check} are ticked by the app when it hears them. {say} is yours to judge.
const COURSE = [
  { id: 'm1', name: 'Wake the hands', about: 'Get your fingertips, changes and strumming back.',
    src: [['JustinGuitar forum: back after a year', L_JC + 'how-to-effectively-resume-learning-after-a-year-long-break/395796'], ['Tony Polecastro: 10 minutes a day', 'https://tonypolecastro.com/?p=2164122'], ['Guitar9: after a long break', 'https://www.guitar9.com/node/6463']],
    lessons: [
      { id: 'clear', name: 'Clear notes', pic: 'Em', learn: ['Begin a little below where you left off. Players who came back after a year agree on this: rerun the basics, race through what still feels easy, and slow down where it feels rough.', 'Your fingertips have gone soft. Short daily sessions rebuild them, so stop if it hurts and come back tomorrow.'],
        goals: [{ check: ['Em', 'Am', 'D'], say: 'Every string rings on Em, Am and D' }], steps: [['check', 'Em', 45], ['check', 'Am', 45], ['check', 'D', 45], ['switch', 'Em-Am', 60], ['play', ['Em', 'Am'], 90]], unlock: ['wake'] },
      { id: 'first', name: 'First changes', pic: 'Am', learn: ['Speed comes from landing all your fingers together, not from moving faster. Watch "Learn the move" on each pair before you count.', 'Count only the clean ones.'],
        goals: [{ switch: 'Em-Am', n: 20 }, { switch: 'Am-D', n: 15 }], steps: [['switch', 'Em-Am', 60], ['switch', 'Am-D', 60], ['switch', 'D-Em', 60], ['play', ['Em', 'Am', 'D', 'Em'], 120]], unlock: ['changes'] },
      { id: 'strum', name: 'Strum like a clock', pic: 'D', learn: ['Your strumming hand is the drummer. Keep it swinging down and up the whole time, even when it misses the strings on purpose.', 'If a chord change is late, let it be late. Never stop the hand.'],
        goals: [{ say: 'Two minutes of Em and D without stopping' }], steps: [['rhythm', 'down', 45], ['rhythm', 'folk', 90], ['play', ['Em', 'D'], 150, { bpm: 60 }]], unlock: ['strum'] },
      { id: 's-caravan', name: 'Song: Planet Caravan', song: 'caravan', pic: 'Em', learn: ['Your first full song back, and it is Black Sabbath. Two chords you already know, played slow and hazy.', 'Playing softly is harder than playing loud. Keep the hand swinging and let the pick barely brush the strings.'],
        steps: [['switch', 'D-Em', 60], ['rhythm', 'folk', 45, { bpm: 60 }], ['song', 'caravan', 240]] }
    ] },
  { id: 'm2', name: 'Riff engine', about: 'Power chords, palm muting and your first metal riff.',
    src: [['Guitar World: power chords', L_GW + 'power-chords'], ['Riffhard: easy metal riffs', 'https://www.riffhard.com/?p=39090'], ['MuseScore: power chord shapes', 'https://musescore.com/articles/materials/guitar/power-chords']],
    lessons: [
      { id: 'power', name: 'Power chords', pic: 'E5', learn: ['A power chord is just the root and the fifth. No major or minor, which is why it stays tight under distortion.', 'Half the skill is silence. Let your index lie lightly over the strings you are not using.'],
        goals: [{ switch: 'E5-A5', n: 25 }, { switch: 'A5-D5', n: 20 }], steps: [['check', 'E5', 30], ['check', 'A5', 30], ['check', 'D5', 30], ['switch', 'E5-A5', 60], ['switch', 'A5-D5', 60], ['play', ['E5', 'D5', 'A5', 'E5'], 60]], unlock: ['power'] },
      { id: 'chug', name: 'Palm muting', pic: 'E5', learn: ['Rest the fleshy side of your picking hand right where the strings meet the bridge. Too far forward and the note dies. Too far back and it rings.', 'Relax your grip on the pick. Tension is what makes chugs uneven.'],
        goals: [{ say: 'One minute of even chugs at 80 bpm' }], steps: [['rhythm', 'chug', 120, { bpm: 60 }], ['rhythm', 'chug', 90, { bpm: 80 }], ['play', ['E5', 'E5', 'D5', 'A5'], 120]], unlock: ['chug'] },
      { id: 'roots', name: 'Move the shape', pic: 'roots', learn: ['The same power chord shape works anywhere. Your index on the low E string names the chord: 3rd fret is G5, 5th is A5, 7th is B5. Your ring finger goes two frets higher on the next string.', 'Learn where the letters live and you can read almost any riff.'],
        goals: [{ scale: 'roots' }], steps: [['scale', 'roots', 150], ['switch', 'E5-A5', 60], ['rhythm', 'chug', 90]], unlock: ['roots'] },
      { id: 's-iron', name: 'Song: Iron Man', song: 'iron', pic: 'roots', learn: ['It appears on nearly every beginner metal list for a reason: it is slow, heavy, and made entirely of the shape you just learned to move.'],
        steps: [['scale', 'roots', 60], ['rhythm', 'chug', 45], ['song', 'iron', 240]] }
    ] },
  { id: 'm3', name: 'First scale', about: 'Five notes, no wrong ones, and your first jam.',
    src: [['JustinGuitar: minor pentatonic', L_JG + 'guitar-lessons/minor-pentatonic-how-why-sc-302'], ['Guitar World: pentatonic riffs', L_GW + 'beginner-guitar-how-to-play-minor-pentatonic-riffs'], ['JustinGuitar forum: first improvising', L_JC + 'first-steps-in-blues-improvisation-using-minor-pentatonic-scale-pattern-1/78164/4']],
    lessons: [
      { id: 'epent', name: 'E minor pentatonic', pic: 'epent', learn: ['Two notes per string, all in the first three frets. Orange notes are E, your home base.', 'Turn the microphone on and the app waits for each note, so go as slowly as you like.'],
        goals: [{ scale: 'epent' }], steps: [['scale', 'epent', 240], ['play', ['Em', 'D'], 90]], unlock: ['epent'] },
      { id: 'pick', name: 'Pick both ways', pic: 'epent', learn: ['Down on the beat, up between. Alternate picking doubles your speed without moving your hand any faster.', 'Practice it on one open string first, then take it to the scale.'],
        goals: [{ say: 'The whole scale with strict down-up picking' }], steps: [['rhythm', 'alt', 90, { bpm: 60 }], ['scale', 'epent', 180], ['rhythm', 'alt', 60, { bpm: 75 }]], unlock: ['pick'] },
      { id: 'jamem', name: 'Your first jam', pic: 'epent', learn: ['This is the part you said you enjoy. The app plays the chords, and you fill in the scale. Mint notes belong to the chord playing right now.', 'Use only three or four notes. Play a short phrase, leave a gap, then answer it. End on E whenever you feel lost.'],
        goals: [{ say: 'Ended five phrases on E' }], steps: [['scale', 'epent', 60], ['jam', 'em', 300]], unlock: ['jamem'] },
      { id: 's-sandman', name: 'Song: Enter Sandman', song: 'sandman', pic: 'epent', learn: ['Very few notes, and every one has to sit in the right place. It pulls your picking and palm muting together.'],
        steps: [['rhythm', 'alt', 45], ['rhythm', 'chug', 45], ['song', 'sandman', 270]] }
    ] },
  { id: 'm4', name: 'Play in a key', about: 'C and G, the four-chord loop, and scales that fit.',
    src: [['Guitar World: two G shapes', L_GW + 'chords/two-essential-g-chord-shapes'], ['Guitar World: chords and target notes', 'https://guitarworld.com/lessons/techniques/how-to-get-out-of-the-pentatonic-rut'], ['Lauren Bateman: Heart of Gold', 'https://www.laurenbateman.com/?p=4093']],
    lessons: [
      { id: 'c', name: 'C from A minor', pic: 'C', learn: ['You already have two thirds of C. From Am, only your ring finger moves.'],
        goals: [{ switch: 'Am-C', n: 25 }], steps: [['check', 'C', 60], ['switch', 'Am-C', 60], ['switch', 'Am-C', 60], ['play', ['Am', 'C'], 120]] },
      { id: 'g', name: 'G and the hard change', pic: 'G', learn: ['G to C is the change that stops most people. Let your ring finger lead and the others will follow.', 'Then loop G, D, Em, C. A huge number of songs live inside those four chords.'],
        goals: [{ switch: 'G-C', n: 20 }], steps: [['check', 'G', 45], ['switch', 'G-C', 60], ['switch', 'G-C', 60], ['play', ['G', 'D', 'Em', 'C'], 150]], unlock: ['cg', 'four'] },
      { id: 'jamg', name: 'Jam across a key', pic: 'epent', learn: ['The key of G holds G, Am, Bm, C, D and Em. E minor pentatonic uses only notes from that key, so your scale already fits every chord in the loop.', 'Now aim. When the chord changes, try to land on a mint note. That is what makes a solo sound like it belongs to the song.'],
        goals: [{ say: 'Landed on a mint note at four chord changes' }], steps: [['play', ['G', 'D', 'Em', 'C'], 60], ['jam', 'g', 300]], unlock: ['jamg'] },
      { id: 's-gold', name: 'Song: Heart of Gold', song: 'gold', pic: 'G', learn: ['The whole verse is the loop you just drilled, in a new order. Once it is steady, try your pentatonic scale over the recording.'],
        steps: [['switch', 'G-C', 60], ['rhythm', 'folk', 45], ['song', 'gold', 270]] }
    ] },
  { id: 'm5', name: 'Up the neck', about: 'The 5th fret box, the natural minor scale and cleaner picking.',
    src: [['JustinGuitar: minor pentatonic', L_JG + 'guitar-lessons/minor-pentatonic-how-why-sc-302'], ['Gear Gods: beginner metal riffs', 'https://geargods.net/guitar-lessons/the-25-greatest-metal-riffs-for-beginners'], ['JustinGuitar forum: Nothing Else Matters', L_JC + 'metallica-nothing-else-matters-intro/77465']],
    lessons: [
      { id: 'apent', name: 'The famous box', pic: 'apent', learn: ['The same five-note idea, moved to the 5th fret with no open strings. That makes it movable: slide it anywhere and the key changes with you.', 'Use your index for the 5th fret, ring for the 7th and pinky for the 8th.'],
        goals: [{ scale: 'apent' }], steps: [['scale', 'apent', 300], ['play', ['Am', 'C'], 60]], unlock: ['apent'] },
      { id: 'anat', name: 'Natural minor', pic: 'anat', learn: ['Add two notes to the box and you get the full minor scale. Those two extra notes carry most of the darkness in metal.', 'Your hand shifts back one fret on the G string. Take that spot slowly.'],
        goals: [{ scale: 'anat' }], steps: [['scale', 'anat', 300], ['rhythm', 'alt', 60]], unlock: ['anat'] },
      { id: 'jamam', name: 'Jam in A minor', pic: 'apent', learn: ['Same game, new place on the neck. Take one small lick you like and squeeze it: repeat it, stretch it, shorten it, start it on a different beat.'],
        goals: [{ say: 'Built three variations of one lick' }], steps: [['scale', 'apent', 60], ['jam', 'am', 300]], unlock: ['jamam'] },
      { id: 's-nothing', name: 'Song: Nothing Else Matters', song: 'nothing', pic: 'Em', learn: ['Aim for the intro only. Learners often spend a month of five-minute sessions on it, so be patient with yourself.', 'The app counts it in six. Let every string ring into the next.'],
        steps: [['rhythm', 'arp', 90, { bpm: 50 }], ['song', 'nothing', 300]], unlock: ['arp'] },
      { id: 's-law', name: 'Song: Breaking the Law', song: 'law', pic: 'anat', learn: ['Here is your natural minor scale working for a living, as one of the most recognizable riffs in metal.'],
        steps: [['scale', 'anat', 60], ['rhythm', 'chug', 45], ['song', 'law', 270]] }
    ] },
  { id: 'm6', name: 'Go prog', about: 'Drop D, odd meters and the bands you came for.',
    src: [['MusicRadar: play like Adam Jones', 'https://www.musicradar.com/how-to/tool-guitar-lesson-adam-jones'], ['MusicRadar: Mastodon riffing', 'https://www.musicradar.com/how-to/learn-mastodons-killer-riffing-techniques'], ['Opeth fans: easiest songs', 'https://ultimatemetal.com/threads/mostest-easiest-opeth-songs-on-guitar.461096/page-3']],
    lessons: [
      { id: 'drop', name: 'Drop D', drop: true, pic: 'dpent', learn: ['Tune only your low E string down to D. It is a core part of the Tool sound.', 'Now one finger laid flat across the three thickest strings is a power chord. Slide it around and you have instant riffs.'],
        goals: [{ say: 'One-finger power chords at frets 0, 3 and 5, all clean' }], steps: [['tune', 'drop', 60], ['rhythm', 'chug', 120], ['scale', 'dpent', 180]] },
      { id: 'seven', name: 'Count in seven', pic: 'E5', learn: ['Odd meters stop being scary once you group them. Seven is 2 + 2 + 3. Say it out loud before you play it.', 'You will trip at first. The win is finding the "one" again without stopping.'],
        goals: [{ say: 'One minute in seven without losing the one' }], steps: [['rhythm', 'seven', 120, { bpm: 60 }], ['play', ['E5', 'D5'], 120, { meter: 7 }], ['rhythm', 'seven', 60, { bpm: 80 }]], unlock: ['seven'] },
      { id: 'jamd', name: 'Drop D jam', drop: true, pic: 'dpent', learn: ['Let the low open D ring underneath while you pick out the scale above it. Drones like that are half of what makes this style feel huge.'],
        goals: [{ scale: 'dpent' }, { say: 'Found one riff worth keeping' }], steps: [['tune', 'drop', 40], ['scale', 'dpent', 90], ['jam', 'dm', 270]], unlock: ['jamd'] },
      { id: 's-sober', name: 'Song: Sober', song: 'sober', drop: true, pic: 'dpent', learn: ['Your first Tool song. Everything in it is something you have practiced: drop D, palm muting and patience.'],
        steps: [['tune', 'drop', 40], ['rhythm', 'chug', 45], ['song', 'sober', 300]] },
      { id: 's-boss', name: 'Boss level', song: 'credits', extra: 'skull', pic: 'Em', learn: ['Opeth for the melodic side of you, Mastodon for the heavy side. Finish the Opeth goals to open the last module, the one you asked for. Mastodon stays open as a side quest.'],
        steps: [['jam', 'em', 60], ['song', 'credits', 300]] }
    ] },
  { id: 'm7', name: 'Cirice', about: 'Your big one: Ghost, from the first riff to the solo.',
    src: [['Total Guitar: riff of the month, Cirice', 'https://www.everand.com/article/450093809/Riff-Of-The-Month-Ghost-Cirice'], ['Guitar World: how to bend', L_GW + 'techniques/how-to-bend-guitar-strings'], ['Cirice solo tab, rated intermediate', 'https://tabs.ultimate-guitar.com/tab/ghost/cirice-tabs-1767999']],
    lessons: [
      { id: 'bend', name: 'Bends in tune', pic: 'apent', learn: ['The solo sings because of its bends, and a bend only sings if it lands on the note. This is the one skill the course has not covered yet.', 'Two minutes a day is plenty. Bends are hard on fingertips, so stop when they get sore.'],
        goals: [{ say: 'Ten bends in a row that reach the target note' }], steps: [['rhythm', 'bend', 120, { bpm: 60 }], ['scale', 'apent', 90], ['jam', 'am', 150]], unlock: ['bend'] },
      { id: 's-cirice', name: 'Song: Cirice, the riffs', song: 'cirice', pic: 'anat', learn: ['Ghost tune every string down two frets, to D standard. The shapes you know stay the same and everything sounds lower and heavier.', 'Spend as long here as you need. Knowing the riffs by heart is what frees you up for the solo.'],
        steps: [['scale', 'anat', 60], ['tune', 'dstd', 75], ['rhythm', 'chug', 45], ['song', 'cirice', 300]] },
      { id: 's-cirsolo', name: 'Song: Cirice, the solo', song: 'cirsolo', pic: 'apent', learn: ['This is the one you came for. Slow the tab down to half speed, loop two bars, and only add the next two when those feel boring.', 'Get the bends in tune before you get them fast.'],
        steps: [['rhythm', 'bend', 90], ['tune', 'dstd', 60], ['song', 'cirsolo', 360]] }
    ] }
];
