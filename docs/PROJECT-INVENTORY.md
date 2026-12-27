# Project inventory

Everything considered for the Slop Factory catalogue, what was verified, and what still needs
a human decision. Compiled on **11 October 2026** from three sources treated as complementary:

1. The projects page at <https://iamsteve.in/projects/> (out of date: it predates the Reimagined Instruments).
2. The public repositories of [github.com/clickysteve](https://github.com/clickysteve), including each README and docs folder.
3. The list of recent applications supplied with the brief (emmm, Feelers, FrakMC, ANVIL, DOWNBEAT, The Good Bits).

Every live URL below was requested on that date and returned HTTP 200, unless noted. Custom
domains were confirmed against each repository's GitHub Pages configuration (`CNAME`).
Descriptions on the site are taken from the READMEs and live apps, not invented.

The catalogue data itself lives in [`src/data/projects.ts`](../src/data/projects.ts) and
[`src/data/places.ts`](../src/data/places.ts).

## Items needing your review

| # | Item | Question |
|---|------|----------|
| 1 | **Grid Theory** | Public since December 2026, but with no release on GitHub, so it has only a *Source* button. Add `links.download` when one is published, and drop the sentence about building from source. |
| 2 | **Cartridge Index screenshot** | The live app opens behind a Google sign-in, so no representative screenshot could be captured without signing in to your account. It uses a typographic placeholder. A screenshot of your own library would be the obvious fix. |
| 3 | **OpenNura screenshot** | No screenshot of the app exists in the repo or the blog post (the post's only image is a 2018 photo of the headphones). Placeholder used. |
| 4 | **Statuses** | emmm and DOWNBEAT are *Live*; Feelers, FrakMC, ANVIL, SQUARED and PICTURESCUE are *Experimental* (updated 25 Oct 2026). M8 Librarian is *Beta*. picoTracker Librarian, OpenNura and Oh Mother are *Live* (updated 25 Oct 2026). |
| 5 | **Loop Saboteur** | v1.0.0 with a manual, but no binary release on GitHub, so it has *Manual* and *Source* buttons and no Download. Add `links.download` if builds are published. |
| 6 | **allmyfriendsaresynths / Bandcamp** | `allmyfriendsaresynths.com` does not resolve, and `allmyfriendsaresynths.bandcamp.com` does not exist. "allmyfriendsaresynths" therefore links to the YouTube channel (as on iamsteve.in), and "Bandcamp" is the Cow Tongue Taco Records page. These are one entry each rather than duplicates. |
| 11 | **Oh Mother screenshot** | The repo's Character-tab screenshot shows a local file path (`/Users/steve/Downloads/…`) in the title bar. It is already public in the README; swap it for another tab's screenshot if you would rather not show it. |
| 7 | **Featured** | emmm, CLATTER Pocket, The Good Bits, BENDR and DMG Darkroom: originally one per department with strong screenshots; CLATTER Pocket was added as a featured project on 3 Nov 2026. Change with `featured: true` in `projects.ts`. |
| 8 | **The Good Bits URL** | The README says the live app is at `clickysteve.github.io/the-good-bits/`; the Pages configuration serves it at `thegoodbits.allmyfriendsaresynths.com`, which is what the site uses. The README could be updated. |
| 9 | **Mega-Tools URL** | Same as above: README says `clickysteve.github.io/mega-tools/`, Pages serves `mega-tools.allmyfriendsaresynths.com`. |
| 10 | **Production domain** | `slopfactory.allmyfriendsaresynths.com` does not resolve yet. DNS has not been touched (see README › Deployment). |
| 12 | **Reimagined Instruments** | Resolved 19 Oct 2026: the department replaced Generative Music, its blurb no longer claims every title is a late-80s revival that plays MIDI, and The Breakery moved to Audio & Music Tools. Old `#generative` and `#other` links still work through `aliases` in `src/data/categories.ts`. |

## Included in the catalogue

### Reimagined Instruments

| Project | Live | Source | Status | Screenshot | Notes |
|---|---|---|---|---|---|
| **emmm** | <https://emmm.allmyfriendsaresynths.com/> | [emmm](https://github.com/clickysteve/emmm) | Live | Captured from the live app (`?demo`) | Recreation and continuation of *M* (Intelligent Music, 1986–87). Docs: [Quick Start](https://github.com/clickysteve/emmm/blob/main/docs/QUICK-START.md). Not on iamsteve.in. |
| **Feelers** | <https://feelers.allmyfriendsaresynths.com/> | [feelers](https://github.com/clickysteve/feelers) | Live | Captured from the live app (default "First Contact") | Inspired by Dr. T's *Fingers* (Emile Tobenfeld, 1988) and MIDI-AX. In-app guide; no separate quick start. Not on iamsteve.in. |
| **FrakMC** | <https://frakmc.allmyfriendsaresynths.com/> | [frakmc](https://github.com/clickysteve/frakmc) | Live | `docs/images/qs-julia.png` from the repo | Hugh McDowell's *Fractal Music Composer 2*. Docs: [Quick Start](https://github.com/clickysteve/frakmc/blob/main/docs/QUICK-START.md). Not on iamsteve.in. |
| **ANVIL** | <https://anvil.allmyfriendsaresynths.com/> | [anvil](https://github.com/clickysteve/anvil) | Live | Captured from the live app (Colour palette, themes generated) | Dr. T's *Tunesmith* (Jim Johnson, 1988–91). Not on iamsteve.in. |
| **DOWNBEAT** | <https://downbeat.allmyfriendsaresynths.com/> | [downbeat](https://github.com/clickysteve/downbeat) | Live | `docs/images/downbeat.png` from the repo | Intelligent Music's *UpBeat* (1987). Docs: [Quick Start](https://github.com/clickysteve/downbeat/blob/main/docs/QUICK_START.md). Not on iamsteve.in. |
| **SQUARED** | <https://squared.allmyfriendsaresynths.com/> | [squared](https://github.com/clickysteve/squared) | Live | Captured from a local build of the repo (main at `482b51e`), cursor moved to X 06 · Y 07 | David Snow's *MIDI Square* (Atari ST); unofficial, clean-room. Added on 18 Oct 2026. The live URL comes from the repo's README and `CNAME`; it could not be requested from the build environment, so the screenshot was taken from the same code built locally. README only; no separate docs. Not on iamsteve.in. |
| **PICTURESCUE** | <https://picturescue.allmyfriendsaresynths.com/> | [picturescue](https://github.com/clickysteve/picturescue) | Live | Captured from a local build of the repo (main at `998c216`), ST low-res demo picture playing | Written "PICTURESCUE" in the app, README and repository name (not "Picturesque"). Picture Music (Gareth Jones, Atari ST); clean-room, a new instrument rather than a recreation. Added on 25 Oct 2026. The live URL comes from the README and `CNAME`; it could not be requested from the build environment, so the screenshot was taken from the same code built locally. README only; no separate quick start. |
| **Sal-Mar Superstar** | <https://sal-mar-superstar.allmyfriendsaresynths.com/> | [sal-mar-superstar](https://github.com/clickysteve/sal-mar-superstar) | Experimental | Captured from the live app on 13 Dec 2026 (Construction patch playing, Supervisor level), cropped below the panels | Playable reconstruction of the *Sal-Mar Construction* (Salvatore Martirano with Sergio Franco, Richard Borovec and James Divilbiss, University of Illinois, 1969–72), from Franco's 1974 thesis. Added on 13 Dec 2026. **HTTPS pending:** on 13 Dec 2026 DNS was correct but GitHub Pages was still serving its `*.github.io` certificate, so the https link showed a certificate error. The site only accepts https links, and the app cannot start its sound on plain http (AudioWorklet needs a secure page), so the entry links https and starts working once the certificate is issued; then enforce HTTPS in the repo's Pages settings. The screenshot was taken by serving the live files through localhost. |
| **TRIADEX-TRA** | <https://triadex-tra.allmyfriendsaresynths.com/> | [triadex-tra](https://github.com/clickysteve/triadex-tra) | Experimental | Captured from the live app on 23 Dec 2026 (Three Cabinets playing) | Reconstruction and expansion of the *Triadex Muse* (Edward Fredkin and Marvin Minsky, Triadex, early 1970s). Docs: [The original Muse](https://github.com/clickysteve/triadex-tra/blob/main/docs/THE-ORIGINAL-MUSE.md). Added on 23 Dec 2026. Moved to its custom domain on 24 Dec 2026. |

### Audio & Music Tools

| Project | Live / download | Source | Status | Screenshot | Notes |
|---|---|---|---|---|---|
| **The Breakery** | <https://breakery.allmyfriendsaresynths.com/> | [the-breakery](https://github.com/clickysteve/the-breakery) | Live | Captured from a local build of the repo (main at `dc97fba`), demo kit, seed 4242, after BATCH | Generative breakbeat instrument for your own one-shots; an original instrument (not a reimagining), so no inspiration line. Filed under Audio & Music Tools, first in the department, on 19 Oct 2026. Added on 18 Oct 2026. The live URL comes from the repo's README and `CNAME`; it could not be requested from the build environment, so the screenshot was taken from the same code built locally. Its README notes it has not yet been evaluated by ear. The screenshot predates the CHOP, ROLLS, MUTATE, MIXER and OUTPUT tabs and could do with a refresh. Not on iamsteve.in. |
| **CLATTER** | <https://clatter.allmyfriendsaresynths.com/> | [clatter](https://github.com/clickysteve/clatter) | Live | Captured from a local build of the repo (main at `0c5b524`), MACHINE pattern generated with a generated kit | Generative drum workstation on the LXR-02 open-source engine (WebAssembly). An original instrument, filed in Audio & Music Tools next to The Breakery. Added on 25 Oct 2026. Same URL and screenshot caveats as PICTURESCUE. The description claims only what the README documents: per-hit parameter locks exist in the engine code, but the LXR sequencer's locks are explicitly not ported and no per-step sound variation or conditional synthesis is advertised. |
| **CLATTER Pocket** | Emulator: <https://clatter-pocket.allmyfriendsaresynths.com/demo/> · Installer: <https://clatter-pocket.allmyfriendsaresynths.com/installer/> · Website: <https://clatter-pocket.allmyfriendsaresynths.com/> | [clatter-pocket](https://github.com/clickysteve/clatter-pocket) | Live | Captured from the live demo on 3 Nov 2026 (generated kit and pattern playing, SEQ page), cropped to the emulated FM-1 panel | Custom firmware for the M-VAVE FM-1 running the Erica Synths LXR-02's open-source sound engine: the hardware sibling of CLATTER, listed straight after it. Links come from the project website's own buttons (TRY IN BROWSER → `demo/`, INSTALL FIRMWARE → `installer/`); both still returned HTTP 200 on 13 Dec 2026. Button labels are Emulator, Install, Source and Website (`linkLabels`), because Launch and Download would mislead. On 13 Dec 2026 the website marked firmware 1.0.0 HARDWARE VERIFIED (tested on a physical FM-1, including switching to official firmware and back), so the description now says so and no longer calls it experimental. The repo's own images (`docs/*.png`) show older firmware versions, so they were not used. Featured. Added on 3 Nov 2026. Status changed from Experimental to Live on 13 Dec 2026. |
| **The Good Bits** | <https://thegoodbits.allmyfriendsaresynths.com/> | [the-good-bits](https://github.com/clickysteve/the-good-bits) | Live | Captured from the live app after processing a synthesised drum loop | Chop, Stretch, Both, Play Nice, Flip, Stretch FX, Lab. The audio was generated for the screenshot; no third-party recordings. |
| **Loop Saboteur** | Manual: <https://clickysteve.github.io/Loop-Saboteur/> | [Loop-Saboteur](https://github.com/clickysteve/Loop-Saboteur) | Live (v1.0.0, build from source) | `docs/loop-saboteur-UI.png` from the repo | JUCE 8 AU/VST3 plugin, GPL-3.0. |
| **Grid Theory** | none | [grid-theory](https://github.com/clickysteve/grid-theory) | Live (build from source) | Drawn from the real window by the repo's `UISnapshot` tool (`drum` scene, Classic theme, a v0.30.0 build; the repo is at v0.31.0) | JUCE 8 plugin: AU MIDI FX for Logic, plus AU/VST3/CLAP. Changed from In development to Live on 27 Dec 2026. Chord mode is not listed because it is retired from the window, although the README still describes it. See review item 1. |
| **M8 Librarian** | <https://m8librarian.allmyfriendsaresynths.com/> | [m8-librarian](https://github.com/clickysteve/m8-librarian) | Beta (v0.4.1) | Captured from the live app's synthetic demo card | Dirtywave M8 SD card librarian. |
| **picoTracker Librarian** | <https://pt-librarian.allmyfriendsaresynths.com/> | [pico-tracker-librarian](https://github.com/clickysteve/pico-tracker-librarian) | Live | `screenshots/pattern-editor.png` from the repo | Named "Pico Tracker Librarian" on iamsteve.in; the app calls itself "picoTracker Librarian". Projects page links with `http://`; the site uses `https://`. |
| **Mega-Tools** | <https://mega-tools.allmyfriendsaresynths.com/> | [mega-tools](https://github.com/clickysteve/mega-tools) | Live | Captured from the live site | Represented as **one entry**: the suite has ten tools, most of them little-scale's GENMDDJ `user-tools` copied in as-is. The two parts built in this repo (palette patcher features, GENMDDJ Web Player) are described in the entry. Listing each tool would flood the catalogue with near-identical entries. |
| **OpenNura for Mac** | [v1.0.0 release](https://github.com/clickysteve/open-nura-mac/releases/tag/v1.0.0) | [open-nura-mac](https://github.com/clickysteve/open-nura-mac) | Live | none | Fork of jamesy0ung/opennura. Docs: [blog post](https://iamsteve.in/2026/07/30/opennura-for-macos/). Included as requested; it is an audio-hardware utility rather than a creative tool. |
| **AMFAS Music Library** | <https://musiclibrary.allmyfriendsaresynths.com/> | [amfas-music-library](https://github.com/clickysteve/amfas-music-library) | Live (v3.0.0) | Captured from the live site on 27 Dec 2026, after its redesign | CC BY-NC-SA 4.0 music library with previews, audio analysis, a Sound Map and embeds. Moved here from Other Places on 12 Oct 2026. |
| **ECHOLALIA** | <https://echolalia.allmyfriendsaresynths.com/> | [echolalia](https://github.com/clickysteve/echolalia) | Live | Captured from the live site (main at `1e4bbda`), Long Tongue look, demo recording | Melodic syllable repeater; an original effect, so no inspiration line. Added on 22 Dec 2026, when the custom domain was not yet serving a valid certificate. |
| **Garden Hose** | [v0.5 beta release](https://github.com/clickysteve/garden-hose/releases/tag/v0.5-beta) | [garden-hose](https://github.com/clickysteve/garden-hose) | Beta | `docs/images/window-rain.png` from the repo | JUCE 8 AU/VST3/CLAP plugin for macOS 12+, AGPL-3.0, notarised installer. Inspired by the *Cooper Time Cube* (Duane H. Cooper and Bill Putnam, 1971). Manual: [online](https://garden-hose.allmyfriendsaresynths.com/), and a [PDF](https://github.com/clickysteve/garden-hose/blob/main/docs/Garden-Hose-Manual.pdf). Added on 23 Dec 2026. When a new version is released, update `links.download`. |
| **Again and Again** | <https://again-and-again.allmyfriendsaresynths.com/> · [latest release](https://github.com/clickysteve/again-and-again/releases/latest) | [again-and-again](https://github.com/clickysteve/again-and-again) | Live (v0.1.0) | `docs/images/window-tank.png` from the repo | JUCE 8 AU/VST3/CLAP plugin for macOS 12+, AGPL-3.0, notarised installer, with a browser version. Inspired by *I Am Sitting in a Room* (Alvin Lucier, 1969). Manual: [PDF](https://github.com/clickysteve/again-and-again/blob/main/docs/Again-and-Again-Manual.pdf). Added on 23 Dec 2026. The download link follows the latest release by itself. |
| **Spin Cycle** | <https://spin-cycle.allmyfriendsaresynths.com/> · [latest release](https://github.com/clickysteve/spin-cycle/releases/latest) | [spin-cycle](https://github.com/clickysteve/spin-cycle) | Live (v0.1.0) | `docs/spin-cycle.png` from the repo | JUCE 8 AU/VST3/CLAP plugin for macOS 12+, AGPL-3.0, notarised installer, with a browser version that runs the same engine. Inspired by a washing machine. Manual: [PDF](https://github.com/clickysteve/spin-cycle/blob/main/docs/Spin-Cycle-Manual.pdf). Added on 24 Dec 2026, when the custom domain was not yet serving a valid certificate. The download link follows the latest release by itself. |
| **Bubble Chamber** | [v0.1 beta release](https://github.com/clickysteve/bubble-chamber/releases/tag/v0.1-beta) | [bubble-chamber](https://github.com/clickysteve/bubble-chamber) | Experimental (v0.1 beta) | `docs/images/window.png` from the repo | JUCE 8 AU/VST3/CLAP plugin for macOS 12+, AGPL-3.0, notarised installer. Inspired by Marcel Minnaert's work on the sound of bubbles (1933) and Donald Glaser's bubble chamber (1952). Manual: [online](https://bubble-chamber.allmyfriendsaresynths.com/), with a toy tank and recordings, not a browser version of the plugin. Added on 24 Dec 2026. The download link names the release, because GitHub's latest-release link skips pre-releases: update it with each new version. |
| **Octo Punch** | Manual: [MANUAL.md](https://github.com/clickysteve/octopunch/blob/main/docs/MANUAL.md) | [octopunch](https://github.com/clickysteve/octopunch) | Experimental (v0.1.0, build from source) | `docs/images/fight-night.png` from the repo (main at `7c1db4a`), the Fight night skin | JUCE 8 AU/VST3/CLAP plugin and standalone app, AGPL-3.0. An original instrument, so no inspiration line. Added on 27 Dec 2026, when it had no release on GitHub, so it has *Manual* and *Source* buttons and no Download: add `links.download` when one is published, and drop the sentence about building from source. |
| **Crate Digger** | <https://digger.allmyfriendsaresynths.com/> | [crate-digger](https://github.com/clickysteve/crate-digger) | Live (v0.1.0) | `docs/screenshot.png` from the repo (main at `630d90c`); it predates the Pads page | Digs samples out of the Internet Archive, Wikimedia Commons, Freesound, NASA and BBC Sound Effects. The README writes the name in capitals; the app's own header says Crate Digger. An original tool, so no inspiration line. Added on 27 Dec 2026. |

### Video & Visual Tools

| Project | Live / download | Source | Status | Screenshot | Notes |
|---|---|---|---|---|---|
| **BENDR** | <https://bendr.allmyfriendsaresynths.com/> | [bendr](https://github.com/clickysteve/bendr) | Live | `docs/doc_ui.png` from the repo | Circuit-bent video processor. Written "BENDR" in the app and README, "Bendr" on iamsteve.in. |
| **LC-1X+ MIDI2DMX** | [latest release](https://github.com/clickysteve/LC-1X-Plus-MIDI-2-DMX-Plugin/releases/latest) | [LC-1X-Plus-MIDI-2-DMX-Plugin](https://github.com/clickysteve/LC-1X-Plus-MIDI-2-DMX-Plugin) | Live (v1.3.1) | `LC1XPLUSPLUGIN.png` from the repo | **Lighting control**: a MIDI FX plugin driving DMX fixtures via the BoomLights LC-1X+. Filed under Video & Visual, not Audio. Unofficial; not affiliated with BoomLights. Release assets: macOS pkg/AU/VST3/app, Windows VST3/standalone. |

### Photography & Imaging

| Project | Live | Source | Status | Screenshot | Notes |
|---|---|---|---|---|---|
| **DMG Darkroom** | <https://dmgdarkroom.allmyfriendsarejpegs.com/> | [dmg-darkroom](https://github.com/clickysteve/dmg-darkroom) | Live | Captured from the live app with a synthetic save | The save was built in the page with the app's own `GBCam.writePhotoToSlot` (the same technique as its e2e tests) and contains generated patterns, not real photos. Docs: [blog post](https://iamsteve.in/2026/05/07/dmg-darkroom-gb-camera-companion-app/). Written "DMG DarkRoom" in the app. |

### Miscellany

| Project | Live | Source | Status | Screenshot | Notes |
|---|---|---|---|---|---|
| **Cartridge Index** | <https://games.clickysteve.com/> | [cartridge-index](https://github.com/clickysteve/cartridge-index) | Live | none (sign-in wall) | Analogue Pocket library manager. Kept out of any games category, as asked. See review item 2. |
| **Oh Mother** (EarthBound Save File Editor) | [v1.0.0 release](https://github.com/clickysteve/Oh-Mother-Earthbound-Save-File-Editor/releases/latest) (macOS .dmg, Windows .exe) | [Oh-Mother-Earthbound-Save-File-Editor](https://github.com/clickysteve/Oh-Mother-Earthbound-Save-File-Editor) | Live | `docs/screenshots/character.png` from the repo | tkinter editor for EarthBound (SNES, USA) `.srm`/`.sav` saves. Added on 12 Oct 2026. MIT. |

## Other Places

| Destination | URL | Verified as |
|---|---|---|
| allmyfriendsaresynths (YouTube) | <https://www.youtube.com/c/allmyfriendsaresynths> | Channel "Stephen McLeod": electronic music, glitchy visuals, unusual gear |
| Cow Tongue Taco Records (Bandcamp) | <https://cowtonguetacorecords.bandcamp.com/> | "Independent, tape based label from Glasgow"; the label most of the music is released on |
| Music Collection DB | <https://music.clickysteve.com/> | Notion + Last.fm gallery of a CD and vinyl collection ([repo](https://github.com/clickysteve/music-collection)). Moved here from Audio & Music Tools on 12 Oct 2026 |
| AMFAS Shop | <https://shop.allmyfriendsaresynths.com/> | "allmyfriendsaresynths – i make stuff": music, photo books and other offerings |
| iamsteve.in projects | <https://iamsteve.in/projects/> | The existing projects page |
| GitHub | <https://github.com/clickysteve> | Source for most of the catalogue |

Also verified but **not** included (photography portfolios, not software; easy to add to
`places.ts` if wanted): <https://allmyfriendsarejpegs.com/> (photo blog) and
<https://stephenmcleodphoto.com/> (photography folio).

## Considered and excluded

| Repository / item | Why |
|---|---|
| `octabam`, `octemu` | Forks of other people's Octatrack projects (sambanks/octabam, markandrus/octemu). Interesting, but not original work. |
| `genmddj` | Fork of little-scale/genmddj. Represented through Mega-Tools instead. |
| `midigrid` | Fork of jaggednz/midigrid (a norns helper library), last touched 2022. |
| `music-collection` | Listed under Other Places rather than as a tool. |
| `greek-grammar-practice`, `holding-pattern-daily-planner` | Learning and productivity tools, not creative software. |
| `alfred-remote-workflows`, `Alfred-Workflows`, `alfred-workflows-1`, `vlc-alfred-remote-control`, `Keyboard-Maestro-Macros`, `PopClip-Extensions` | Automation and macOS utilities. |
| `qmk_keyboard_layouts`, keyboard and iPod build logs | Hardware hobby projects and logs, not software in the catalogue sense. |
| `legal-process-review-tool`, `legal-templates`, `legalmattic`, `policy`, `dmca` | Legal and work projects. |
| `notifyslack`, `clickysteve.github.io`, `test`, `info`, `TrackerIssues` | Old utilities, scaffolding or empty. |
| Publications, allmyfriendsarejpegs.com, stephenmcleodphoto.com | Not software (see Other Places note above). |

## Local folders not on GitHub

`~/Documents/Scripts` also contains `FMC`, `M`, `micro-nation` and `good-bits-sample-chopper`.
They were not inspected in depth and nothing from them is published: the catalogue only lists
work with a public presence. `micro-nation` may be a future entry.

## Screenshot sources

Source images are in [`assets/screenshots/`](../assets/screenshots/), named by project id; the
web versions in `public/screenshots/` are generated from them by `npm run images`. Live
captures were taken on 11 October 2026 at 1440 × 900 in headless Chrome. Web MIDI was stubbed
with an empty device list so the apps showed their normal no-device state rather than a
permission error. Repository images are used unchanged apart from resizing to at most 1600 px
wide. Each entry's `screenshot.source` field in `projects.ts` records its origin.
