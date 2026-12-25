/* Verified Imperium gym-stack research data.
   Facts, URLs, licenses, and numbers come only from RESEARCH.md (clones verified 2026-12-24). */
window.IMPERIUM_DATA = {
  meta: {
    title: "Imperium Gym Stack",
    verifiedOn: "December 24, 2026",
    pagesUrl: "https://alinikkhah2001.github.io/IMPERIUM-Gym/",
    repoUrl: "https://github.com/AliNikkhah2001/IMPERIUM-Gym",
    stats: [
      { value: "22", label: "Repos audited" },
      { value: "9", label: "Workout trackers" },
      { value: "9", label: "Datasets & media" },
      { value: "4", label: "Muscle maps" },
      { value: "~60 MB", label: "Recommended bundle" }
    ]
  },

  findings: [
    {
      id: "dead-r2",
      severity: "alert",
      title: "The HD video repo is dead",
      body: "harshvishu/free-exercise-db-with-videos still has its MIT-licensed JSON (317 exercises with formCues, commonMistakes, and breathing notes), plus 3 preview GIFs, but its hosted API now returns HTTP 410 (\"Shut Down\") and its Cloudflare R2 video URLs return 401.",
      href: "https://github.com/harshvishu/free-exercise-db-with-videos",
      linkLabel: "harshvishu/free-exercise-db-with-videos"
    },
    {
      id: "gymvisual",
      severity: "alert",
      title: "Lyfta-style red-muscle GIFs are proprietary",
      body: "The 180×180 gray-man + red-muscle GIFs in mohamedatef90/exercise-library, Johnson-Jia/exercises-dataset, and hasaneyldrm/exercises-dataset are byte-identical GymVisual copyrighted assets. They are omitted from this public repo and must stay out of any public open-source release (private local use only).",
      href: "https://github.com/mohamedatef90/exercise-library",
      linkLabel: "GymVisual GIF mirrors"
    },
    {
      id: "opengym-split",
      severity: "warn",
      title: "openGym moved and splits its license",
      body: "tibi-iorga/openGym redirects to DuarteSantos8/openGym (~27.5k stars). Its code is AGPL-3.0, while its 216 MB exercise media catalogue (180px webp stills + mp4 clips) is GymVisual-licensed and explicitly excluded from AGPL. Its GitHub Pages build (VITE_DEMO=1) runs in browser-only demo/guest mode using localStorage (gym_state_v1) and IndexedDB.",
      href: "https://github.com/DuarteSantos8/openGym",
      linkLabel: "DuarteSantos8/openGym"
    },
    {
      id: "repdb",
      severity: "warn",
      title: "RepDB free tier forbids dataset redistribution",
      body: "RepDB/exercise-dataset has clean 512×512 WebP start/peak illustrations, but its free-tier media license prohibits redistributing the illustrations as a dataset in a public open-source repo.",
      href: "https://github.com/RepDB/exercise-dataset",
      linkLabel: "RepDB/exercise-dataset"
    }
  ],

  packs: [
    {
      id: "option-a",
      kicker: "Option A",
      title: "GitHub Pages / Imperium React + Vite PWA + iOS",
      badge: "~60 MB · 100% permissive",
      summary: "Best fit for a public Imperium module. Well under GitHub Pages' 1 GB limit.",
      points: [
        "App shell: dedicated React + Vite gym tab, using Agon for MIT offline IndexedDB/PWA patterns, and studying openGym's muscle-fatigue math without copying AGPL code.",
        "Exercise animations: flow-exercise-dataset (1,257 looping 3-frame SVGs, MIT + CC0), optionally workout-guide (CC BY-SA 4.0) for extra pose art.",
        "Red muscle-pressure heatmap: js-rich-body-highlighter on web/PWA (primary target at intensity 90–100 bright red, secondary stabilizers at 35–50 softer red) + MuscleMap for Imperium's iOS app.",
        "Form cues: yuhonas/free-exercise-db JSON (Unlicense) plus harshvishu/free-exercise-db-with-videos JSON (MIT) for formCues, commonMistakes, and breathing notes.",
        "Private local swap (optional): keep exercise-library GIFs only in a gitignored local folder; always ship flow-exercise-dataset in public repos."
      ],
      links: [
        { label: "Agon", href: "https://github.com/AbnerBarretto/Agon" },
        { label: "flow-exercise-dataset", href: "https://github.com/ozansozuozgit/flow-exercise-dataset" },
        { label: "js-rich-body-highlighter", href: "https://github.com/crmapache/js-rich-body-highlighter" },
        { label: "MuscleMap", href: "https://github.com/melihcolpan/MuscleMap" }
      ]
    },
    {
      id: "option-b",
      kicker: "Option B",
      title: "Self-hosted Docker stack",
      badge: "Ready-made full stack",
      summary: "Use this path if you want a running product instead of assembling Imperium from parts.",
      points: [
        "Run openGym via Docker: passkeys, cross-device sync, muscle balance/fatigue maps, Apple Watch/Android.",
        "Or fork workout-cool for an MIT-licensed full stack if YouTube embeds are acceptable.",
        "openGym code is AGPL-3.0; its GymVisual media catalogue is excluded from AGPL and must not be copied into a public Imperium repo.",
        "workout-cool needs a server + database (Next.js 16, Prisma, Postgres) and is not GitHub Pages ready."
      ],
      links: [
        { label: "openGym", href: "https://github.com/DuarteSantos8/openGym" },
        { label: "workout-cool", href: "https://github.com/Snouzy/workout-cool" }
      ]
    }
  ],

  filters: [
    { id: "githubPages", label: "GitHub Pages Ready" },
    { id: "permissive", label: "MIT / Permissive" },
    { id: "publicSafe", label: "Public-Repo Safe" },
    { id: "animated", label: "Animated" }
  ],

  categories: [
    {
      id: "trackers",
      title: "Workout tracker starters",
      countLabel: "9 repos",
      columns: [
        { key: "name", label: "Repo" },
        { key: "stack", label: "Stack" },
        { key: "pages", label: "GitHub Pages / Static?" },
        { key: "selfHost", label: "Self-Host" },
        { key: "license", label: "License" },
        { key: "media", label: "Muscle Map & Media" },
        { key: "fit", label: "Fit for Imperium" }
      ],
      rows: [
        {
          id: "opengym",
          name: "DuarteSantos8/openGym",
          href: "https://github.com/DuarteSantos8/openGym",
          stack: "React 19, Vite, Zustand, Node API",
          pages: "Demo mode only (VITE_DEMO=1, localStorage + IndexedDB)",
          selfHost: "Yes (Docker, passkeys, sync)",
          license: "AGPL-3.0 code; media proprietary (GymVisual)",
          media: "6,554 exercises, 180px webp/mp4 clips, muscle balance & fatigue maps",
          fit: "Closest to Lyfta; great to self-host or study UX, but copying code makes Imperium AGPL if shared",
          tags: ["animated"],
          search: "opengym tibi-iorga react vite zustand agpl gymvisual lyfta"
        },
        {
          id: "agon",
          name: "AbnerBarretto/Agon",
          href: "https://github.com/AbnerBarretto/Agon",
          stack: "React 19 + TS, Vite PWA",
          pages: "Yes (offline static PWA)",
          selfHost: "Optional (Supabase/NestJS)",
          license: "MIT",
          media: "~65 exercises (Portuguese), 1 static body PNG",
          fit: "Best permissive React/TS reference (offline IndexedDB + Hevy CSV import)",
          tags: ["githubPages", "permissive", "publicSafe"],
          search: "agon react typescript pwa mit indexeddb hevy"
        },
        {
          id: "ignite",
          name: "promhetus/Ignite",
          href: "https://github.com/promhetus/Ignite",
          stack: "Single-file vanilla JS + IndexedDB",
          pages: "Yes (zero build step)",
          selfHost: "Not needed",
          license: "MIT",
          media: "330 exercises, tappable 10-region muscle heatmap, no media",
          fit: "Super easy to drop into anything, plain JS rather than React",
          tags: ["githubPages", "permissive", "publicSafe"],
          search: "ignite vanilla javascript indexeddb mit heatmap"
        },
        {
          id: "ballast",
          name: "N-O-P-E/Ballast",
          href: "https://github.com/N-O-P-E/Ballast",
          stack: "React 18, Vite PWA",
          pages: "Yes (localStorage)",
          selfHost: "Docker",
          license: "MIT",
          media: "None",
          fit: "Lightweight, more calisthenics/bodyweight focused",
          tags: ["githubPages", "permissive", "publicSafe"],
          search: "ballast react vite pwa mit calisthenics"
        },
        {
          id: "workout-cool",
          name: "Snouzy/workout-cool",
          href: "https://github.com/Snouzy/workout-cool",
          stack: "Next.js 16, Prisma, Postgres",
          pages: "No (needs server + DB)",
          selfHost: "Yes (Docker)",
          license: "MIT",
          media: "CSV exercises + YouTube embeds, no muscle map",
          fit: "Best MIT full-stack option if YouTube embeds are acceptable",
          tags: ["permissive", "publicSafe"],
          search: "workout-cool next.js prisma postgres mit youtube docker"
        },
        {
          id: "lyftr",
          name: "Cawlumm/lyftr",
          href: "https://github.com/Cawlumm/lyftr",
          stack: "Expo Web + Go backend",
          pages: "Needs Go backend",
          selfHost: "Yes (Docker)",
          license: "AGPL-3.0+",
          media: "Start/end photos + body-map picker",
          fit: "Name is close to Lyfta, but server-coupled",
          tags: [],
          search: "lyftr expo go agpl lyfta"
        },
        {
          id: "wger",
          name: "wger-project/wger",
          href: "https://github.com/wger-project/wger",
          stack: "Django + htmx",
          pages: "No",
          selfHost: "Yes (Docker)",
          license: "AGPL-3.0+; CC-BY-SA data",
          media: "Wikimedia muscle SVGs, images/videos",
          fit: "Mature, but heavy and server-bound",
          tags: [],
          search: "wger django htmx agpl cc-by-sa docker"
        },
        {
          id: "gymmane",
          name: "InlitX/GymMane",
          href: "https://github.com/InlitX/GymMane",
          stack: "Flutter / Dart",
          pages: "Flutter web build",
          selfHost: "Yes",
          license: "GPL-3.0 (+ credit); CC BY-SA art",
          media: "515 exercises, 473 frame animations, body map, Lyfta/Hevy import",
          fit: "Great offline ideas, wrong stack for React",
          tags: ["animated"],
          search: "gymmane flutter dart gpl animation lyfta hevy"
        },
        {
          id: "garage-wod",
          name: "tribett/garage-wod",
          href: "https://github.com/tribett/garage-wod",
          stack: "Web app",
          pages: "Static/self-hosted",
          selfHost: "Yes",
          license: "Open source",
          media: "WOD / garage gym logging",
          fit: "Niche CrossFit/WOD style rather than Lyfta-style hypertrophy tracking",
          tags: ["githubPages"],
          search: "garage-wod wod crossfit static"
        }
      ]
    },
    {
      id: "datasets",
      title: "Exercise datasets & media libraries",
      countLabel: "9 repos",
      columns: [
        { key: "name", label: "Dataset" },
        { key: "exercises", label: "Exercises" },
        { key: "format", label: "Media Format" },
        { key: "size", label: "Disk Size" },
        { key: "license", label: "License (Code + Media)" },
        { key: "fit", label: "Best Use" }
      ],
      rows: [
        {
          id: "flow",
          name: "ozansozuozgit/flow-exercise-dataset",
          href: "https://github.com/ozansozuozgit/flow-exercise-dataset",
          exercises: "1,324 (1,257 animated)",
          format: "3-frame SVG loops (white line art on dark; AI-generated)",
          size: "63 MB (54 MB assets)",
          license: "MIT data + CC0 art (provenance gaps documented)",
          fit: "Best clean, lightweight animation set for GitHub Pages",
          tags: ["githubPages", "permissive", "publicSafe", "animated"],
          search: "flow exercise dataset svg cc0 mit animation github pages"
        },
        {
          id: "workout-guide",
          name: "bryllim/workout-guide",
          href: "https://github.com/bryllim/workout-guide",
          exercises: "302",
          format: "512×512 SVG/PNG 3-frame pose art (Everkinetic-based)",
          size: "61 MB",
          license: "MIT code + CC BY-SA 4.0 art",
          fit: "Clean pose loops if share-alike attribution is fine",
          tags: ["githubPages", "permissive", "publicSafe", "animated"],
          search: "workout-guide bryllim everkinetic cc by-sa pose"
        },
        {
          id: "repdb",
          name: "RepDB/exercise-dataset",
          href: "https://github.com/RepDB/exercise-dataset",
          exercises: "708",
          format: "512×512 WebP start/peak illustrations",
          size: "45 MB",
          license: "MIT code; free-tier media forbids redistributing as dataset",
          fit: "Good visuals, but license clashes with a public open-source repo",
          tags: ["permissive"],
          search: "repdb webp illustrations redistribution"
        },
        {
          id: "free-exercise-db",
          name: "yuhonas/free-exercise-db",
          href: "https://github.com/yuhonas/free-exercise-db",
          exercises: "897",
          format: "2 real photos per move (start/end)",
          size: "107 MB",
          license: "Unlicense JSON; image rights unclear",
          fit: "Clean public-domain exercise metadata & muscle lists",
          tags: ["githubPages", "permissive"],
          search: "yuhonas free-exercise-db unlicense photos metadata"
        },
        {
          id: "free-exercise-db-videos",
          name: "harshvishu/free-exercise-db-with-videos",
          href: "https://github.com/harshvishu/free-exercise-db-with-videos",
          exercises: "317",
          format: "Videos dead (401/410); 3 preview GIFs left",
          size: "4.7 MB",
          license: "MIT",
          fit: "Borrow its JSON for formCues, commonMistakes, and breathing",
          tags: ["githubPages", "permissive", "publicSafe"],
          search: "harshvishu videos r2 410 401 formcues mit json"
        },
        {
          id: "open-exercise-db",
          name: "Cawlumm/open-exercise-db",
          href: "https://github.com/Cawlumm/open-exercise-db",
          exercises: "800+",
          format: "Structured JSON + photo references",
          size: "Lightweight",
          license: "Open source",
          fit: "Companion dataset for Lyftr",
          tags: ["githubPages"],
          search: "open-exercise-db lyftr json photos"
        },
        {
          id: "exercise-library",
          name: "mohamedatef90/exercise-library",
          href: "https://github.com/mohamedatef90/exercise-library",
          exercises: "1,112",
          format: "180×180 gray-man + red-muscle GIFs",
          size: "~106 MB",
          license: "README claims MIT (no LICENSE file); GymVisual copyrighted GIFs",
          fit: "Private local use only—keep out of any public repo",
          tags: ["animated"],
          search: "exercise-library gymvisual gif red muscle proprietary"
        },
        {
          id: "hasaneyldrm",
          name: "hasaneyldrm/exercises-dataset",
          href: "https://github.com/hasaneyldrm/exercises-dataset",
          exercises: "1,324",
          format: "180×180 gray-man + red-muscle GIFs",
          size: "~169 MB",
          license: "GymVisual copyrighted GIFs",
          fit: "Private local use only—byte-identical to exercise-library",
          tags: ["animated"],
          search: "hasaneyldrm gymvisual gif proprietary"
        },
        {
          id: "johnson-jia",
          name: "Johnson-Jia/exercises-dataset",
          href: "https://github.com/Johnson-Jia/exercises-dataset",
          exercises: "1,324",
          format: "180×180 gray-man + red-muscle GIFs",
          size: "~169 MB",
          license: "GymVisual copyrighted GIFs",
          fit: "Private local use only—byte-identical to exercise-library",
          tags: ["animated"],
          search: "johnson-jia gymvisual gif proprietary"
        }
      ]
    },
    {
      id: "musclemaps",
      title: "Dynamic red muscle-map highlighters",
      countLabel: "4 repos",
      columns: [
        { key: "name", label: "Library" },
        { key: "platform", label: "Platform" },
        { key: "look", label: "Look & Red Heatmap" },
        { key: "license", label: "License" }
      ],
      rows: [
        {
          id: "js-rich-body-highlighter",
          name: "crmapache/js-rich-body-highlighter",
          href: "https://github.com/crmapache/js-rich-body-highlighter",
          platform: "React, Vue, Svelte, vanilla JS",
          look: "Closest to Lyfta—shaded 3D-style front/back male/female anatomy, 14 groups, 0–100 intensity, #ff0000 red default",
          license: "MIT",
          tags: ["githubPages", "permissive", "publicSafe"],
          search: "js-rich-body-highlighter lyfta red heatmap mit react"
        },
        {
          id: "body-muscles",
          name: "vulovix/body-muscles",
          href: "https://github.com/vulovix/body-muscles",
          platform: "Framework-agnostic TS/SVG (file:// works)",
          look: "Flat SVG, 89 granular regions, 0–10 slate→yellow→orange→red heatmap",
          license: "Apache-2.0",
          tags: ["githubPages", "permissive", "publicSafe"],
          search: "body-muscles svg apache heatmap"
        },
        {
          id: "musclemap",
          name: "melihcolpan/MuscleMap",
          href: "https://github.com/melihcolpan/MuscleMap",
          platform: "Native SwiftUI / UIKit (iOS 17+, macOS 14+)",
          look: "36 groups, gray→yellow→orange→red workout heatmap (openGym's outlines come from this)",
          license: "MIT",
          tags: ["permissive", "publicSafe"],
          search: "musclemap swiftui uikit ios heatmap mit"
        },
        {
          id: "rn-body-highlighter",
          name: "HichamELBSI/react-native-body-highlighter",
          href: "https://github.com/HichamELBSI/react-native-body-highlighter",
          platform: "React Native / Expo",
          look: "Flat SVG per-part highlight",
          license: "MIT",
          tags: ["permissive", "publicSafe"],
          search: "react-native-body-highlighter expo svg mit"
        }
      ]
    }
  ],

  gallery: [
    {
      id: "agon-today",
      category: "trackers",
      src: "assets/screenshots/agon-today-workout.png",
      title: "Agon — Today",
      caption: "Agon home: 12-day streak, weekly volume, and Chest & Triceps as the next session.",
      license: "MIT",
      source: "AbnerBarretto/Agon",
      href: "https://github.com/AbnerBarretto/Agon"
    },
    {
      id: "agon-map",
      category: "trackers",
      src: "assets/screenshots/agon-muscle-map.png",
      title: "Agon — Body muscle map",
      caption: "Agon Body tab with front/back activation, 7-day window, and a static body PNG.",
      license: "MIT",
      source: "AbnerBarretto/Agon",
      href: "https://github.com/AbnerBarretto/Agon"
    },
    {
      id: "agon-progress",
      category: "trackers",
      src: "assets/screenshots/agon-progress.png",
      title: "Agon — Progress",
      caption: "Agon progress: streak, weekly/monthly volume, bar chart, and workout history.",
      license: "MIT",
      source: "AbnerBarretto/Agon",
      href: "https://github.com/AbnerBarretto/Agon"
    },
    {
      id: "opengym-home",
      category: "trackers",
      src: "assets/screenshots/opengym-home.png",
      title: "openGym — Home",
      caption: "openGym home: weekly calendar, Pull Day, recovery note, and monthly challenges.",
      license: "UI screenshot; code AGPL-3.0",
      source: "DuarteSantos8/openGym",
      href: "https://github.com/DuarteSantos8/openGym"
    },
    {
      id: "opengym-workout",
      category: "trackers",
      src: "assets/screenshots/opengym-workout.png",
      title: "openGym — Workout logger",
      caption: "openGym Pull Day logger: sets, RIR, records, rest timer, and muscle silhouette.",
      license: "UI screenshot; code AGPL-3.0",
      source: "DuarteSantos8/openGym",
      href: "https://github.com/DuarteSantos8/openGym"
    },
    {
      id: "opengym-stats",
      category: "trackers",
      src: "assets/screenshots/opengym-stats.png",
      title: "openGym — Stats",
      caption: "openGym stats: lifetime volume, week streak, level, and challenge progress.",
      license: "UI screenshot; code AGPL-3.0",
      source: "DuarteSantos8/openGym",
      href: "https://github.com/DuarteSantos8/openGym"
    },
    {
      id: "opengym-plan",
      category: "trackers",
      src: "assets/screenshots/opengym-plan.png",
      title: "openGym — Plan",
      caption: "openGym weekly plan with Push / Pull / Leg days and muscle-map thumbnails.",
      license: "UI screenshot; code AGPL-3.0",
      source: "DuarteSantos8/openGym",
      href: "https://github.com/DuarteSantos8/openGym"
    },
    {
      id: "flow-catalog",
      category: "animations",
      src: "assets/screenshots/flow-exercises.png",
      title: "FLOW — 1,257 exercise animations",
      caption: "flow-exercise-dataset catalog preview: seated biceps curl, standing calves, triceps dip, rear delt raise.",
      license: "MIT data + CC0 art",
      source: "ozansozuozgit/flow-exercise-dataset",
      href: "https://github.com/ozansozuozgit/flow-exercise-dataset"
    },
    {
      id: "flow-catalog-gif",
      category: "animations",
      src: "assets/screenshots/flow-exercises.gif",
      title: "FLOW — Catalog animation",
      caption: "Animated FLOW catalog of 3-frame SVG loops. AI-generated preview; illustrative motion, not verified coaching.",
      license: "MIT data + CC0 art",
      source: "ozansozuozgit/flow-exercise-dataset",
      href: "https://github.com/ozansozuozgit/flow-exercise-dataset"
    },
    {
      id: "flow-0390",
      category: "animations",
      src: "assets/screenshots/flow-0390.gif",
      title: "FLOW — Seated biceps curl 0390",
      caption: "Looping 3-frame SVG of seated biceps curl on a stability ball.",
      license: "MIT data + CC0 art",
      source: "ozansozuozgit/flow-exercise-dataset",
      href: "https://github.com/ozansozuozgit/flow-exercise-dataset"
    },
    {
      id: "flow-0813",
      category: "animations",
      src: "assets/screenshots/flow-0813.gif",
      title: "FLOW — Triceps dip 0813",
      caption: "Looping 3-frame SVG of a triceps dip between benches.",
      license: "MIT data + CC0 art",
      source: "ozansozuozgit/flow-exercise-dataset",
      href: "https://github.com/ozansozuozgit/flow-exercise-dataset"
    },
    {
      id: "wg-sample",
      category: "animations",
      src: "assets/screenshots/wg-sample.png",
      title: "workout-guide — 3-frame pose art",
      caption: "Everkinetic-based 512×512 pose frames. Credit bryllim/workout-guide and Everkinetic.",
      license: "CC BY-SA 4.0 art (MIT code)",
      source: "bryllim/workout-guide",
      href: "https://github.com/bryllim/workout-guide"
    },
    {
      id: "js-rich",
      category: "maps",
      src: "assets/screenshots/js-rich-body-highlighter-hero.png",
      title: "js-rich-body-highlighter",
      caption: "Shaded 3D-style front/back anatomy with red-highlighted working muscles. Closest web match to Lyfta.",
      license: "MIT",
      source: "crmapache/js-rich-body-highlighter",
      href: "https://github.com/crmapache/js-rich-body-highlighter"
    },
    {
      id: "mm-front",
      category: "maps",
      src: "assets/screenshots/musclemap-male-front.png",
      title: "MuscleMap — Male front",
      caption: "MuscleMap male front with graded yellow → orange → red intensity.",
      license: "MIT",
      source: "melihcolpan/MuscleMap",
      href: "https://github.com/melihcolpan/MuscleMap"
    },
    {
      id: "mm-back",
      category: "maps",
      src: "assets/screenshots/musclemap-male-back.png",
      title: "MuscleMap — Male back",
      caption: "MuscleMap male back: lats, traps, glutes, and hamstrings in the workout heatmap palette.",
      license: "MIT",
      source: "melihcolpan/MuscleMap",
      href: "https://github.com/melihcolpan/MuscleMap"
    },
    {
      id: "mm-workout",
      category: "maps",
      src: "assets/screenshots/musclemap-heatmap-workout.png",
      title: "MuscleMap — Workout heatmap",
      caption: "Workout heatmap: chest and quads in red, shoulders orange, arms and abs yellow.",
      license: "MIT",
      source: "melihcolpan/MuscleMap",
      href: "https://github.com/melihcolpan/MuscleMap"
    },
    {
      id: "mm-thermal",
      category: "maps",
      src: "assets/screenshots/musclemap-heatmap-thermal.png",
      title: "MuscleMap — Thermal heatmap",
      caption: "Thermal scale from green (low) through yellow/orange to red (high) on the back view.",
      license: "MIT",
      source: "melihcolpan/MuscleMap",
      href: "https://github.com/melihcolpan/MuscleMap"
    }
  ],

  galleryTabs: [
    { id: "all", label: "All 17" },
    { id: "trackers", label: "Trackers" },
    { id: "animations", label: "Exercise Animations" },
    { id: "maps", label: "Red Muscle Maps" }
  ],

  sources: [
    { name: "DuarteSantos8/openGym", href: "https://github.com/DuarteSantos8/openGym", group: "Trackers" },
    { name: "AbnerBarretto/Agon", href: "https://github.com/AbnerBarretto/Agon", group: "Trackers" },
    { name: "promhetus/Ignite", href: "https://github.com/promhetus/Ignite", group: "Trackers" },
    { name: "N-O-P-E/Ballast", href: "https://github.com/N-O-P-E/Ballast", group: "Trackers" },
    { name: "Snouzy/workout-cool", href: "https://github.com/Snouzy/workout-cool", group: "Trackers" },
    { name: "Cawlumm/lyftr", href: "https://github.com/Cawlumm/lyftr", group: "Trackers" },
    { name: "wger-project/wger", href: "https://github.com/wger-project/wger", group: "Trackers" },
    { name: "InlitX/GymMane", href: "https://github.com/InlitX/GymMane", group: "Trackers" },
    { name: "tribett/garage-wod", href: "https://github.com/tribett/garage-wod", group: "Trackers" },
    { name: "ozansozuozgit/flow-exercise-dataset", href: "https://github.com/ozansozuozgit/flow-exercise-dataset", group: "Datasets" },
    { name: "bryllim/workout-guide", href: "https://github.com/bryllim/workout-guide", group: "Datasets" },
    { name: "RepDB/exercise-dataset", href: "https://github.com/RepDB/exercise-dataset", group: "Datasets" },
    { name: "yuhonas/free-exercise-db", href: "https://github.com/yuhonas/free-exercise-db", group: "Datasets" },
    { name: "harshvishu/free-exercise-db-with-videos", href: "https://github.com/harshvishu/free-exercise-db-with-videos", group: "Datasets" },
    { name: "Cawlumm/open-exercise-db", href: "https://github.com/Cawlumm/open-exercise-db", group: "Datasets" },
    { name: "mohamedatef90/exercise-library", href: "https://github.com/mohamedatef90/exercise-library", group: "Datasets" },
    { name: "hasaneyldrm/exercises-dataset", href: "https://github.com/hasaneyldrm/exercises-dataset", group: "Datasets" },
    { name: "Johnson-Jia/exercises-dataset", href: "https://github.com/Johnson-Jia/exercises-dataset", group: "Datasets" },
    { name: "crmapache/js-rich-body-highlighter", href: "https://github.com/crmapache/js-rich-body-highlighter", group: "Muscle maps" },
    { name: "vulovix/body-muscles", href: "https://github.com/vulovix/body-muscles", group: "Muscle maps" },
    { name: "melihcolpan/MuscleMap", href: "https://github.com/melihcolpan/MuscleMap", group: "Muscle maps" },
    { name: "HichamELBSI/react-native-body-highlighter", href: "https://github.com/HichamELBSI/react-native-body-highlighter", group: "Muscle maps" }
  ],

  credits: [
    { name: "AbnerBarretto/Agon", href: "https://github.com/AbnerBarretto/Agon", note: "MIT screenshots" },
    { name: "DuarteSantos8/openGym", href: "https://github.com/DuarteSantos8/openGym", note: "UI screenshots; code AGPL-3.0; media GymVisual and excluded from AGPL" },
    { name: "ozansozuozgit/flow-exercise-dataset", href: "https://github.com/ozansozuozgit/flow-exercise-dataset", note: "MIT data + CC0 art (provenance gaps documented)" },
    { name: "bryllim/workout-guide", href: "https://github.com/bryllim/workout-guide", note: "MIT code + CC BY-SA 4.0 art. Credit bryllim/workout-guide and Everkinetic. Share-alike applies to the artwork." },
    { name: "crmapache/js-rich-body-highlighter", href: "https://github.com/crmapache/js-rich-body-highlighter", note: "MIT" },
    { name: "melihcolpan/MuscleMap", href: "https://github.com/melihcolpan/MuscleMap", note: "MIT" },
    { name: "vulovix/body-muscles", href: "https://github.com/vulovix/body-muscles", note: "Apache-2.0" },
    { name: "HichamELBSI/react-native-body-highlighter", href: "https://github.com/HichamELBSI/react-native-body-highlighter", note: "MIT" },
    { name: "yuhonas/free-exercise-db", href: "https://github.com/yuhonas/free-exercise-db", note: "Unlicense JSON; image rights unclear" },
    { name: "harshvishu/free-exercise-db-with-videos", href: "https://github.com/harshvishu/free-exercise-db-with-videos", note: "MIT JSON; hosted videos dead" },
    { name: "GymVisual GIF mirrors", href: "https://github.com/mohamedatef90/exercise-library", note: "Proprietary GymVisual assets. Omitted from this public repo." },
    { name: "RepDB/exercise-dataset", href: "https://github.com/RepDB/exercise-dataset", note: "Free-tier media license forbids redistributing illustrations as a dataset in a public repo." }
  ]
};
