# Booty Bumpin' Brawl: notes for Claude

A fork of Belly Bumpin' Brawl, asked for by Curt. It is its own game: own name, look, saves (`booty_*`), rooms (`booty1/...`) and network version.

## Working on it

- **Live game:** https://allgutternobarlic.github.io/booty-bumpin-brawl/ (GitHub Pages, served from the root of `main`). The repo is `AllGutterNoBarlic/booty-bumpin-brawl`, a GitHub fork of `ZanderJensen7/belly-bumpin-brawl`.
- **Pushing to `main` puts it live** within a couple of minutes. Do it only when Curt asks.
- **Never send changes to the Belly repo from here.** `gh` aims pull requests from a fork at the original by default, so always pass `--repo AllGutterNoBarlic/booty-bumpin-brawl`.
- Work on the local `booty` branch, which tracks `origin/main`. Edit only `src/`, then run `node src/build.js && node src/check.js` and copy `src/booty-bumpin-brawl.html` to `index.html`. That file is the live game, and it can also be double-clicked to play.
- Bump `src/buildnum.txt` before building, and add a `CHANGELOG.md` entry, for every change. No Action publishes it: `.github/workflows/build.yml` only checks pull requests, unless it is started by hand.
- **Automated tests must be silent.** The announcer uses the Windows voice, which ignores the browser's mute flag: stub `speechSynthesis` before the page loads.
- Don't add new sound effects without someone listening to them first.

## How the code is laid out

- The game ships as **one HTML file**, but the source is split by system so two people rarely touch the same file. `src/build.js` stitches it back together:
  - `src/page.html`: the page skeleton and **all HTML markup** (screens, menus, lobby buttons such as `#segP`, the HUD). It has a `/*__CSS__*/` line and a `/*__JS__*/` line where the build drops the rest in.
  - `src/style.css`: all CSS.
  - `src/js/*.js`: the game script. The build joins these **in file-name order into one `<script>`**, so they share one global scope and order matters: something defined with `const`/`let` must come from an earlier file than any code that runs it at load time. Keep the number prefixes. To add a file, give it a number that puts it in the right place (for example `13b-hats.js`).
  - The JS is dense, mostly one-line code. Follow the existing style. Use grep across `src/js/` to find a function by name.
  - `src/fonts/*.woff2`: the two fonts. The build inlines them as data URIs at the `/*__FONTS__*/` line in `style.css`, so the game loads nothing from Google Fonts.
  - Then the build inlines `src/peerjs.min.js` at `/*__PEERJS__*/` and the build number at `__BUILD__`. If an old `src/src.html` turns up (from a stale branch), the build refuses to run: move that change into the split files and delete it.

**Which file holds what** (`src/js/`):

| File | What's in it |
|---|---|
| `01-utils-data.js` | helpers (`$`, `rnd`, `clamp`), screen size, colours, cosmetics catalogue (hats, faces, backs, icons, emotes) |
| `02-rules.js` | bot names, mutators `MUTS`, maps `MAPS`, modes `MODES`, perks `PERKS`, teams, shape maths |
| `03-deep-end.js` | the secret Deep End puzzle levels, the giant coaster's lane (`floatLane`) |
| `04-arena.js` | "is this spot on the table" checks (`onArena`), glass railings, `esc`, `shade`, `toast` |
| `05-settings.js` | `store` (localStorage `booty_*`), your profile `me`, volume settings |
| `05b-options.js` | player options: screen shake, flashes, colour-blind shapes, key bindings (`KB`) |
| `06-sfx.js` | audio setup and every sound effect (`SFX`) |
| `07-music.js` | procedural music |
| `08-announcer.js` | speech announcer (`say`) |
| `09-keyboard.js` | keyboard and pointer listeners, touch flags |
| `10-tips.js` | first-match control tips (`TUT`, `HINTS`) |
| `11-couch.js` | couch play (`PADS`, `LOC`, `couchJoin`, `hostGuest`) |
| `12-gamepad.js` | controller menu navigation (`gpNav`) and P1 input (`readInput`) |
| `13-match.js` | host state `S`, players, spawning, rounds, knock-outs, crates, drinks, emotes |
| `13b-booty.js` | cake meter, Booty Quake, `hitStop`, dominoes, cake slices, gas, and the Booty Ball / Cake Heist / Big Booty Boss modes (`CONT` holds their limits) |
| `13c-absurd.js` | the Big Sit, Balloon Booties, Loose Goose (`ABSURD` lists the rules picked more often) |
| `13d-walls.js` | permanent walls (`mapWalls`, `wallHit`), lives per mode (`nLives`), sudden death time, and the truck, throne and Bertha tricks (`gimStep`) |
| `13e-moves.js` | undies (`UND`), Diaper Bomb, implants, beans, and dropping back in after a fall (`dropStep`, `landDrop`) |
| `14-bots.js` | bot AI (`botThink`, `BOTLV`) |
| `15-sim.js` | `simStep`: the 60 Hz host simulation (movement, dashes, hits, mutators, belts, ice, seesaw) |
| `16-results.js` | end of round and match, scorecards, awards |
| `16b-vote.js` | map vote on the results screen (`S.vote`, `startVote`, `voteWinner`) |
| `17-net-relay.js` | `NET`, ICE servers, the MQTT relay client, room announcements, Esc menu (`toggleEsc`) |
| `18-host.js` | WebRTC signalling, `hostStart`, host-side messages (`hostMsg`), chat, `PROTO`, `PK`, `snapshot0` |
| `19-hub.js` | The Hub |
| `20-leaderboard.js` | public leaderboard |
| `21-join.js` | room browser, Quick Match, bot fill (`fillTick`), `joinStart`, `clientMsg`, `sendInput` |
| `22-events-fx.js` | particles, pops, rumble, and `onEv` (how every game event looks and sounds) |
| `23-canvas-sea.js` | canvas setup, mouse, sea background and floating props |
| `24-map-art.js` | map textures (`getTex`) and drawing the table (`drawArena`) |
| `24b-booty-art.js` | new map textures, goals, the giant peach, golden cake, moon |
| `24c-absurd-art.js` | the giant sitting booty, the goose, toilet rolls, butts bobbing in the punch |
| `24d-moves-art.js` | walls, the four booty maps, undies, diaper, implants, flying toilet, soap bubble, and the "which one is me" markers |
| `25-draw-things.js` | characters (`drawGuy`, hats, faces, backs), name tags, bombs, kegs, Deep End, floaters, bumpers |
| `25a-character.js` | `drawGuy`, cheeks, trunks patterns, and the jiggle springs (`jiggle`, `squish`) |
| `26-replay.js` | instant replay (`RPL`) |
| `27-camera.js` | `render()`, camera, auto-fit (`fitCam`) |
| `28-world-hud.js` | `drawWorld`, disco, `drawHUD`, `updateFX` |
| `29-touch.js` | on-screen touch controls |
| `30-progress.js` | levels and XP, cosmetic unlocks, stats, achievements (`ACH`) |
| `30b-daily.js` | daily challenges (`dailyList`, `dailyProgress`) |
| `31-menus.js` | screens (`showScreen`), lobby UI (`syncUI`), all button wiring |
| `31b-options.js` | the Settings panel (`#opts`) and the screen wake lock |
| `31c-attract.js` | the silent bot brawl behind the title screen |
| `32-main.js` | main loop (`logic`, `frame`), title preview |

Common jobs: a new map touches `02-rules.js` (shape), `24-map-art.js` (texture) and the `#segP` buttons in `page.html`. A new sound goes in `06-sfx.js` and gets played from `onEv` in `22-events-fx.js`. A new hat goes in `01-utils-data.js` (catalogue) and `25-draw-things.js` (`drawHat`).

- `src/check.js` makes sure every inline script in the built file parses.
- `og.png` (repo root) is the link preview image named in the `og:image` tag in `page.html`.
- `.gitattributes` keeps Unix line endings on every machine. The build splits `page.html` on `\n`, so don't remove it.

**Main pieces of the code:**
- **Host-authoritative networking.** One player's browser hosts and runs the simulation (`simStep`) at 60 Hz. Clients send inputs and receive snapshots about 30 times a second.
  - `snapshot0()` builds each snapshot. `netSnap` then leaves out the parts that have not changed, and `netFull` fills them back in on the other side. Everything is sent again once a second and when somebody joins.
  - Players are packed as arrays in the field order of `PK`.
  - Events go through `ev(type, fields)` and are handled in `onEv`. **The field name `k` is reserved for the event type**, so never use `k` as a field in an event payload.
- **`PROTO`.** Bump this number whenever you change network messages, the snapshot format or the `PK` fields. Players on mismatched builds then get told to refresh.
- **Connections.** Players connect directly with WebRTC through PeerJS. If that fails, the game falls back to a relay: a built-in MQTT-over-WebSocket client that uses free public brokers (emqx, hivemq, eclipse, mosquitto).
  - The badge in the bottom-right shows ping and the connection path.
  - The leaderboard (`booty1/lb/<uid>`, retained messages), the Hub (`booty1/hub/...`) and the room browser (`booty1/rooms/...`) also run over MQTT. There's no server of our own.
- **Couch play.** Extra controllers press START to join as local guests.
  - Player ids are `<ownerId>~<slot>`.
  - Controller ownership lives in `PADS`, and guest state in `LOC`.
  - Gamepad menu navigation is in `gpNav`.
- **Maps.** The `MAPS` object holds shapes (`c` circle, `r`/`s` rect) plus optional `belts`, `ice`/`grip` and `holes`. `open:(x,y)=>bool` says which parts of the edge are left open, and the rest gets a permanent wall; `inner` adds walls inside the map. Curt's rule: not every edge is lethal, and no pits in the middle. `rare` maps are kept out of the lobby. Textures are drawn in `getTex(id)`, and lobby map buttons live in `#segP`. The camera auto-fits each map (`fitCam`).
- **Keeping it smooth.** Curt noticed the lag, so watch these:
  - Freezing the game on a hit (`hitStop`) stops it for the whole room. Keep freezes tiny and rare.
  - `drawAhead` smooths motion between the 60 steps a second. It only changes what is drawn, never the real positions.
  - `stamp` paints the table and walls once. Anything that changes how they look must be part of its key.
  - A worker timer runs the match while the host's tab is hidden, and keeps a joined player's connection alive while theirs is.
  - Some public relays only pass about 10 updates a second. The friend reports how many arrived (`pg`, field `n`), `relayRate` sends that relay less, and the friend moves to a better one (`benchBrokers`) or reconnects after 3 silent seconds (`watch`).
  - `tuneQ` lowers the drawing resolution on slow computers.
- **Client prediction.** A joined player predicts their own **walking** locally (`32-main.js`, the `disp` block) and is corrected toward the host. **Dashes are not predicted**: they start when the host says so. Dash prediction was tried in build 70 and removed, because it fired dashes the host never made and cut dashes short on the joined player's screen. Don't bring it back without testing on real connections (including the relay) through knock-outs, respawns and round changes.
- **Saved data.** Settings and progress live in localStorage under `booty_*` keys, read and written through `store.get/set`. Stats live in `booty_stats`.
- **URL test flags.**
  - `?local` lets two tabs on one machine play together.
  - `?lag=200` fakes a 200 ms round trip for a joined player (use with `?local`). Test anything that touches client prediction with it.
  - `?forcerelay` and `?nortc` force the relay connection path.
  - `?deep`, `?donger`, `?hand`, `?disco`, `?hydro` force rare events.
  - `?touch` shows the mobile controls.

## Zander's design rules

- **Keep it TowerFall-simple:** a few intuitive rules, with lots of room for skill and counterplay. Don't stack extra rule layers.
- **The core is Space** (hold to charge, release to dash-bump) **plus Shift** (parry).
- In this fork Curt swapped the drink for **random undies**: F pulls out a pair, F again throws it, and another pair turns up every few seconds (`UND_T`). With a full booty, F lobs the Diaper Bomb. **There's no baseline gun.**
- **No aim previews or landing lines.** Reading a dash is part of the skill. A dotted reach line was removed in build 65 for this reason.
- Perks are mechanic or meme effects (Martyrdom, Uno Reverse...), never "+5% stat" bumps.
- In-game text is short and punchy. Avoid walls of text during play.
- **No pop-up words for abilities, hits, misses or falls** (Curt). Only goals, points, lives, KO streaks, map warnings and chat may show words.
- **The Booty Quake leaves no hole** (Curt).
- Special and hidden achievements always give a cosmetic reward.
- The direction is a friend-group party game, both online and couch. Joining has to just work.
