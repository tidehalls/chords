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
  mid: { t: 'Midnight On the Interstate', a: 'Trampled By Turtles', q: 'Trampled By Turtles Midnight On the Interstate', u: 'https://www.chordintel.com/songs/midnight-on-the-interstate-trampled-by-turtles/?lang=en', tune: 'Standard, capo on fret 2', style: 'Bluegrass and folk',
    note: 'Mostly D and G, back and forth, at an easy pace. If the sheet shows Dsus4, that is D with your pinky added on the thinnest string, 3rd fret.',
    tone: 'Neck pickup, clean, tone rolled back a little.',
    goals: ['Loop D and G without stopping', 'Add the down, down-up, up-down-up strum', 'Play along with the recording'] },
  joy: { t: 'Joy', a: 'Against Me!', q: 'Against Me! Joy', u: 'https://tabs.ultimate-guitar.com/tab/against-me/joy-chords-1027767', tune: 'Half a step down', style: 'Folk punk',
    note: 'A bonus song with three chords: D, G and A. In standard tuning it works on your own, but to play with the recording, tune every string down one fret.',
    tone: 'Both pickups, just a touch of breakup.',
    goals: ['Change between D, G and A in time', 'Play it start to finish', 'Play along with the recording'] },
  comeout: { t: 'Come Out and Play', a: 'The Offspring', q: 'The Offspring Come Out and Play', tune: 'Standard', style: 'Punk rock',
    note: 'Power chords that move around the neck as one solid shape. Learn the chord riff first and save the high lead lick for later.',
    tone: 'Bridge pickup, crunchy. P-90s were made for this.',
    goals: ['Chord riff slowly from the tab', 'Move between chords without losing the shape', 'Play the riff along with the recording'] },
  sandman: { t: 'Enter Sandman', a: 'Metallica', q: 'Metallica Enter Sandman', tune: 'Standard', style: 'Classic metal',
    note: 'The clean intro is just a few notes, so it is a good test of even picking. The heavy riff adds palm muting.',
    tone: 'Neck pickup and clean for the intro, bridge pickup and high gain for the riff. Turn your volume down in the gaps if the pickups hum.',
    goals: ['Clean intro, every note even', 'Heavy main riff at half speed', 'Main riff along with the recording'] },
  alone: { t: 'Alone', a: 'Trampled By Turtles', q: 'Trampled By Turtles Alone', u: 'https://tabs.ultimate-guitar.com/tab/trampled-by-turtles/alone-tabs-2887052', tune: 'Standard, capo on fret 5', style: 'Bluegrass and folk',
    note: 'With the capo on fret 5 you play the shapes you know and it sounds in C. If a chord sheet has no capo, swap its C, F, G and Am for G, C, D and Em.',
    tone: 'Neck pickup, clean, tone rolled back a little.',
    goals: ['Change between G and C in time', 'Play a verse from the sheet', 'Play along with the recording'] },
  nutshell: { t: 'Nutshell', a: 'Alice In Chains', q: 'Alice In Chains Nutshell', tune: 'Half a step down', style: 'Acoustic grunge',
    note: 'Four chords loop the whole way: Em7, G, D and Cadd9. On Em7, G and Cadd9, ring and pinky can stay parked on the 3rd fret of the two thinnest strings.',
    tone: 'Both pickups, clean, with a little reverb.',
    goals: ['Loop the four chords in time', 'Pick them string by string and let them ring', 'Play along with the recording'] },
  strangers: { t: "Don't Talk to Strangers", a: 'Dio', q: "Dio Don't Talk to Strangers", tune: 'Tabs disagree: standard or half a step down', style: 'Classic metal',
    note: 'It opens clean and quiet, then turns heavy. The intro is your goal. If it sounds off against the recording, tune every string down one fret.',
    tone: 'Neck pickup and clean for the intro, bridge pickup and crunch when it turns heavy.',
    goals: ['Clean intro, slow and even', 'Heavy verse riff at half speed', 'Play the intro with the recording'] },
  stink: { t: 'Stinkfist', a: 'Tool', q: 'Tool Stinkfist', tune: 'Drop D', style: 'Prog metal',
    note: 'Drop D power chords and a heavy, repeating groove. Tab sites rate it intermediate, so take one riff at a time.',
    tone: 'Bridge pickup, medium gain. Too much gain blurs drop D chords and brings up the hum.',
    goals: ['Main riff slowly from the tab', 'Chorus chords at half speed', 'Play the main riff with the recording'] },
  conceive: { t: 'Conceiving You', a: 'Riverside', q: 'Riverside Conceiving You', tune: 'D standard (every string down two frets)', style: 'Prog ballad',
    note: 'It opens on an Am9 shape, close to the Am you know. Some sheets write the chords at sounding pitch, so Gm9 there means play Am9.',
    tone: 'Neck pickup, clean, with reverb. Lower tunings feel loose on a short-scale guitar. If notes wobble or buzz, a set of 11s helps.',
    goals: ['Play the opening chords from the tab', 'Get through a verse without stopping', 'Play the chords along with the recording'] },
  faith: { t: 'Faith', a: 'Ghost', q: 'Ghost Faith', tune: 'D standard (every string down two frets)', style: 'Melodic metal',
    note: 'A warm-up for Cirice in the same tuning, and a real stretch. Take one riff at a time.',
    tone: 'Bridge pickup, high gain. Lower tunings feel loose on a short-scale guitar. If notes wobble or buzz, a set of 11s helps.',
    goals: ['First riff at half speed', 'First riff at three-quarter speed', 'Two riffs back to back'] },
  cirice: { t: 'Cirice', a: 'Ghost', q: 'Ghost Cirice', tune: 'D standard (every string down two frets)', style: 'Doom and melodic metal',
    note: 'The main riff borrows notes from more than one scale, so the hard part is remembering it. Learn it in short pieces.',
    tone: 'Neck pickup and clean for the intro, bridge pickup and gain for the riff. Lower tunings feel loose on a short-scale guitar. If notes wobble or buzz, a set of 11s helps.',
    goals: ['Clean intro, letting the notes ring', 'Main riff at half speed, from memory', 'Rhythm guitar with the recording, solo aside'] },
  cirsolo: { t: 'Cirice: the solo', a: 'Ghost', q: 'Ghost Cirice', tune: 'D standard (every string down two frets)', style: 'Lead guitar',
    note: 'It starts around the four-minute mark. Work on one phrase a week. Tabbers note that the second solo is a synth, so the guitar one is your target.',
    tone: 'Try the neck pickup for a smooth lead sound, the bridge pickup if you want more bite.',
    goals: ['First phrase at half speed, bends in tune', 'The whole solo at three-quarter speed', 'The whole song with the recording, solo included'] }
};

// Daily drills. Lessons unlock them, and "Today" rotates through whichever you did longest ago.
const DRILLS = {
  wake: { name: 'Chord wake-up', steps: [['check', 'Em', 30], ['check', 'Am', 30], ['check', 'D', 30]] },
  changes: { name: 'Quick changes', steps: [['switch', 'Em-Am', 60], ['switch', 'Am-D', 60]] },
  dg: { name: 'D and G changes', steps: [['switch', 'D-G', 60], ['play', ['D', 'G'], 60]] },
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
      { id: 'dg', name: 'Add G', pic: 'G', learn: ['One new chord and you can play your first song. Your ring finger is the guide: on D it presses the 3rd fret of the B string, and for G it moves one string over, same fret.', 'You will meet G again later with a harder change, so this is a head start.'],
        goals: [{ switch: 'D-G', n: 15 }], steps: [['check', 'G', 60], ['switch', 'D-G', 60], ['switch', 'D-G', 60], ['play', ['D', 'G'], 120, { bpm: 60 }]], unlock: ['dg'] },
      { id: 's-mid', name: 'Song: Midnight On the Interstate', song: 'mid', pic: 'D', learn: ['Your first full song back comes straight from your own library. Two chords do nearly all the work.', 'It uses your capo. Clamp it on just behind the 2nd fret, straight and snug, then check your tuning. From there, play D and G exactly as usual.'],
        steps: [['switch', 'D-G', 60], ['rhythm', 'folk', 45, { bpm: 70 }], ['tune', 'capo2', 40], ['song', 'mid', 240]] }
    ] },
  { id: 'm2', name: 'Riff engine', about: 'Power chords, palm muting and your first riff song.',
    src: [['Guitar World: power chords', L_GW + 'power-chords'], ['Riffhard: easy metal riffs', 'https://www.riffhard.com/?p=39090'], ['MuseScore: power chord shapes', 'https://musescore.com/articles/materials/guitar/power-chords']],
    lessons: [
      { id: 'power', name: 'Power chords', pic: 'E5', learn: ['A power chord is just the root and the fifth. No major or minor, which is why it stays tight under distortion.', 'Half the skill is silence. Let your index lie lightly over the strings you are not using.'],
        goals: [{ switch: 'E5-A5', n: 25 }, { switch: 'A5-D5', n: 20 }], steps: [['check', 'E5', 30], ['check', 'A5', 30], ['check', 'D5', 30], ['switch', 'E5-A5', 60], ['switch', 'A5-D5', 60], ['play', ['E5', 'D5', 'A5', 'E5'], 60]], unlock: ['power'] },
      { id: 'chug', name: 'Palm muting', pic: 'E5', learn: ['Rest the fleshy side of your picking hand right where the strings meet the bridge. Too far forward and the note dies. Too far back and it rings.', 'Relax your grip on the pick. Tension is what makes chugs uneven.'],
        goals: [{ say: 'One minute of even chugs at 80 bpm' }], steps: [['rhythm', 'chug', 120, { bpm: 60 }], ['rhythm', 'chug', 90, { bpm: 80 }], ['play', ['E5', 'E5', 'D5', 'A5'], 120]], unlock: ['chug'] },
      { id: 'roots', name: 'Move the shape', pic: 'roots', learn: ['The same power chord shape works anywhere. Your index on the low E string names the chord: 3rd fret is G5, 5th is A5, 7th is B5. Your ring finger goes two frets higher on the next string.', 'Learn where the letters live and you can read almost any riff.'],
        goals: [{ scale: 'roots' }], steps: [['scale', 'roots', 150], ['switch', 'E5-A5', 60], ['rhythm', 'chug', 90]], unlock: ['roots'] },
      { id: 's-comeout', name: 'Song: Come Out and Play', song: 'comeout', pic: 'roots', learn: ['The whole song leans on one skill: moving a power chord shape as a single unit. That is what you just learned.'],
        steps: [['scale', 'roots', 60], ['rhythm', 'chug', 45], ['song', 'comeout', 240]] }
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
    src: [['Guitar World: two G shapes', L_GW + 'chords/two-essential-g-chord-shapes'], ['Guitar World: chords and target notes', 'https://guitarworld.com/lessons/techniques/how-to-get-out-of-the-pentatonic-rut'], ['Trampled By Turtles: Alone, capo 5', 'https://tabs.ultimate-guitar.com/tab/trampled-by-turtles/alone-tabs-2887052']],
    lessons: [
      { id: 'c', name: 'C from A minor', pic: 'C', learn: ['You already have two thirds of C. From Am, only your ring finger moves.'],
        goals: [{ switch: 'Am-C', n: 25 }], steps: [['check', 'C', 60], ['switch', 'Am-C', 60], ['switch', 'Am-C', 60], ['play', ['Am', 'C'], 120]] },
      { id: 'g', name: 'G and the hard change', pic: 'G', learn: ['You already have G from your first song. G to C is the change that stops most people. Let your ring finger lead and the others will follow.', 'Then loop G, D, Em, C. A huge number of songs live inside those four chords.'],
        goals: [{ switch: 'G-C', n: 20 }], steps: [['check', 'G', 45], ['switch', 'G-C', 60], ['switch', 'G-C', 60], ['play', ['G', 'D', 'Em', 'C'], 150]], unlock: ['cg', 'four'] },
      { id: 'jamg', name: 'Jam across a key', pic: 'epent', learn: ['The key of G holds G, Am, Bm, C, D and Em. E minor pentatonic uses only notes from that key, so your scale already fits every chord in the loop.', 'Now aim. When the chord changes, try to land on a mint note. That is what makes a solo sound like it belongs to the song.'],
        goals: [{ say: 'Landed on a mint note at four chord changes' }], steps: [['play', ['G', 'D', 'Em', 'C'], 60], ['jam', 'g', 300]], unlock: ['jamg'] },
      { id: 's-alone', name: 'Song: Alone', song: 'alone', extra: 'joy', pic: 'G', learn: ['One of your most played songs, and with a capo on fret 5 it falls into the shapes you just drilled.', 'Joy is a bonus. It adds A, which you can check in the Library first.'],
        steps: [['switch', 'G-C', 60], ['rhythm', 'folk', 45], ['tune', 'capo5', 40], ['song', 'alone', 270]] }
    ] },
  { id: 'm5', name: 'Up the neck', about: 'The 5th fret box, the natural minor scale and cleaner picking.',
    src: [['JustinGuitar: minor pentatonic', L_JG + 'guitar-lessons/minor-pentatonic-how-why-sc-302'], ['Gear Gods: beginner metal riffs', 'https://geargods.net/guitar-lessons/the-25-greatest-metal-riffs-for-beginners'], ['Nutshell chords, rated beginner', 'https://tabs.ultimate-guitar.com/tab/alice-in-chains/nutshell-chords-127561']],
    lessons: [
      { id: 'apent', name: 'The famous box', pic: 'apent', learn: ['The same five-note idea, moved to the 5th fret with no open strings. That makes it movable: slide it anywhere and the key changes with you.', 'Use your index for the 5th fret, ring for the 7th and pinky for the 8th.'],
        goals: [{ scale: 'apent' }], steps: [['scale', 'apent', 300], ['play', ['Am', 'C'], 60]], unlock: ['apent'] },
      { id: 'anat', name: 'Natural minor', pic: 'anat', learn: ['Add two notes to the box and you get the full minor scale. Those two extra notes carry most of the darkness in metal.', 'Your hand shifts back one fret on the G string. Take that spot slowly.'],
        goals: [{ scale: 'anat' }], steps: [['scale', 'anat', 300], ['rhythm', 'alt', 60]], unlock: ['anat'] },
      { id: 'jamam', name: 'Jam in A minor', pic: 'apent', learn: ['Same game, new place on the neck. Take one small lick you like and squeeze it: repeat it, stretch it, shorten it, start it on a different beat.'],
        goals: [{ say: 'Built three variations of one lick' }], steps: [['scale', 'apent', 60], ['jam', 'am', 300]], unlock: ['jamam'] },
      { id: 's-nutshell', name: 'Song: Nutshell', song: 'nutshell', pic: 'Em', learn: ['Four chords, one loop, and nowhere to hide. Strum it first, then pick through each chord and let every string ring into the next.', 'Alice In Chains tune down half a step here. Every string drops by one fret, and the shapes stay the same.'],
        steps: [['switch', 'G-C', 45], ['rhythm', 'arp', 75, { bpm: 50 }], ['tune', 'eb', 60], ['song', 'nutshell', 300]], unlock: ['arp'] },
      { id: 's-strangers', name: "Song: Don't Talk to Strangers", song: 'strangers', pic: 'anat', learn: ['Half clean picking, half heavy riffing, so it uses both hands you have been training. Spend your time on the intro first.', 'It is in D minor. That is the minor scale you just learned, moved up so your index starts at the 10th fret.'],
        steps: [['scale', 'anat', 60], ['rhythm', 'arp', 45], ['song', 'strangers', 270]] }
    ] },
  { id: 'm6', name: 'Go prog', about: 'Drop D, odd meters and the bands you came for.',
    src: [['MusicRadar: play like Adam Jones', 'https://www.musicradar.com/how-to/tool-guitar-lesson-adam-jones'], ['MusicRadar: Mastodon riffing', 'https://www.musicradar.com/how-to/learn-mastodons-killer-riffing-techniques'], ['Conceiving You chords', 'https://www.chords-and-tabs.net/song/name/riverside-conceiving-you-2']],
    lessons: [
      { id: 'drop', name: 'Drop D', drop: true, pic: 'dpent', learn: ['Tune only your low E string down to D. It is a core part of the Tool sound.', 'Now one finger laid flat across the three thickest strings is a power chord. Slide it around and you have instant riffs.'],
        goals: [{ say: 'One-finger power chords at frets 0, 3 and 5, all clean' }], steps: [['tune', 'drop', 60], ['rhythm', 'chug', 120], ['scale', 'dpent', 180]] },
      { id: 'seven', name: 'Count in seven', pic: 'E5', learn: ['Odd meters stop being scary once you group them. Seven is 2 + 2 + 3. Say it out loud before you play it.', 'You will trip at first. The win is finding the "one" again without stopping.'],
        goals: [{ say: 'One minute in seven without losing the one' }], steps: [['rhythm', 'seven', 120, { bpm: 60 }], ['play', ['E5', 'D5'], 120, { meter: 7 }], ['rhythm', 'seven', 60, { bpm: 80 }]], unlock: ['seven'] },
      { id: 'jamd', name: 'Drop D jam', drop: true, pic: 'dpent', learn: ['Let the low open D ring underneath while you pick out the scale above it. Drones like that are half of what makes this style feel huge.'],
        goals: [{ scale: 'dpent' }, { say: 'Found one riff worth keeping' }], steps: [['tune', 'drop', 40], ['scale', 'dpent', 90], ['jam', 'dm', 270]], unlock: ['jamd'] },
      { id: 's-stink', name: 'Song: Stinkfist', song: 'stink', drop: true, pic: 'dpent', learn: ['Your first Tool song. It draws on things you have practiced: drop D, heavy rhythm playing and patience.'],
        steps: [['tune', 'drop', 40], ['rhythm', 'chug', 45], ['song', 'stink', 300]] },
      { id: 's-boss', name: 'Boss level', song: 'conceive', extra: 'faith', pic: 'Am', learn: ['Riverside for the melodic side of you, Ghost for the heavy side. Finish the Riverside goals to open the last module, the one you asked for. Faith stays open as a side quest.', 'Both use D standard: every string down two frets. The shapes stay the same and everything sounds deeper. Cirice uses it too.'],
        steps: [['jam', 'am', 60], ['tune', 'dstd', 75], ['song', 'conceive', 300]] }
    ] },
  { id: 'm7', name: 'Cirice', about: 'Your big one: Ghost, from the first riff to the solo.',
    src: [['Total Guitar: riff of the month, Cirice', 'https://www.everand.com/article/450093809/Riff-Of-The-Month-Ghost-Cirice'], ['Guitar World: how to bend', L_GW + 'techniques/how-to-bend-guitar-strings'], ['Cirice solo tab, rated intermediate', 'https://tabs.ultimate-guitar.com/tab/ghost/cirice-tabs-1767999']],
    lessons: [
      { id: 'bend', name: 'Bends in tune', pic: 'apent', learn: ['The solo sings because of its bends, and a bend only sings if it lands on the note. This is the one skill the course has not covered yet.', 'Two minutes a day is plenty. Bends are hard on fingertips, so stop when they get sore.'],
        goals: [{ say: 'Ten bends in a row that reach the target note' }], steps: [['rhythm', 'bend', 120, { bpm: 60 }], ['scale', 'apent', 90], ['jam', 'am', 150]], unlock: ['bend'] },
      { id: 's-cirice', name: 'Song: Cirice, the riffs', song: 'cirice', pic: 'anat', learn: ['Back to D standard, the tuning you met with Riverside.', 'Spend as long here as you need. Knowing the riffs by heart is what frees you up for the solo.'],
        steps: [['scale', 'anat', 60], ['tune', 'dstd', 75], ['rhythm', 'chug', 45], ['song', 'cirice', 300]] },
      { id: 's-cirsolo', name: 'Song: Cirice, the solo', song: 'cirsolo', pic: 'apent', learn: ['This is the one you came for. Slow the tab down to half speed, loop two bars, and only add the next two when those feel boring.', 'Get the bends in tune before you get them fast.'],
        steps: [['rhythm', 'bend', 90], ['tune', 'dstd', 60], ['song', 'cirsolo', 360]] }
    ] }
];
