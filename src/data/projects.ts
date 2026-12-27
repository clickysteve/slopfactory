import type { Project } from './types.ts';

/**
 * The project registry. To add a tool, add an entry here, put its screenshot in
 * assets/screenshots/<id>.png and run `npm run images`. See README.md.
 *
 * Every fact here comes from the project's own README, documentation or live site. Sources
 * and open questions are recorded in docs/PROJECT-INVENTORY.md.
 */
export const projects: Project[] = [
  // ── Reimagined Instruments ──────────────────────────────────────────────────────────────────
  {
    id: 'emmm',
    name: 'emmm',
    category: 'reimagined',
    status: 'live',
    platform: 'Browser · Web MIDI',
    summary:
      'Give it a few notes and conduct four voices in real time: a modern recreation and continuation of M, the interactive composing program.',
    description: [
      'emmm is a recreation and continuation of M, the interactive composing and performing program made at Intelligent Music in 1986–87. You give it a few notes; it plays them continuously through four Voices, and you shape which notes, how often, how loud, how long and how swung while you listen.',
      'It reproduces M’s own model (Patterns, Voices, Variables with six Positions, Cyclic Variables, conducting, Hold/Do, Snapshots and Slideshows) and its dense 1-bit control-panel look. It plays your MIDI hardware through Web MIDI, with a small internal monitor sound for browsers without it.',
    ],
    features: [
      'Conduct with the mouse, recall Snapshots, or play into it from a MIDI keyboard',
      'Pattern Editor, Time Distortion, Slideshows and the Robot Conductor',
      'MIDI file export and import, MIDI clock in and out',
      'Seeded randomness, autosave, undo, and colour palettes',
    ],
    inspiration: 'M, by Joel Chadabe, David Zicarelli, John Offenhartz and Antony Widoff (Intelligent Music, 1986–87).',
    tags: ['MIDI', 'generative', 'performance'],
    links: {
      launch: 'https://emmm.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/emmm',
      docs: 'https://github.com/clickysteve/emmm/blob/main/docs/QUICK-START.md',
    },
    screenshot: {
      file: 'emmm',
      alt: 'emmm playing its demo document: black-and-white Patterns, Variables, Cyclic Variables and Midi windows on a 1-bit desktop.',
      position: 'left top',
      source: 'Captured from the live app with the ?demo document loaded.',
    },
    featured: true,
    order: 1,
  },
  {
    id: 'feelers',
    name: 'Feelers',
    category: 'reimagined',
    status: 'experimental',
    platform: 'Browser · Web MIDI',
    summary:
      'Four lines reach into a bank of Time, Pitch, Velocity and Legato series, and you steer the combinations as they evolve.',
    description: [
      'Feelers is an interactive MIDI composition instrument. Every note is assembled on the spot from four independently moving read heads, one each on a Time, Pitch, Velocity and S/L (staccato/legato) series. Because the series have different lengths, directions and control elements, the combinations keep evolving.',
      'You steer them while they play: rewrite material, reverse heads, loop, skip, rest, transpose, pause, mute, push lines out of phase and let marked values wander. The musical model follows Emile Tobenfeld’s Dr. T’s Fingers as documented in its manual; Feelers is an independent implementation, not a port, and is not affiliated with the original author or publisher.',
    ],
    features: [
      'Skip, Rest, Loop, End of Series and Column Link marks',
      'Scale Mode, auto-randomisation and Restore Last Start',
      'MIDI clock out, mono and legato note modes for CV/gate modules',
      'Built-in preview synth, six demos, palettes and MIDI takes',
    ],
    inspiration: 'Dr. T’s Fingers (Emile Tobenfeld, Atari ST, 1988) and MIDI-AX.',
    tags: ['MIDI', 'generative', 'series'],
    links: {
      launch: 'https://feelers.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/feelers',
    },
    screenshot: {
      file: 'feelers',
      alt: 'Feelers with its default setup: a series bank of Time, Pitch, Velocity and S/L columns beside four coloured line panels.',
      position: 'left top',
      source: 'Captured from the live app with the default “First Contact” setup.',
    },
    order: 2,
  },
  {
    id: 'frakmc',
    name: 'FrakMC',
    category: 'reimagined',
    status: 'experimental',
    platform: 'Browser · Web MIDI',
    summary: 'Turns the Mandelbrot and Julia sets into music for up to six MIDI instruments.',
    description: [
      'FrakMC turns the Mandelbrot and Julia sets into music for up to six MIDI instruments. Each track reads a note box and a length box on a Mandelbrot plot, one pixel per note, and each pixel’s escape count picks the pitch through the track’s range, scale patterns, tonality map and rhythm map. In Julia mode, six Julia sets are drawn dot by dot while they play.',
      'It follows the musical model of Hugh McDowell’s Fractal Music Composer 2 for the Atari ST, worked out from its manual and from examining the program, with its own GEM-style interface. It is an independent implementation, not an official port, and is not affiliated with the original author or publishers.',
    ],
    features: [
      'Composer, Rhythm Map, Tonality Map and Scale Pattern editors',
      'Set Coordinates and Explore (zoom) screens',
      'MIDI monitor, panic button and MIDI file export',
      'MIDI File Analyser, and import of data files from your own copy of the original',
    ],
    inspiration: 'Fractal Music Composer 2, by Hugh McDowell (Atari ST).',
    tags: ['MIDI', 'generative', 'fractals'],
    links: {
      launch: 'https://frakmc.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/frakmc',
      docs: 'https://github.com/clickysteve/frakmc/blob/main/docs/QUICK-START.md',
    },
    screenshot: {
      file: 'frakmc',
      alt: 'FrakMC in Julia mode: six Julia sets drawn dot by dot in black on white, with a MIDI monitor listing notes on the right.',
      source: 'docs/images/qs-julia.png in the FrakMC repository.',
    },
    order: 3,
  },
  {
    id: 'anvil',
    name: 'ANVIL',
    category: 'reimagined',
    status: 'experimental',
    platform: 'Browser · Web MIDI',
    summary:
      'Set the rules; ANVIL composes short themes, makes variations of them and plays them through up to six voices of accompaniment.',
    description: [
      'ANVIL is an algorithmic MIDI composition instrument. You set constraints for rhythm, pitch and variation; it composes short themes from them, makes variations, and plays them through up to six voices of accompaniment derived from the theme, on your MIDI hardware or its own preview sound. The name follows a line of descent: Tunesmith → smith → anvil.',
      'Its Classic mode reconstructs the documented and observed behaviour of Dr. T’s Tunesmith; Extended mode adds new tools such as regenerating only the rhythm or pitches, locking notes and mutating. ANVIL contains none of the original’s code or data and is not affiliated with its author or publisher.',
    ],
    features: [
      'Five themes × three variations, with a note-level theme editor',
      'Six rhythm algorithms and weighted pitch rules, 38 + 8 scales',
      'Accompaniment voices with rhythm, Divide and harmony from the theme',
      'Arranger, MIDI clock in and out, Standard MIDI File export',
    ],
    inspiration: 'Dr. T’s Tunesmith (Jim Johnson, Dr. T’s Music Software, 1988–91).',
    tags: ['MIDI', 'generative', 'algorithmic'],
    links: {
      launch: 'https://anvil.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/anvil',
    },
    screenshot: {
      file: 'anvil',
      alt: 'ANVIL in its Colour palette: constraints on the left, a grid of generated themes and variations, and a piano-roll theme view.',
      position: 'left top',
      source: 'Captured from the live app (Colour palette, several themes generated).',
    },
    order: 4,
  },
  {
    id: 'downbeat',
    name: 'DOWNBEAT',
    category: 'reimagined',
    status: 'live',
    platform: 'Browser · Web MIDI',
    summary:
      'A modern reimagining of Upbeat: an intelligent drum machine that thins, fills, shifts, evolves, breeds and morphs the patterns you write, with samples and WAV export.',
    description: [
      'DOWNBEAT is a browser instrument for drums and percussion. You establish a rhythm; DOWNBEAT explores what it could become. Keep intervening while it plays: thin it out, fill the gaps, shift it, let it evolve, breed it with another pattern, morph between two, or leave the autopilot running. What you wrote is never changed, and the grid always shows which hits are yours, which were generated and which were suppressed.',
      'It plays immediately through its own synthesised drum sounds, can swap in your own samples, exports audio and stems as WAV, and is a full MIDI instrument besides. CLASSIC mode is a clean-room reading of the documented features of Intelligent Music’s UpBeat; EXTENDED adds probability, groove, Euclidean patterns, breeding, morphing and rules.',
    ],
    features: [
      'Velocity strikers, flams, density, fills and per-track loop points',
      'Evolution, mutation, breeding, morphing and an autopilot',
      'Per-voice MIDI channels and notes, clock in and out',
      'Load your own samples; export WAV, per-voice stems or a ZIP',
      'Standard MIDI File export and import, six original demos',
    ],
    inspiration: 'UpBeat, “the intelligent rhythm programmer” (Intelligent Music, 1987; created by John Offenhartz).',
    tags: ['drums', 'MIDI', 'generative'],
    links: {
      launch: 'https://downbeat.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/downbeat',
      docs: 'https://github.com/clickysteve/downbeat/blob/main/docs/QUICK_START.md',
    },
    screenshot: {
      file: 'downbeat',
      alt: 'DOWNBEAT playing a jungle demo: a drum grid with source, generated and suppressed hits, and the Evolve panel below.',
      position: 'left top',
      source: 'docs/images/downbeat.png in the DOWNBEAT repository.',
    },
    order: 5,
  },
  {
    id: 'squared',
    name: 'SQUARED',
    category: 'reimagined',
    status: 'experimental',
    platform: 'Browser · Web MIDI',
    summary:
      'Explore harmony by moving across a grid where every cell is a four-note chord: across changes one pair of notes, up changes the other.',
    description: [
      'SQUARED is a MIDI instrument for exploring melody and harmony through two-dimensional movement. Every cell of its grid (16 × 16 by default) is a four-note chord: moving across changes one pair of notes, moving up changes the other, with the harmony intervals for each axis counted in scale degrees. When you move, common tones keep sounding.',
      'Play it with the mouse, drive it from a hardware sequencer with two CC lanes and a trigger note, or let its own coordinate sequencer walk the grid in time with internal or external MIDI clock. It makes no sound itself: it plays your synthesizers, on one channel or four. It is an unofficial spiritual successor to David Snow’s MIDI Square, a clean-room implementation with its own interface, and is not affiliated with the original developer.',
    ],
    features: [
      'Root, scale, octave and harmony interval for each axis',
      'Gated or latched play, POLY or MULTI channel routing',
      'External X/Y control by CC, coordinate sequencer, clock in and out',
      'MIDI Learn, grid sizes from 4 to 32, project files and autosave',
    ],
    inspiration: 'MIDI Square, by David Snow (Atari ST).',
    tags: ['MIDI', 'generative', 'harmony'],
    links: {
      launch: 'https://squared.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/squared',
    },
    screenshot: {
      file: 'squared',
      alt: 'SQUARED with the cursor mid-grid: scale and harmony settings on the left, the chord grid with its crosshair, the four sounding notes and MIDI panels on the right, and the coordinate sequencer below.',
      source: 'Captured from a local build of the SQUARED repository (main at 482b51e).',
    },
    order: 6,
  },
  {
    id: 'picturescue',
    name: 'PICTURESCUE',
    category: 'reimagined',
    status: 'experimental',
    platform: 'Browser · Web MIDI',
    summary:
      'Pictures make music: load an image and four scanning regions read its colours and shapes into evolving MIDI performances.',
    description: [
      'PICTURESCUE is an image-driven MIDI instrument. Load a picture, place four regions on it, and a cursor in each scans its cells, turning brightness, hue, saturation, edges or the 16-colour ST palette into pitch, velocity and MIDI CC. It is an algorithmic instrument, not an AI one: every note comes from visible rules, and the same picture, settings and seed always give the same music.',
      'It plays through five small internal sounds or your MIDI hardware, with seven scan modes, six interpretation modes, one global scale, seeds, randomise with locks, WILDCARD, factory presets and Standard MIDI File export. It is a clean-room successor to Gareth Jones’s Picture Music and uses none of the original’s code, graphics or data.',
    ],
    features: [
      'Four editable regions, each with its own channel, range, sound and scan',
      'Seven scan modes, reverse, rate, length and offset',
      'Pitch, velocity and trigger mapped from brightness, hue, saturation, edges or ST COLOUR',
      'Open your own pictures or use nine built-in demos; patches, presets and MIDI file export',
    ],
    inspiration: 'Picture Music, by Gareth Jones (Atari ST, public domain).',
    tags: ['MIDI', 'generative', 'images'],
    links: {
      launch: 'https://picturescue.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/picturescue',
    },
    screenshot: {
      file: 'picturescue',
      alt: 'PICTURESCUE playing its ST low-res demo picture: four regions outlined on a pixel-art landscape, with transport, region settings and an activity roll around it.',
      source: 'Captured from a local build of the PICTURESCUE repository (main at 998c216), demo picture playing.',
    },
    order: 7,
  },
  {
    id: 'sal-mar-superstar',
    name: 'Sal-Mar Superstar',
    category: 'reimagined',
    status: 'experimental',
    platform: 'Browser · Web MIDI',
    summary:
      'A playable reconstruction of the Sal-Mar Construction: four orchestras of analogue voices driven by sequences that rewrite other sequences. It plays itself; you steer it.',
    description: [
      'Sal-Mar Superstar reconstructs the Sal-Mar Construction, built at the University of Illinois between 1969 and 1972 by the composer Salvatore Martirano with Sergio Franco, Richard Borovec and James Divilbiss. It was not a synthesizer with a keyboard but a composing machine: four orchestras of digitally programmed analogue voices, driven by shift-register sequences that rewrite other sequences, sounding through 24 loudspeakers. Martirano did not play it note by note; he steered a machine that was already playing, from a panel of lit touch switches that both he and the machine’s own logic could set.',
      'Power it on and it starts at once. Flip lamps, hand fields to the machine or take them back, and use the keyboard or MIDI to transpose an orchestra and restart its phrases, across four levels from the whole machine down to each voice’s signal chain. The hardware is reconstructed from Sergio Franco’s 1974 thesis, and every control is labelled as documented, modelled, reconstructed or invented. Inventions that never existed on the original are kept apart as experimental extensions.',
    ],
    features: [
      'Supervisor, Orchestra, Sequence and Sound levels, from the clock hierarchy to each voice',
      'Six pieces and ten demonstration patches, which the machine keeps varying on its own',
      'Quad studio or 24-loudspeaker output, with a spring reverb',
      'MIDI input, patch files, undo for your edits (never the machine’s) and WAV export',
    ],
    inspiration:
      'The Sal-Mar Construction, by Salvatore Martirano with Sergio Franco, Richard Borovec and James Divilbiss (University of Illinois, 1969–72).',
    tags: ['generative', 'synthesis', 'reconstruction'],
    links: {
      launch: 'https://sal-mar-superstar.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/sal-mar-superstar',
    },
    screenshot: {
      file: 'sal-mar-superstar',
      alt: 'Sal-Mar Superstar playing the Construction patch at the Supervisor level: the clock hierarchy of orchestras A to D with their slaving arcs, the ring of 24 loudspeakers, and the supervisor and orchestra controls.',
      position: 'left top',
      source: 'Captured from the live app on 13 Dec 2026 (Construction patch playing, Supervisor level), served through localhost so the audio engine could start.',
    },
    order: 8,
  },
  {
    id: 'triadex-tra',
    name: 'TRIADEX-TRA',
    category: 'reimagined',
    status: 'experimental',
    platform: 'Browser · Web MIDI',
    summary:
      'The Triadex Muse, rebuilt and expanded: set a few slides and a shift register composes the tune. Four Muses can listen to each other.',
    description: [
      'TRIADEX-TRA is a playable reconstruction, and a continuation, of the Triadex Muse, the early 1970s machine by Edward Fredkin and Marvin Minsky that composed its own tunes. There is no keyboard and no sequence to enter: four INTERVAL slides choose which bits become the note, four THEME slides choose which bits feed the shift register, and the melody follows from that.',
      'Everything on the original panel is printed in blue, and Classic Mode leaves only that. The logic follows Triadex’s own manuals and reproduces the sequences printed in them; the exact tuning is a reconstruction. Everything in red is new: more Muses, counters, scales, tunings and voices, slides that drift, and a sheet of glass that shows the tune before it plays.',
    ],
    features: [
      'Extended by default, with a Classic Mode: one Muse, eight slides, forty rows, one square wave',
      'Four Muses with their own rates and voices, which can read each other’s registers',
      'A booklet of the manual’s own recipes, plus new pieces; the same settings always play the same tune',
      'MIDI notes and clock, a Launchpad layout, shareable links, and WAV, stem and MIDI file export',
    ],
    inspiration: 'The Triadex Muse, by Edward Fredkin and Marvin Minsky (Triadex, early 1970s).',
    tags: ['generative', 'synthesis', 'reconstruction', 'MIDI'],
    links: {
      launch: 'https://triadex-tra.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/triadex-tra',
      docs: 'https://github.com/clickysteve/triadex-tra/blob/main/docs/THE-ORIGINAL-MUSE.md',
    },
    screenshot: {
      file: 'triadex-tra',
      alt: 'TRIADEX-TRA playing Three Cabinets: a walnut and aluminium panel with a speaker grille, black slides crossing striped rows and columns of lit lamps, beside a second cabinet with a coloured light-show display and voice controls.',
      position: 'left top',
      source: 'Captured from the live app on 23 Dec 2026 (Three Cabinets playing).',
    },
    order: 9,
  },

  // ── Audio & Music Tools ─────────────────────────────────────────────────────────────────────
  {
    id: 'breakery',
    name: 'The Breakery',
    category: 'audio',
    status: 'live',
    platform: 'Browser',
    summary:
      'A generative breakbeat instrument built around your own drum samples. Bake, chop, mutate and roll everything from funk to jungle, edit every hit, then export it as WAV.',
    description: [
      'The Breakery is a generative breakbeat instrument. You bring the ingredients (drum one-shots); it invents the recipe: an original drum performance, with a backbeat that anchors, kicks that syncopate, ghost notes that answer the snare, hats that keep time with a drummer’s accents, a feel, and a turnaround that pushes back into the top of the loop. It is not a step sequencer: you guide it with a recipe (FUNK, HIP-HOP, JUNGLE, D&B, BREAKCORE and more), a tempo and a handful of controls, and it composes. Then you can take over: every hit can be added, moved, deleted or changed by hand.',
      'Bake one break or a batch of eight, freeze the layers you like while baking again, chop and mutate it into related sections, and take the result away as a WAV to sample, slice and rearrange in your sampler or DAW. Your samples stay in the browser and are never uploaded; on a first visit a synthesised demo kit lets you try everything at once.',
    ],
    features: [
      'Eleven recipes, from FUNK and HIP-HOP to JUNGLE, D&B and BREAKCORE',
      'Density, syncopation, ghosts, swing, humanise, fills, toms and rolls',
      'CHOP and MUTATE tabs, BATCH of eight candidates, and FREEZE for the layers you like',
      'Hand-edit any hit, with a mixer and an output chain',
      'WAV export as bars plus tail or a seamless loop, with optional stems and MIDI file',
      'Drop in WAV or AIFF one-shots, sorted into categories by file name',
    ],
    tags: ['drums', 'breakbeat', 'generative'],
    links: {
      launch: 'https://breakery.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/the-breakery',
    },
    screenshot: {
      file: 'breakery',
      alt: 'The Breakery with its demo kit: ingredients on the left, the FUNK recipe and bake controls above, a two-bar break in the pattern view, and a batch of eight candidates below.',
      source: 'Captured from a local build of The Breakery repository (main at dc97fba).',
    },
    order: 1,
  },
  {
    id: 'clatter',
    name: 'CLATTER',
    category: 'audio',
    status: 'live',
    platform: 'Browser · Web MIDI',
    summary:
      'Generative drum synthesis and rhythmic destruction: generate a rhythm and a kit on the LXR-02 engine, then chop, roll and mangle what plays.',
    description: [
      'CLATTER is a drum workstation built from three systems that stay independent. RHYTHM generates seeded patterns in eleven styles, with variation, mutation, per-track density, fills, chance and polymetric lengths, and a step editor whose hand edits survive regeneration. SOUND runs the drum voices, filters, modulation and FX of the Erica Synths LXR-02’s open-source firmware, compiled to WebAssembly. DESTRUCTION chops, rolls and destroys each cycle without touching what you wrote.',
      'Every track is a synth voice, a sample, or both together. GENERATE KIT designs a kit for the style; MUTATE and LOCK change it in controlled ways. A PERFORM view gives you quantised pads, fills, mutes, macros and snapshots. It is an independent project, not an Erica Synths product, and its source is released under the GPL.',
    ],
    features: [
      'Eleven generator styles, seeded, with a step editor for velocity, probability, pitch, ratchets and flams',
      'LXR-02 drum engine, with SYNTH, SAMPLE and HYBRID tracks and kit generation and mutation',
      'CHOP, ROLLS, DESTROY and WILDCARD transformations, switched off to restore the written pattern',
      'Mixer, FX bus, PERFORM view, Web MIDI notes and clock, eight factory presets',
      'Export the master, stems, a MIDI file, every drum hit or the kit',
    ],
    inspiration: 'The Erica Synths LXR-02 drum synthesizer (open-source firmware), with rhythm intelligence after DOWNBEAT.',
    tags: ['drums', 'synthesis', 'generative'],
    links: {
      launch: 'https://clatter.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/clatter',
      docs: 'https://github.com/clickysteve/clatter/blob/main/docs/ARCHITECTURE.md',
    },
    screenshot: {
      file: 'clatter',
      alt: 'CLATTER in its orange and black interface: a ten-track, two-bar step grid with a pattern of drum hits, and the TRANSFORM tab below with rolls switched on.',
      position: 'left top',
      source: 'Screenshot of CLATTER running the pattern view with the TRANSFORM tab open and ROLLS on.',
    },
    order: 2,
  },
  {
    id: 'clatter-pocket',
    name: 'CLATTER Pocket',
    category: 'audio',
    status: 'experimental',
    platform: 'M-VAVE FM-1 firmware · browser emulator',
    summary:
      'A seven-voice drum synthesizer and generative sequencer for the M-VAVE FM-1, bringing the Erica Synths LXR sound engine to inexpensive portable hardware.',
    description: [
      'CLATTER Pocket is experimental, open-source firmware that turns the M-VAVE FM-1 into a seven-voice drum synthesizer and generative sequencer. It runs the Erica Synths LXR-02’s open-source sound engine on the device itself, so it is real drum synthesis rather than sample playback, with hands-on sound shaping, pattern sequencing, rhythm generation and mutation.',
      'It is the hardware sibling of CLATTER, the browser-based drum synthesizer, and shares its engine and rhythm styles. Try it first in the browser emulator, which runs the same firmware on an emulated FM-1. Earlier builds have run on one FM-1, but no release has been verified on hardware yet, so install it only if you are prepared to recover the device. It is an independent project, not affiliated with Erica Synths or M-VAVE.',
    ],
    features: [
      'Seven drum tracks on the LXR’s six voices, with 16 factory kits and kit generation',
      'Generate, regenerate or mutate patterns in 11 rhythmic styles',
      'The keyboard is the step sequencer: up to 64 steps, with conditions and variations',
      'Live and step recording, DRUM and PITCH keyboards, MIDI notes and clock in',
      'Nine projects saved on the device',
      'Browser emulator, and a web installer for Chrome or Edge',
    ],
    inspiration: 'The Erica Synths LXR-02 drum synthesizer, whose open-source sound engine it runs, by way of CLATTER.',
    tags: ['drums', 'firmware', 'generative'],
    links: {
      launch: 'https://clatter-pocket.allmyfriendsaresynths.com/demo/',
      download: 'https://clatter-pocket.allmyfriendsaresynths.com/installer/',
      source: 'https://github.com/clickysteve/clatter-pocket',
      docs: 'https://clatter-pocket.allmyfriendsaresynths.com/',
    },
    linkLabels: { launch: 'Emulator', download: 'Install', docs: 'Website' },
    screenshot: {
      file: 'clatter-pocket',
      alt: 'CLATTER Pocket on an emulated M-VAVE FM-1: the PATTERN screen shows a generated seven-track drum pattern playing, with that track’s steps lit orange on the keyboard below.',
      source: 'Captured from the live demo (clatter-pocket.allmyfriendsaresynths.com/demo/) on 3 Nov 2026: a generated kit and pattern playing, SEQ page.',
    },
    featured: true,
    order: 3,
  },
  {
    id: 'good-bits',
    name: 'The Good Bits',
    category: 'audio',
    status: 'live',
    platform: 'Browser',
    summary:
      'Point it at long recordings and it finds the phrases, chops and one-shots worth keeping, then stretches, conforms, flips or mangles them into something new.',
    description: [
      'The Good Bits is a fast first pass for sampling. Point it at folders of long source recordings (solo horns, Rhodes, drum breaks) and it finds candidate phrases for you to audition and load into hardware samplers later. It does not try to replace your own chopping decisions.',
      'It is organised around what you are trying to do: Chop, Stretch (with Stretch FX, which melts a break into time-stretched malfunction effects), Play Nice (conform unrelated loops to one tempo and key), Flip (automatic remixes of one loop) and Lab (grow small, unfamiliar DSP algorithms and keep the good ones). Everything runs in your browser; nothing is uploaded.',
    ],
    features: [
      'Key, tempo and onset detection, with a live waveform editor',
      'Process to preview every cut; Export to write them',
      'Time-stretch and lo-fi chain, one-shot extraction',
      'Flip remixes, Stretch FX and the Lab',
    ],
    tags: ['sampling', 'audio', 'time-stretch'],
    links: {
      launch: 'https://thegoodbits.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/the-good-bits',
    },
    screenshot: {
      file: 'good-bits',
      alt: 'The Good Bits after processing a drum loop: a waveform cut into four one-bar chops, with naming and detection settings on the left.',
      position: 'left top',
      source: 'Captured from the live app after processing a synthesised drum loop (Chop task, Drums, 1 bar).',
    },
    featured: true,
    order: 4,
  },
  {
    id: 'loop-saboteur',
    name: 'Loop Saboteur',
    category: 'audio',
    status: 'live',
    platform: 'AU / VST3 plugin',
    summary:
      'A destructive glitch and beat-slicing plugin that grabs the last few bars of audio and sabotages them with a step sequencer.',
    description: [
      'Loop Saboteur sits in an insert slot and keeps a rolling recording of the last few bars. When it decides to fire, on a host-synced grid or a free-running clock, it reaches back into that buffer, grabs a slice and plays it through a chain of stutter, ratchet, reverse, filter, bit-crush, stretch and stereo effects before mixing it against the dry signal.',
      'The creative surface is built around eight Acts (A–H), each a snapshot of every knob plus four LFOs, which are stamped onto a step sequencer or fired by probability, with parameter locks, ratchets, mutes and freezes on top.',
    ],
    features: [
      'Eight Acts with their own LFOs',
      'Step sequencer with trig conditions, p-locks and ratchets',
      'Slice, Play, Colour, Crunch and Space sections',
      'AU and VST3 on macOS; VST3 on Windows and Linux (built from source with JUCE 8)',
    ],
    inspiration: 'The beat-slicing tradition of µ-Ziq, Aphex Twin and OctaMED.',
    tags: ['plugin', 'glitch', 'effects'],
    links: {
      docs: 'https://clickysteve.github.io/Loop-Saboteur/',
      source: 'https://github.com/clickysteve/Loop-Saboteur',
    },
    screenshot: {
      file: 'loop-saboteur',
      alt: 'Loop Saboteur’s plugin window: orange-on-black knob rows for Slice, Play, Colour, Crunch and Space above a 16-step Acts sequencer.',
      position: 'top',
      source: 'docs/loop-saboteur-UI.png in the Loop Saboteur repository.',
    },
    order: 5,
  },
  {
    id: 'grid-theory',
    name: 'Grid Theory',
    category: 'audio',
    status: 'live',
    platform: 'AU MIDI FX · AU / VST3 / CLAP plugin',
    summary: 'A step sequencer that sequences step sequencers: nested Songs, Blocks and Acts driving any synth from your DAW.',
    description: [
      'Grid Theory is a MIDI plugin built for deep step sequencing (conditional trigs, parameter locks, probability, ratchets and scene chaining) to drive any synth in any DAW, rather than being a synth itself. In Logic it sits in the MIDI FX slot above your synth; elsewhere it runs on a track of its own.',
      'Three nested sequencer levels share the same grammar: a Song sequences Blocks, a Block sequences Acts, and each Act is a self-contained pattern with its own scale and voicing. A generator writes melodies, acid lines and chord progressions, and whole breaks with The Breakery’s groove engine. There is no installer yet, so for now you build it from source.',
    ],
    features: [
      'Song › Block › Act › Grid nesting',
      'Mono, Poly, Drum and Arp modes',
      'Probability, p-locks, ratchets, CC lanes and four LFOs per Act',
      'Polymeter and polyrhythm: every drum lane can have its own length, speed and swing',
      'Generators for melody, bass, acid, chords and drums',
      'Plays from a Novation Launchpad or a LinnStrument',
    ],
    tags: ['plugin', 'sequencer', 'MIDI'],
    links: {
      source: 'https://github.com/clickysteve/grid-theory',
    },
    screenshot: {
      file: 'grid-theory',
      alt: 'Grid Theory’s plugin window in Drum mode: a dark step grid with a coloured row for each drum, above strips of numbered Song cells and lettered Block cells.',
      position: 'top',
      source: 'Drawn from the real plugin window by the repository’s UISnapshot tool, with its demo drum pattern.',
    },
    order: 6,
  },
  {
    id: 'm8-librarian',
    name: 'M8 Librarian',
    category: 'audio',
    status: 'beta',
    platform: 'Browser (Chrome / Edge)',
    summary:
      'Browse, play, audit and repair a Dirtywave M8 SD card in the browser: songs, instruments, samples, themes and bundles.',
    description: [
      'M8 Librarian reads a Dirtywave M8 SD card entirely in your browser. Browse songs, instruments, samples, themes and bundles; find and repair broken sample references; build lean set exports; and export songs as MIDI. No install, no server, and nothing leaves your machine.',
      'It can play songs in the browser by walking the song grid the way the tracker does, decode every instrument in full, and mirror a connected M8’s screen over USB with optional GPU output effects for capture. No card handy? It has a synthetic demo card.',
    ],
    features: [
      'Missing-sample detection and repair',
      'In-browser song playback and MIDI export',
      'Theme viewer and theme creator',
      'Live USB screen mirror with output effects',
    ],
    tags: ['tracker', 'librarian', 'M8'],
    links: {
      launch: 'https://m8librarian.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/m8-librarian',
    },
    screenshot: {
      file: 'm8-librarian',
      alt: 'M8 Librarian showing the built-in demo card: a song’s instruments, sample dependencies and song grid in a dark window.',
      source: 'Captured from the live app using its synthetic demo card.',
    },
    order: 7,
  },
  {
    id: 'pico-tracker-librarian',
    name: 'picoTracker Librarian',
    category: 'audio',
    status: 'live',
    platform: 'Browser (Chrome / Edge)',
    summary:
      'A librarian and arrangement editor for picoTracker and picoTracker Advance SD cards, with playback, repair and MIDI export.',
    description: [
      'picoTracker Librarian browses and audits the projects, instruments, samples and themes on a picoTracker SD card (pico and Advance alike), plays songs without leaving the page, and edits the arrangement, phrases, slice points and instrument parameters.',
      'It finds and repairs broken sample references, builds ordered setlists, and exports MIDI as a whole song or per-channel stems. It writes to your card, so it backs everything up first; back up your own card too.',
    ],
    features: [
      'Song grid and phrase editing',
      'Sample browser with slice editor',
      'MIDI export, whole song or stems',
      'Live USB screen mirror with output effects',
    ],
    tags: ['tracker', 'librarian', 'picoTracker'],
    links: {
      launch: 'https://pt-librarian.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/pico-tracker-librarian',
    },
    screenshot: {
      file: 'pico-tracker-librarian',
      alt: 'picoTracker Librarian’s pattern editor: a song grid of hex chain numbers in coloured columns beside a chain’s phrase list.',
      position: 'left top',
      source: 'screenshots/pattern-editor.png in the picoTracker Librarian repository.',
    },
    order: 8,
  },
  {
    id: 'mega-tools',
    name: 'Mega-Tools',
    category: 'audio',
    status: 'live',
    platform: 'Browser',
    summary:
      'One home for the browser tools around GENMDDJ, the Sega Mega Drive music tracker: a web player, ROM patchers and save tools.',
    description: [
      'Mega-Tools collects the browser tools around GENMDDJ, little-scale’s Sega Mega Drive / Genesis music tracker, on one landing page: patch a ROM, convert a song, manage saves, or render audio straight to your browser.',
      'Most of the tools are little-scale’s own, copied in as-is and kept in sync with upstream. Two parts were built here and have since been submitted upstream: extra features for the palette patcher, and the GENMDDJ Web Player, which runs the real ROM through a WebAssembly build of Genesis Plus GX to render a song as a stereo mix or as ten hardware-voice stems.',
    ],
    features: [
      'GENMDDJ Web Player: render .gmdj songs, with per-voice stems',
      'ROM patchers: palettes, FM instruments, kits, wavetables, font',
      'Save tool, bank editor and converter',
    ],
    inspiration: 'GENMDDJ, by little-scale (Sebastian Tomczak).',
    tags: ['tracker', 'Mega Drive', 'chiptune'],
    links: {
      launch: 'https://mega-tools.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/mega-tools',
    },
    screenshot: {
      file: 'mega-tools',
      alt: 'The Mega-Tools landing page: a blue terminal-style index of renderer, ROM patcher, save and converter tools.',
      source: 'Captured from the live site.',
    },
    order: 9,
  },
  {
    id: 'opennura',
    name: 'OpenNura for Mac',
    category: 'audio',
    status: 'live',
    platform: 'macOS app',
    summary:
      'Control Nuraphone headphones from a Mac, and recover the device key without needing an iOS or Windows device.',
    description: [
      'OpenNura for Mac is a macOS-focused fork of James Young’s opennura. It adds a classic Bluetooth (RFCOMM) transport, which is how the Nuraphone’s control channel is actually reached on macOS, and on-Mac recovery of the headphone’s device key, so the app works end to end on a Mac alone.',
      'It is unofficial, experimental software that talks to the hardware through a reverse-engineered protocol and is not affiliated with Nura. Read the safety notes in the README before connecting.',
    ],
    features: ['Classic Bluetooth transport for macOS', 'Device-key recovery from your own Nura account', 'Offline control afterwards'],
    tags: ['headphones', 'macOS', 'Bluetooth'],
    links: {
      download: 'https://github.com/clickysteve/open-nura-mac/releases/tag/v1.0.0',
      source: 'https://github.com/clickysteve/open-nura-mac',
      docs: 'https://iamsteve.in/2026/07/30/opennura-for-macos/',
    },
    order: 10,
  },
  {
    id: 'amfas-music-library',
    name: 'AMFAS Music Library',
    category: 'audio',
    status: 'live',
    platform: 'Browser',
    summary:
      'A growing library of free Creative Commons music for film-makers, vloggers and independent artists, with previews, tags and a sound map.',
    description: [
      'The AMFAS Music Library is a public database of music by Stephen McLeod, aka allmyfriendsaresynths, shared for independent artists, film-makers, vloggers and other creative folks to use in their projects. Every track is free for non-commercial use under CC BY-NC-SA 4.0, with a credit and a link back.',
      'Every track is a sweet on a very long tongue. Press one to hear it, search by name, gear, feel or key, filter by mood or length, or let the mouth spit one out for you. The Sound Map lays the whole library out in two dimensions so that similar-sounding tracks cluster together, and every track has a “sounds like” suggestion and an embeddable player.',
    ],
    features: [
      'Search, moods, length filter and favourites',
      'A mouth that spits out one random track, or five in a row',
      'Key, loudness and energy analysis for every track',
      'Sound Map and “sounds like” suggestions from audio similarity',
      'Shareable views, embed widget and lock-screen playback controls',
    ],
    tags: ['music', 'Creative Commons', 'library'],
    links: {
      launch: 'https://musiclibrary.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/amfas-music-library',
    },
    screenshot: {
      file: 'amfas-music-library',
      alt: 'The AMFAS Music Library: a huge cartoon mouth with red lips on a psychedelic swirl, its pink tongue rolling out into the search box and mood filters, beside a “Spit one out” button.',
      position: 'top',
      source: 'Captured from the live site.',
    },
    order: 11,
  },

  {
    id: 'echolalia',
    name: 'ECHOLALIA',
    category: 'audio',
    status: 'live',
    platform: 'Browser',
    summary:
      'A melodic syllable repeater. Pick the end of a word and it sings on, every repetition with its own pitch, time, level and place.',
    description: [
      'ECHOLALIA turns “today” into “today-ay-ay-ay”, each “ay” a step lower, or higher, or on whatever note you draw. It is not a delay: every repetition has its own pitch, time, level and stereo position, and each one is made from the original recording, never from the repetition before it, so the tenth is as clean as the first.',
      'Load, record or drop in a recording and it suggests held syllables to repeat. It works on voices, drum hits and anything else you put in: it can pick out kicks, snares and hats, find the tempo and follow the key of the song. Export the result as WAV: everything, or just the repetitions. Your recording is never changed, and nothing leaves your browser.',
    ],
    features: [
      'Suggested syllable endings and drum hits, or drag your own selection',
      'Draw melody and volume, with scales, chords and harmony',
      'TAPE (pitch and speed together) or STRETCH (pitch alone)',
      'Note lengths or milliseconds, rhythms, swing, rush, stereo spread and reverse',
      'Presets, including drum ones, plus your own',
      'WAV export of the mix or the repetitions alone, and colour palettes',
    ],
    tags: ['vocals', 'audio', 'effect'],
    links: {
      launch: 'https://echolalia.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/echolalia',
    },
    screenshot: {
      file: 'echolalia',
      alt: 'ECHOLALIA as a psychedelic cartoon: big red lips stick out a long tongue carrying a row of smaller mouths, each labelled with its note, under a waveform with the end of a word selected; below are pitch, time, shape and playback controls with eyeballs for knobs.',
      position: 'top',
      source: 'Captured from the live site (main at 1e4bbda), Long Tongue look, demo recording.',
    },
    order: 12,
  },

  {
    id: 'garden-hose',
    name: 'Garden Hose',
    category: 'audio',
    status: 'beta',
    platform: 'AU / VST3 / CLAP plugin (macOS)',
    summary:
      'A delay, doubler and resonator made of hose. Tape a speaker to one end and a microphone to the other, then fill it with bees.',
    description: [
      'Sound goes in. Sound comes out later. Garden Hose models two lengths of hose, each with a speaker taped to one end and a microphone to the other. Choose from nine kinds, from aquarium tube to copper pipe to drainpipe, cut them anywhere from a foot to a mile, and fill them with air, helium, honey or bees. The filling changes the speed of sound, so it changes the delay as well as the tone.',
      'Most of it happens in the garden rather than on the knobs: drag a hose to lengthen it, click it to poke a hole, pinch it with a clothes peg or stand on it. Cut the hoses to your tempo for echoes, or to a note so that they ring in key. When it rains, the drops play the hoses.',
    ],
    features: [
      'Nine kinds of hose, 14 speakers, 14 microphones and 12 fillings',
      'Two hoses: side by side, end to end, middle and sides, or near and far',
      'Cut to note lengths, or to any note from C1 to B5',
      'Holes, kinks, socks and a boot that stomps in time',
      'A garden with echoes and four kinds of weather',
      '37 presets, your own presets, and a four-leaf clover for random ones',
    ],
    inspiration: 'The Cooper Time Cube (1971), by way of Sylvia Massy’s hardware-store version.',
    tags: ['plugin', 'delay', 'effects'],
    links: {
      download: 'https://github.com/clickysteve/garden-hose/releases/tag/v0.5-beta',
      docs: 'https://garden-hose.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/garden-hose',
    },
    linkLabels: { docs: 'Manual' },
    screenshot: {
      file: 'garden-hose',
      alt: 'Garden Hose’s plugin window: a copper pipe and a PVC pipe on a lawn in the rain, each with a small amp at one end and a microphone at the other, above a rack of nine hoses and rows of red tap-shaped knobs.',
      position: 'top',
      source: 'docs/images/window-rain.png in the Garden Hose repository.',
    },
    order: 13,
  },

  {
    id: 'again-and-again',
    name: 'Again and Again',
    category: 'audio',
    status: 'live',
    platform: 'AU / VST3 / CLAP plugin (macOS) · browser version',
    summary:
      'Records a sound, plays it into a room and records that, up to 32 times, until the words are gone and only the room is left.',
    description: [
      'A person sits in a room and says a sentence into a tape recorder, then plays it back into the room and records that. Again and Again does the same to whatever you give it. Every take is a new recording of the one before, and all of them stay on a shelf, so you can jump back to take 3 or drag take 20 into your song.',
      'The rooms run from a fridge to a cathedral. Drag the walls, the speaker and the microphone, add sofas, or tune the walls to a chord so that the drone you end up in is in key. A second room is next door, and you can move house halfway through. The browser version makes its takes with the same sums as the plugin, from a file, a built-in sound or your own voice.',
    ],
    features: [
      'Ten places, with walls you can move, tune or slowly close in',
      'Two rooms with a door between them, and five ways to use it',
      '8 speakers, 7 microphones and 8 tape machines, which count once per take',
      'A live mode that puts what you play through every take at once',
      'Passages cut to your tempo, so that loops stay loops',
      '22 presets, your own presets, one person and one cat',
    ],
    inspiration: 'I Am Sitting in a Room, by Alvin Lucier (1969).',
    tags: ['plugin', 'effects', 'tape', 'drone'],
    links: {
      launch: 'https://again-and-again.allmyfriendsaresynths.com/',
      download: 'https://github.com/clickysteve/again-and-again/releases/latest',
      docs: 'https://github.com/clickysteve/again-and-again/blob/main/docs/Again-and-Again-Manual.pdf',
      source: 'https://github.com/clickysteve/again-and-again',
    },
    linkLabels: { docs: 'Manual' },
    screenshot: {
      file: 'again-and-again',
      alt: 'Again and Again’s plugin window: someone in headphones sits in a water tank under the moon, beside an empty second room, above a strip of tape whose words have dissolved, a shelf of numbered takes and rows of reel-shaped knobs.',
      position: 'top',
      source: 'docs/images/window-tank.png in the Again and Again repository.',
    },
    order: 14,
  },

  {
    id: 'spin-cycle',
    name: 'Spin Cycle',
    category: 'audio',
    status: 'live',
    platform: 'AU / VST3 / CLAP plugin (macOS) · browser version',
    summary:
      'Chops up whatever you play, turns the pieces into clothes and puts them in the wash. They play when they land.',
    description: [
      'Sound goes in. Sound goes round. Sound comes out clean. Spin Cycle cuts your sound into pieces and throws them in a drum with real gravity, water and paddles. Bass makes jeans, treble makes socks, and each piece plays when it lands, so the rhythm you get out is the rhythm of the washing falling over.',
      'Below 61 rpm the clothes tumble and the order is shuffled. Above it they stick to the wall and go past a peg in the same order every turn, which is a loop. Faster still, and the loop blurs into a note. Grab the washing and fling it, lock the door to keep what is in there, or kick the machine. The browser version runs the plugin’s own engine, on built-in sounds or a file of yours.',
    ],
    features: [
      'Twelve programmes, from Cottons to Fault E18',
      'Water, suds, heat and softener, which muffle, bubble, repitch and soften',
      'Accidents: shrinking, colour run, static cling and things turned inside out',
      'Loose change, house keys, a rubber duck or a brick, left in a pocket',
      'A whole cycle over 4 to 32 bars: fill, wash, rinse, spin and stop',
      '24 presets, your own presets, a lucky dip and one cat',
    ],
    inspiration: 'A washing machine.',
    tags: ['plugin', 'effects', 'granular', 'physics'],
    links: {
      launch: 'https://spin-cycle.allmyfriendsaresynths.com/',
      download: 'https://github.com/clickysteve/spin-cycle/releases/latest',
      docs: 'https://github.com/clickysteve/spin-cycle/blob/main/docs/Spin-Cycle-Manual.pdf',
      source: 'https://github.com/clickysteve/spin-cycle',
    },
    linkLabels: { docs: 'Manual' },
    screenshot: {
      file: 'spin-cycle',
      alt: 'Spin Cycle’s plugin window: a front-loading washing machine with stained clothes tumbling in soapy water and a cat asleep on top, beside a washing line, twelve wash programmes and rows of porthole-shaped knobs.',
      position: 'top',
      source: 'docs/spin-cycle.png in the Spin Cycle repository.',
    },
    order: 15,
  },

  {
    id: 'bubble-chamber',
    name: 'Bubble Chamber',
    category: 'audio',
    status: 'experimental',
    platform: 'AU / VST3 / CLAP plugin (macOS)',
    summary:
      'A tank of singing bubbles. Your sound blows them and makes them ring, then they rise, merge, argue and burst.',
    description: [
      'Sound goes in. It meets some bubbles. Bubble Chamber turns whatever you play into bubbles in a tank of liquid, and each one rings at a pitch set by its size, as real bubbles do. Big ones are low, small ones are high, and two equal bubbles that merge become one a major third lower.',
      'Tune the bubbles to a key, or let them copy the notes you play. Blow them by hand, pop them, drag them together or throw them. Fill the tank with anything from lemonade to lava, turn up the heat, and choose who lives in it. The online manual has a toy tank to play with and recordings of every preset.',
    ],
    features: [
      'Up to 72 bubbles, each with its own note and face',
      'Eight liquids, including syrup, mercury and liquid helium',
      'Twelve tunings, from major pentatonic to as nature intended',
      'A pufferfish, a sea urchin or an electric eel',
      'Cosmic rays, a dripping tap and a stopwatch that holds its breath',
      '24 presets, and a button for a new hypothesis',
    ],
    inspiration: 'Marcel Minnaert’s work on the sound of bubbles (1933), and Donald Glaser’s bubble chamber (1952).',
    tags: ['plugin', 'effects', 'resonator', 'physics'],
    links: {
      download: 'https://github.com/clickysteve/bubble-chamber/releases/tag/v0.1-beta',
      docs: 'https://bubble-chamber.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/bubble-chamber',
    },
    linkLabels: { docs: 'Manual' },
    screenshot: {
      file: 'bubble-chamber',
      alt: 'Bubble Chamber’s plugin window: a glass tank of blue water full of smiling bubbles and a pufferfish, fed by a red horn, with a clipboard of observations, two dials and rows of flask-shaped knobs.',
      position: 'top',
      source: 'docs/images/window.png in the Bubble Chamber repository.',
    },
    order: 16,
  },

  {
    id: 'octo-punch',
    name: 'Octo Punch',
    category: 'audio',
    status: 'experimental',
    platform: 'AU / VST3 / CLAP plugin · standalone',
    summary:
      'Eight samples. Eight arms. One drummer. A drum machine for your DAW, played by an octopus.',
    description: [
      'Octo Punch is a sample-based drum machine played by an animated octopus. Throw your own sounds at it, connect a sequencer, and each arm hits its own drum when its note arrives. Drop eight files on the octopus at once and it reads their names and hands them out, or point it at a folder and press SHUFFLE until you like it.',
      'It has no sequencer of its own: that is what Grid Theory is for, and the two fit together with nothing to set up. Kits go to and from The Breakery and DOWNBEAT. There is no installer yet, so for now you build it from source.',
    ],
    features: [
      'Up to eight variations per arm, played in turn, at random or by velocity',
      'Five skins, including under the sea, a boxing ring and a print sheet',
      'A kit builder, and kits saved as single files with their samples inside',
      'A mixer with echo, reverb, parallel compression and Loop Saboteur’s output stages',
      'Playable from a Novation Launchpad',
      'Factory kits synthesised by the plugin itself',
    ],
    tags: ['plugin', 'drums', 'sampler', 'octopus'],
    links: {
      docs: 'https://github.com/clickysteve/octopunch/blob/main/docs/MANUAL.md',
      source: 'https://github.com/clickysteve/octopunch',
    },
    linkLabels: { docs: 'Manual' },
    screenshot: {
      file: 'octo-punch',
      alt: 'Octo Punch’s Fight night skin: a scowling orange octopus in a headband and red boxing gloves punches a row of eight coloured drums in a boxing ring, above the snare’s controls.',
      position: 'top',
      source: 'docs/images/fight-night.png in the Octo Punch repository.',
    },
    order: 17,
  },

  {
    id: 'crate-digger',
    name: 'Crate Digger',
    category: 'audio',
    status: 'live',
    platform: 'Browser',
    summary:
      'Press Dig and a recording comes up from a public archive, with the needle already on the interesting part. Keep it, cut a sample out of it, or dig again.',
    description: [
      'Crate Digger goes through real archives for sounds you would never have searched for: a 1904 wax cylinder, a shortwave log, a hydro plant shutting down. It digs in the Internet Archive, Wikimedia Commons, Freesound, NASA and BBC Sound Effects, and puts what it finds on the deck as a record, over a picture from the archive where there is one. Drag along the grooves to cut a slice, trim it, pitch it, and download a WAV.',
      'Every record carries a stamp saying whether you can reuse it, read from the licence the archive publishes, and unless you loosen the filter it only digs up things marked as fine to reuse. It is a guide, not legal advice. There is no account, and your crates stay in your browser.',
    ],
    features: [
      'Rhythms, single hits and held textures found for you in each recording',
      'More like this: follow a thread by place, maker, subject or year',
      'Stem splitting in the browser: drums, bass, vocals and the rest',
      'Pads for playing your cuts, sixteen to a bank',
      'WAVs named with BPM and source, with the credit and licence in the file’s tags',
      'Crates that export as a ZIP with a credits list',
    ],
    tags: ['sampling', 'archives', 'field recordings', 'stems'],
    links: {
      launch: 'https://digger.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/crate-digger',
    },
    screenshot: {
      file: 'crate-digger',
      alt: 'Crate Digger with an Edison cylinder on the deck: its waveform wound round a black record with a red slice pulled out, over a purple and orange spectrogram, beside a list of passages and a big red Dig button.',
      position: 'top',
      source: 'docs/screenshot.png in the Crate Digger repository.',
    },
    order: 18,
  },

  // ── Video & Visual Tools ────────────────────────────────────────────────────────────────────
  {
    id: 'bendr',
    name: 'BENDR',
    category: 'video',
    status: 'live',
    platform: 'Browser (Chrome recommended)',
    summary:
      'A circuit-bent video processor in your browser: four channels of dying VHS, unstable sync, rescan feedback and datamosh.',
    description: [
      'BENDR emulates the analogue glitch aesthetic of circuit-bent video hardware (bent video enhancers, dying VHS decks, unstable sync circuits and rescan feedback rigs) plus a digital corruption stage for pixel sorting, databending and datamoshing. Feed it video and abuse the signal path in real time.',
      'It is a four-channel mixer: each channel has its own source and complete effects chain, meeting in two buses and a master crossfade. Sources include video files streamed from disk, cameras, screen capture, generated patterns, a pattern synth, text, pasted fragment shaders, or re-entry from elsewhere in the rig. It is a single self-contained HTML file and nothing leaves your machine.',
    ],
    features: [
      'Four channels, three buses, twenty transitions and a melt stage',
      'Scan processor with real line geometry',
      'Mod matrix, snapshots and a performance recorder',
      'Live recording, offline MP4 render up to 4K, pop-out output for OBS',
    ],
    inspiration: 'Circuit-bent analogue video hardware.',
    tags: ['video', 'glitch', 'feedback'],
    links: {
      launch: 'https://bendr.allmyfriendsaresynths.com/',
      source: 'https://github.com/clickysteve/bendr',
    },
    screenshot: {
      file: 'bendr',
      alt: 'BENDR’s dark interface: a channel and mixer panel on the left, a warped rainbow-banded picture in the centre, and a mod matrix below.',
      source: 'docs/doc_ui.png in the BENDR repository.',
    },
    featured: true,
    order: 1,
  },
  {
    id: 'lc-1x-plus',
    name: 'LC-1X+ MIDI2DMX',
    category: 'video',
    status: 'live',
    platform: 'AU / VST3 plugin · standalone',
    summary:
      'Lighting control from your DAW: paint colour patterns on a step grid and play DMX light shows in sync with the music.',
    description: [
      'LC-1X+ MIDI2DMX is a MIDI FX plugin for controlling DMX stage lighting through the BoomLights LC-1X+ MIDI-to-DMX converter. It gives you a step-sequencer grid inside your DAW: paint colours across multi-segment fixtures, store scenes and chain patterns into a lighting song that follows your session’s transport.',
      'It is about light, not sound: it sits on a MIDI track next to your music and turns it into a synchronised show. It is an unofficial fan project, not affiliated with or endorsed by BoomLights.',
    ],
    features: [
      'Step grid for multiple fixtures and segments',
      'Scenes A–D, pattern bank and song mode',
      'FLOOD and FILL live colour overrides, hue shift and crossfade',
      'Internal, MIDI clock or host sync; record a show as a MIDI file',
    ],
    inspiration: 'The BoomLights LC-1X+ MIDI-to-DMX converter (unofficial).',
    tags: ['lighting', 'DMX', 'plugin'],
    links: {
      download: 'https://github.com/clickysteve/LC-1X-Plus-MIDI-2-DMX-Plugin/releases/latest',
      source: 'https://github.com/clickysteve/LC-1X-Plus-MIDI-2-DMX-Plugin',
    },
    screenshot: {
      file: 'lc-1x-plus',
      alt: 'The LC-1X+ MIDI2DMX plugin: a 16-step by 8-segment grid painted in a rainbow of colours under transport and fixture controls.',
      source: 'LC1XPLUSPLUGIN.png in the LC-1X+ MIDI2DMX repository.',
    },
    order: 2,
  },

  // ── Photography & Imaging ───────────────────────────────────────────────────────────────────
  {
    id: 'dmg-darkroom',
    name: 'DMG Darkroom',
    category: 'photo',
    status: 'live',
    platform: 'Browser',
    summary:
      'A darkroom for Game Boy Camera photos: load a save, then apply palettes, effects and border frames, and export PNGs or GIFs.',
    description: [
      'DMG Darkroom loads Game Boy Camera .sav or .srm files (including from an Analogue Pocket SD card), shows the photos in their in-camera album order, and lets you apply palettes, effects and authentic border frames per photo or across the whole roll.',
      'It recovers photos deleted in-camera but not yet overwritten, decodes photo metadata from the save, imports any image into an empty slot dithered to four shades, and writes a modified save back for emulators and flash carts.',
    ],
    features: [
      '100+ palettes, with a custom palette editor',
      'CRT, LCD, halftone, Game Boy Printer and dithering effects',
      '21 Game Boy Camera border frames',
      'Batch PNG, animated GIF builder and contact sheets',
    ],
    inspiration: 'The Nintendo Game Boy Camera.',
    tags: ['Game Boy Camera', 'image', 'palettes'],
    links: {
      launch: 'https://dmgdarkroom.allmyfriendsarejpegs.com/',
      source: 'https://github.com/clickysteve/dmg-darkroom',
      docs: 'https://iamsteve.in/2026/05/07/dmg-darkroom-gb-camera-companion-app/',
    },
    screenshot: {
      file: 'dmg-darkroom',
      alt: 'DMG Darkroom with a demo save loaded: a grid of green four-shade Game Boy images and a large preview of a dithered Mandelbrot set.',
      source: 'Captured from the live app with a synthetic demo save (generated patterns, no real photos).',
    },
    featured: true,
    order: 1,
  },

  // ── Miscellany ──────────────────────────────────────────────────────────────────────────────
  {
    id: 'cartridge-index',
    name: 'Cartridge Index',
    category: 'misc',
    status: 'live',
    platform: 'Browser · installable',
    summary:
      'A library manager for the Analogue Pocket: scan the SD card, fill in box art and metadata, and keep track of what to play next.',
    description: [
      'Cartridge Index catalogues an Analogue Pocket library from the browser. It scans the SD card directly (ROMs, GB Studio games, video snaps, on-device screenshots and saves), fills in box art and metadata, and keeps status, ratings, notes, tags and collections.',
      'The library syncs to a private file in your own Google Drive, so it needs a Google sign-in, and can be exported as a full JSON backup. It installs as an offline-capable app.',
    ],
    features: [
      'SD card scanning with the File System Access API (Chrome / Edge)',
      'Box art and metadata from libretro-thumbnails, TheGamesDB and itch.io',
      'Status, ratings, notes, tags and collections',
      'Google Drive sync and JSON backup',
    ],
    tags: ['Analogue Pocket', 'library', 'hardware'],
    links: {
      launch: 'https://games.clickysteve.com/',
      source: 'https://github.com/clickysteve/cartridge-index',
    },
    order: 1,
  },
  {
    id: 'oh-mother',
    name: 'Oh Mother',
    category: 'misc',
    status: 'live',
    platform: 'macOS / Windows app',
    summary:
      'A save file editor for EarthBound on the SNES: names, levels, stats, inventory, money, Escargo Express storage and all 1024 story flags.',
    description: [
      'Oh Mother edits EarthBound save files (.srm and .sav, SNES, USA region). It exists because of an accidentally overwritten save, and the prospect of grinding through all the levels again to get back to where it had got to.',
      'It edits character names, levels, XP, HP and PP, stats, inventory, equipment, money, position, Escargo Express storage, story flags, permanent stat boosts and in-game preferences. Both mirror copies of each save block are updated and their checksums recomputed, and a .bak backup is made automatically. Many fields are mapped from community reverse-engineering, so treat values as best effort and check them in the game.',
    ],
    features: [
      'Per-character editor: stats, 14 inventory slots and equipment',
      '35 quick-jump locations for the party leader',
      'All 1024 story flags, searchable, with sanctuary presets',
      'Colour-coded hex viewer of the full 8 KB SRAM',
    ],
    tags: ['EarthBound', 'save editor', 'SNES'],
    links: {
      download: 'https://github.com/clickysteve/Oh-Mother-Earthbound-Save-File-Editor/releases/latest',
      source: 'https://github.com/clickysteve/Oh-Mother-Earthbound-Save-File-Editor',
    },
    screenshot: {
      file: 'oh-mother',
      alt: 'Oh Mother’s Character tab for Ness: stat fields, permanent stat boosts, fourteen inventory slots and equipment dropdowns in a dark window.',
      position: 'top',
      source: 'docs/screenshots/character.png in the Oh Mother repository.',
    },
    order: 2,
  },
];
