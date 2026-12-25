# Imperium Gym Stack — Open-Source Research

Verified comparison of **22 GitHub repositories** for an open-source, Lyfta-style workout tracker and exercise library for **Imperium**: GitHub Pages / React + Vite PWA, optional iOS app, exercise form animations, and a red-highlighted muscle-pressure heatmap.

**Browse the visual site:** [https://alinikkhah2001.github.io/IMPERIUM-Gym/](https://alinikkhah2001.github.io/IMPERIUM-Gym/)

Full write-up: [RESEARCH.md](RESEARCH.md) · Screenshots: [`assets/screenshots/`](assets/screenshots/)

Research was verified from local clones on **December 24, 2026**.

## Quick stats

| Metric | Value |
|---|---|
| Repositories audited | 22 |
| Workout trackers | 9 |
| Exercise datasets / media libraries | 9 |
| Muscle-map highlighters | 4 |
| Recommended GitHub Pages bundle | ~60 MB |

## Key findings & license alerts

1. **The HD video repo is dead.** [harshvishu/free-exercise-db-with-videos](https://github.com/harshvishu/free-exercise-db-with-videos) still has its MIT-licensed JSON (317 exercises with `formCues`, `commonMistakes`, and `breathing` notes), plus 3 preview GIFs, but its hosted API now returns HTTP 410 ("Shut Down") and its Cloudflare R2 video URLs return 401.
2. **The Lyfta-style red-muscle GIFs are proprietary.** The 180×180 gray-man + red-muscle GIFs in [mohamedatef90/exercise-library](https://github.com/mohamedatef90/exercise-library), [Johnson-Jia/exercises-dataset](https://github.com/Johnson-Jia/exercises-dataset), and [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset) are byte-identical **GymVisual** copyrighted assets. They are omitted from this public repo and must stay out of any public open-source release (private local use only).
3. **openGym moved and splits its license.** `tibi-iorga/openGym` redirects to [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) (~27.5k stars). Its code is **AGPL-3.0**, while its 216 MB exercise media catalogue (180px webp stills + mp4 clips) is GymVisual-licensed and explicitly excluded from AGPL. Its GitHub Pages build (`VITE_DEMO=1`) runs in browser-only demo/guest mode using `localStorage` (`gym_state_v1`) and `IndexedDB`.
4. **RepDB free tier forbids dataset redistribution.** [RepDB/exercise-dataset](https://github.com/RepDB/exercise-dataset) has clean 512×512 WebP start/peak illustrations, but its free-tier media license prohibits redistributing the illustrations as a dataset in a public open-source repo.

## 1. Open-source workout tracker starters (9 repos)

| Repo | Stack | GitHub Pages / Static? | Self-Host | License | Built-in Muscle Map & Media | Fit for Imperium (React + PWA + iOS) |
|---|---|---|---|---|---|---|
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | React 19, Vite, Zustand, Node API | Demo mode only (`VITE_DEMO=1`, `localStorage` + `IndexedDB`) | Yes (Docker, passkeys, sync) | AGPL-3.0 code; media proprietary (GymVisual) | 6,554 exercises, 180px webp/mp4 clips, muscle balance & fatigue maps | Closest to Lyfta; great to self-host or study UX, but copying code makes Imperium AGPL if shared |
| [AbnerBarretto/Agon](https://github.com/AbnerBarretto/Agon) | React 19 + TS, Vite PWA | Yes (offline static PWA) | Optional (Supabase/NestJS) | MIT | ~65 exercises (Portuguese), 1 static body PNG | **Best permissive React/TS reference** (offline IndexedDB + Hevy CSV import) |
| [promhetus/Ignite](https://github.com/promhetus/Ignite) | Single-file vanilla JS + IndexedDB | Yes (zero build step) | Not needed | MIT | 330 exercises, tappable 10-region muscle heatmap, no media | Super easy to drop into anything, plain JS rather than React |
| [N-O-P-E/Ballast](https://github.com/N-O-P-E/Ballast) | React 18, Vite PWA | Yes (`localStorage`) | Docker | MIT | None | Lightweight, more calisthenics/bodyweight focused |
| [Snouzy/workout-cool](https://github.com/Snouzy/workout-cool) | Next.js 16, Prisma, Postgres | No (needs server + DB) | Yes (Docker) | MIT | CSV exercises + YouTube embeds, no muscle map | Best MIT full-stack option if YouTube embeds are acceptable |
| [Cawlumm/lyftr](https://github.com/Cawlumm/lyftr) | Expo Web + Go backend | Needs Go backend | Yes (Docker) | AGPL-3.0+ | Start/end photos + body-map picker | Name is close to Lyfta, but server-coupled |
| [wger-project/wger](https://github.com/wger-project/wger) | Django + htmx | No | Yes (Docker) | AGPL-3.0+; CC-BY-SA data | Wikimedia muscle SVGs, images/videos | Mature, but heavy and server-bound |
| [InlitX/GymMane](https://github.com/InlitX/GymMane) | Flutter / Dart | Flutter web build | Yes | GPL-3.0 (+ credit); CC BY-SA art | 515 exercises, 473 frame animations, body map, Lyfta/Hevy import | Great offline ideas, wrong stack for React |
| [tribett/garage-wod](https://github.com/tribett/garage-wod) | Web app | Static/self-hosted | Yes | Open source | WOD / garage gym logging | Niche CrossFit/WOD style rather than Lyfta-style hypertrophy tracking |

## 2. Exercise datasets & media libraries (9 repos)

| Dataset | Exercises | Media Format | Disk Size | License (Code + Media) | Best Use |
|---|---|---|---|---|---|
| [ozansozuozgit/flow-exercise-dataset](https://github.com/ozansozuozgit/flow-exercise-dataset) | 1,324 (1,257 animated) | 3-frame SVG loops (white line art on dark; AI-generated) | 63 MB (54 MB assets) | MIT data + CC0 art (provenance gaps documented) | **Best clean, lightweight animation set for GitHub Pages** |
| [bryllim/workout-guide](https://github.com/bryllim/workout-guide) | 302 | 512×512 SVG/PNG 3-frame pose art (Everkinetic-based) | 61 MB | MIT code + CC BY-SA 4.0 art | Clean pose loops if share-alike attribution is fine |
| [RepDB/exercise-dataset](https://github.com/RepDB/exercise-dataset) | 708 | 512×512 WebP start/peak illustrations | 45 MB | MIT code; free-tier media forbids redistributing as dataset | Good visuals, but license clashes with a public open-source repo |
| [yuhonas/free-exercise-db](https://github.com/yuhonas/free-exercise-db) | 897 | 2 real photos per move (start/end) | 107 MB | Unlicense JSON; image rights unclear | Clean public-domain exercise metadata & muscle lists |
| [harshvishu/free-exercise-db-with-videos](https://github.com/harshvishu/free-exercise-db-with-videos) | 317 | Videos dead (401/410); 3 preview GIFs left | 4.7 MB | MIT | Borrow its JSON for `formCues`, `commonMistakes`, and `breathing` |
| [Cawlumm/open-exercise-db](https://github.com/Cawlumm/open-exercise-db) | 800+ | Structured JSON + photo references | Lightweight | Open source | Companion dataset for Lyftr |
| [mohamedatef90/exercise-library](https://github.com/mohamedatef90/exercise-library) | 1,112 | 180×180 gray-man + red-muscle GIFs | ~106 MB | README claims MIT (no LICENSE file); **GymVisual copyrighted GIFs** | Private local use only—keep out of any public repo |
| [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset) | 1,324 | 180×180 gray-man + red-muscle GIFs | ~169 MB | **GymVisual copyrighted GIFs** | Private local use only—byte-identical to exercise-library |
| [Johnson-Jia/exercises-dataset](https://github.com/Johnson-Jia/exercises-dataset) | 1,324 | 180×180 gray-man + red-muscle GIFs | ~169 MB | **GymVisual copyrighted GIFs** | Private local use only—byte-identical to exercise-library |

## 3. Dynamic red muscle-map highlighters (4 repos)

| Library | Platform | Look & Red Heatmap | License |
|---|---|---|---|
| [crmapache/js-rich-body-highlighter](https://github.com/crmapache/js-rich-body-highlighter) | React, Vue, Svelte, vanilla JS | Closest to Lyfta—shaded 3D-style front/back male/female anatomy, 14 groups, 0–100 intensity, `#ff0000` red default | MIT |
| [vulovix/body-muscles](https://github.com/vulovix/body-muscles) | Framework-agnostic TS/SVG (`file://` works) | Flat SVG, 89 granular regions, 0–10 slate→yellow→orange→red heatmap | Apache-2.0 |
| [melihcolpan/MuscleMap](https://github.com/melihcolpan/MuscleMap) | Native SwiftUI / UIKit (iOS 17+, macOS 14+) | 36 groups, gray→yellow→orange→red workout heatmap (openGym's outlines come from this) | MIT |
| [HichamELBSI/react-native-body-highlighter](https://github.com/HichamELBSI/react-native-body-highlighter) | React Native / Expo | Flat SVG per-part highlight | MIT |

## Recommended starter packs

### Option A — GitHub Pages / Imperium React + Vite PWA + iOS (~60 MB total, 100% permissive)

Well under GitHub Pages' 1 GB limit.

- **App shell:** Build a dedicated React + Vite gym tab inside Imperium, using [Agon](https://github.com/AbnerBarretto/Agon) for MIT offline IndexedDB/PWA patterns, and studying [openGym](https://github.com/DuarteSantos8/openGym)'s muscle-fatigue math without copying AGPL code.
- **Exercise animations:** [flow-exercise-dataset](https://github.com/ozansozuozgit/flow-exercise-dataset) (1,257 looping 3-frame SVGs, MIT + CC0) + optionally [workout-guide](https://github.com/bryllim/workout-guide) (CC BY-SA 4.0) for extra pose art.
- **Red muscle-pressure heatmap:** [js-rich-body-highlighter](https://github.com/crmapache/js-rich-body-highlighter) on web/PWA (primary target muscle at intensity `90–100` bright red, secondary stabilizers at `35–50` softer red) + [MuscleMap](https://github.com/melihcolpan/MuscleMap) for Imperium's iOS app.
- **Form cues & instructions:** Combine `yuhonas/free-exercise-db` JSON (Unlicense) with `harshvishu/free-exercise-db-with-videos` JSON (MIT) for step-by-step `formCues`, `commonMistakes`, and `breathing` notes.
- **Private local swap (optional):** Keep `exercise-library` GIFs only in a gitignored local folder if ever wanted personally; always ship `flow-exercise-dataset` in public repos.

### Option B — Self-hosted Docker stack

- Run [openGym](https://github.com/DuarteSantos8/openGym) via Docker (passkeys, cross-device sync, muscle balance/fatigue maps, Apple Watch/Android), or fork [workout-cool](https://github.com/Snouzy/workout-cool) for an MIT-licensed full stack if YouTube embeds are acceptable.

## Screenshot gallery

License-safe previews included in this repo. Proprietary GymVisual GIFs are **not** included.

### Agon (MIT)

| Today | Muscle map | Progress |
|---|---|---|
| ![Agon today workout](assets/screenshots/agon-today-workout.png) | ![Agon muscle map](assets/screenshots/agon-muscle-map.png) | ![Agon progress](assets/screenshots/agon-progress.png) |

### openGym (UI screenshots; code AGPL-3.0)

| Home | Workout | Stats | Plan |
|---|---|---|---|
| ![openGym home](assets/screenshots/opengym-home.png) | ![openGym workout](assets/screenshots/opengym-workout.png) | ![openGym stats](assets/screenshots/opengym-stats.png) | ![openGym plan](assets/screenshots/opengym-plan.png) |

### flow-exercise-dataset (CC0 artwork / MIT data)

| Catalog | Catalog animation | Seated biceps curl `0390` | Triceps dip `0813` |
|---|---|---|---|
| ![flow exercise catalog](assets/screenshots/flow-exercises.png) | ![flow exercise catalog animation](assets/screenshots/flow-exercises.gif) | ![flow 0390](assets/screenshots/flow-0390.gif) | ![flow 0813](assets/screenshots/flow-0813.gif) |

### workout-guide (CC BY-SA 4.0 art)

Credit: [bryllim/workout-guide](https://github.com/bryllim/workout-guide) and Everkinetic.

![workout-guide sample pose art](assets/screenshots/wg-sample.png)

### Muscle maps (MIT)

| js-rich-body-highlighter | MuscleMap front | MuscleMap back | MuscleMap workout heatmap | MuscleMap thermal heatmap |
|---|---|---|---|---|
| ![js-rich-body-highlighter](assets/screenshots/js-rich-body-highlighter-hero.png) | ![MuscleMap male front](assets/screenshots/musclemap-male-front.png) | ![MuscleMap male back](assets/screenshots/musclemap-male-back.png) | ![MuscleMap workout heatmap](assets/screenshots/musclemap-heatmap-workout.png) | ![MuscleMap thermal heatmap](assets/screenshots/musclemap-heatmap-thermal.png) |

## License & attribution

This research repository collects **links, notes, and license-safe preview screenshots**. It does not redistribute GymVisual media, RepDB free-tier illustrations, or other restricted datasets.

| Source | License / credit |
|---|---|
| [AbnerBarretto/Agon](https://github.com/AbnerBarretto/Agon) screenshots | MIT |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) UI screenshots | App code AGPL-3.0; exercise media catalogue is GymVisual-licensed and excluded from AGPL |
| [ozansozuozgit/flow-exercise-dataset](https://github.com/ozansozuozgit/flow-exercise-dataset) | MIT data + CC0 art (provenance gaps documented) |
| [bryllim/workout-guide](https://github.com/bryllim/workout-guide) | MIT code + **CC BY-SA 4.0** art. Credit **bryllim/workout-guide** and **Everkinetic**. Share-alike applies to the artwork. |
| [crmapache/js-rich-body-highlighter](https://github.com/crmapache/js-rich-body-highlighter) | MIT |
| [melihcolpan/MuscleMap](https://github.com/melihcolpan/MuscleMap) | MIT |
| GymVisual GIFs in exercise-library / exercises-dataset mirrors | Proprietary. Omitted from this public repo. Private local use only. |
| [RepDB/exercise-dataset](https://github.com/RepDB/exercise-dataset) illustrations | Free-tier media license forbids redistributing the illustrations as a dataset in a public open-source repo. |

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

## GitHub Pages

The site is static files at the repo root (`index.html`, `styles.css`, `app.js`, `data/repos.js`) with no CDN dependencies. Deployment uses [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

If the Pages URL is not live yet, enable it once in **Settings → Pages → Build and deployment → Source: GitHub Actions**.
