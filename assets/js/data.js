/* =====================================================================
   PORTFOLIO CONTENT STORE
   Single source of truth for every project on the site.
   All pages read from RS.works / RS.categories — nothing is hardcoded
   in the HTML, so adding a project = adding one object below.

   Asset paths point at Media/web/** (optimised, web-sized derivatives
   built from Media/Pictures/My Works/**). Originals stay untouched.
   ===================================================================== */

window.RS = window.RS || {};

RS.categories = [
  { id: "all",           label: "All Work" },
  { id: "ai-film",       label: "AI Film",
    desc: [
      "I'm currently working on Project Goliath, a sci-fi survival-action film series made with AI. I'm looking for partners and investors to open the first AI movie studio in Uzbekistan that makes Hollywood-level films.",
      "The story: in a future where humanity explores new worlds, scientists find that the blood of a giant predator on a distant jungle planet may slow human ageing. The huge spaceship Craft is sent to find the creature and bring back a sample, but it's attacked and crashes into the planet's forest. Five survivors (the special-forces soldiers Drekk and Tarko, the operator Kord, the medic Renn and the sniper Serina) must stay alive in a world of giant trees and dinosaur-like creatures. They don't know yet that another scientist reached the planet first, and that his people were behind the attack.",
      "The detailed story is already written: the series concept, the characters and a scene-by-scene plot of Episode 1."
    ] },
  { id: "car-edits",     label: "Car Edits" },
  { id: "cartoons",      label: "Cartoons" },
  { id: "movie-posters", label: "Movie Posters" },
  { id: "banners",       label: "Banners & Thumbnails" },
  { id: "logos",         label: "Logos & Identity" },
  { id: "ads",           label: "Advertising" },
  { id: "product",       label: "Product Design" },
  { id: "animations",    label: "Motion" },
  { id: "presentations", label: "Presentations" },
  { id: "etsy",          label: "Brand Packs" },
];

/* Each work:
   id, title, client, cat, year, tools[], type: 'image'|'video',
   src (full), thumb (grid), poster (video only), blurb,
   light (true -> render on a light tile, for dark transparent PNGs)

   Card widths are NOT set here — main.js packs each grid row to exactly
   12 columns, so the mosaic stays flush at any item count or filter. */
RS.works = [
  /* Cartoons from the Multik folder. */
  {
    "id": "yeti-flamingo-drive",
    "ar": 1.7778,
    "title": "Yeti Sports — Flamingo Drive",
    "client": "Personal",
    "cat": "cartoons",
    "year": "2026",
    "addedAt": "2026-12-18",
    "tools": ["Remotion"],
    "ai": ["Higgsfield · video", "ChatGPT · character sheets"],
    "sheets": [
      { "src": "Media/web/sheets/yeti-flamingo-drive/yeti.jpg", "thumb": "Media/web/sheets/yeti-flamingo-drive/yeti-thumb.jpg", "label": "Yeti" },
      { "src": "Media/web/sheets/yeti-flamingo-drive/penguin.jpg", "thumb": "Media/web/sheets/yeti-flamingo-drive/penguin-thumb.jpg", "label": "Penguin" },
      { "src": "Media/web/sheets/yeti-flamingo-drive/flamingo.jpg", "thumb": "Media/web/sheets/yeti-flamingo-drive/flamingo-thumb.jpg", "label": "Flamingo" },
      { "src": "Media/web/sheets/yeti-flamingo-drive/arctic.jpg", "thumb": "Media/web/sheets/yeti-flamingo-drive/arctic-thumb.jpg", "label": "Ice wilderness" },
      { "src": "Media/web/sheets/yeti-flamingo-drive/target-bay.jpg", "thumb": "Media/web/sheets/yeti-flamingo-drive/target-bay-thumb.jpg", "label": "Target bay" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/yeti-flamingo-drive.mp4",
    "poster": "Media/web/animations/optimized/yeti-flamingo-drive-poster.jpg",
    "blurb": "A 3D comedy short in the Ice Age: a smug yeti uses a rigid flamingo as a golf club and drives a very confident penguin across the snow."
  },
  {
    "id": "benny-ep1",
    "ar": 0.5625,
    "title": "Benny the Bunny — Stolen Eggs",
    "client": "Personal",
    "cat": "cartoons",
    "year": "2026",
    "addedAt": "2026-12-21",
    "tools": [],
    "ai": ["Higgsfield · video", "ChatGPT · character sheets"],
    "sheets": [
      { "src": "Media/web/sheets/benny/benny.jpg", "thumb": "Media/web/sheets/benny/benny-thumb.jpg", "label": "Benny" },
      { "src": "Media/web/sheets/benny/pip.jpg", "thumb": "Media/web/sheets/benny/pip-thumb.jpg", "label": "Pip" },
      { "src": "Media/web/sheets/benny/vex.jpg", "thumb": "Media/web/sheets/benny/vex-thumb.jpg", "label": "Vex" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/benny-ep1.mp4",
    "poster": "Media/web/animations/optimized/benny-ep1-poster.jpg",
    "blurb": "Vex steals the birds' eggs with his home-made flying machine. Benny leaps from a branch, Pip helps in the air, and the eggs get safely back to the nest."
  },
  {
    "id": "benny-ep2",
    "ar": 0.5625,
    "title": "Benny the Bunny — Mecha Spider",
    "client": "Personal",
    "cat": "cartoons",
    "year": "2026",
    "addedAt": "2026-12-19",
    "tools": [],
    "ai": ["Higgsfield · video", "ChatGPT · character sheets"],
    "sheets": [
      { "src": "Media/web/sheets/benny/benny.jpg", "thumb": "Media/web/sheets/benny/benny-thumb.jpg", "label": "Benny" },
      { "src": "Media/web/sheets/benny/freddy.jpg", "thumb": "Media/web/sheets/benny/freddy-thumb.jpg", "label": "Freddy" },
      { "src": "Media/web/sheets/benny/sally.jpg", "thumb": "Media/web/sheets/benny/sally-thumb.jpg", "label": "Sally" },
      { "src": "Media/web/sheets/benny/vex.jpg", "thumb": "Media/web/sheets/benny/vex-thumb.jpg", "label": "Vex" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/benny-ep2.mp4",
    "poster": "Media/web/animations/optimized/benny-ep2-poster.jpg",
    "blurb": "Vex builds a giant steampunk spider to steal the forest's fruit. Benny, Freddy and Sally team up to switch it off, and the fruit lands on Vex."
  },
  {
    "id": "benny-ep3",
    "ar": 0.5625,
    "title": "Benny the Bunny — Frost Machine",
    "client": "Personal",
    "cat": "cartoons",
    "year": "2026",
    "addedAt": "2026-12-19",
    "tools": [],
    "ai": ["Higgsfield · video", "ChatGPT · character sheets"],
    "sheets": [
      { "src": "Media/web/sheets/benny/benny.jpg", "thumb": "Media/web/sheets/benny/benny-thumb.jpg", "label": "Benny" },
      { "src": "Media/web/sheets/benny/sally.jpg", "thumb": "Media/web/sheets/benny/sally-thumb.jpg", "label": "Sally" },
      { "src": "Media/web/sheets/benny/bella.jpg", "thumb": "Media/web/sheets/benny/bella-thumb.jpg", "label": "Bella" },
      { "src": "Media/web/sheets/benny/vex.jpg", "thumb": "Media/web/sheets/benny/vex-thumb.jpg", "label": "Vex" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/benny-ep3.mp4",
    "poster": "Media/web/animations/optimized/benny-ep3-poster.jpg",
    "blurb": "Vex's freeze ray traps Sally in ice. Benny distracts him while little Bella slips inside the machine and pulls out its energy crystal."
  },
  {
    "id": "benny-ep4",
    "ar": 0.5625,
    "title": "Benny the Bunny — Rescuing Pinky",
    "client": "Personal",
    "cat": "cartoons",
    "year": "2026",
    "addedAt": "2026-12-21",
    "tools": [],
    "ai": ["Higgsfield · video", "ChatGPT · character sheets"],
    "sheets": [
      { "src": "Media/web/sheets/benny/benny.jpg", "thumb": "Media/web/sheets/benny/benny-thumb.jpg", "label": "Benny" },
      { "src": "Media/web/sheets/benny/freddy.jpg", "thumb": "Media/web/sheets/benny/freddy-thumb.jpg", "label": "Freddy" },
      { "src": "Media/web/sheets/benny/pinky.jpg", "thumb": "Media/web/sheets/benny/pinky-thumb.jpg", "label": "Pinky" },
      { "src": "Media/web/sheets/benny/vex.jpg", "thumb": "Media/web/sheets/benny/vex-thumb.jpg", "label": "Vex" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/benny-ep4.mp4",
    "poster": "Media/web/animations/optimized/benny-ep4-poster.jpg",
    "blurb": "Vex opens a purple portal and carries Pinky off to his dark castle. Benny and Freddy follow, free her, and Vex ends up caught in his own net."
  },
  {
    "id": "fish-hunt",
    "ar": 0.5625,
    "title": "Fish Hunt",
    "client": "Personal",
    "cat": "cartoons",
    "year": "2026",
    "addedAt": "2026-12-21",
    "tools": [],
    "ai": ["Higgsfield · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/fish-hunt.mp4",
    "poster": "Media/web/animations/optimized/fish-hunt-poster.jpg",
    "blurb": "A classic hand-drawn-style cartoon: a fisherman goes after a fish, ending up face to face with a grinning shark."
  },
  {
    "id": "maximum-security",
    "ar": 0.5625,
    "title": "Maximum Security",
    "client": "Personal",
    "cat": "cartoons",
    "year": "2026",
    "addedAt": "2026-12-21",
    "tools": [],
    "ai": ["Higgsfield · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/maximum-security.mp4",
    "poster": "Media/web/animations/optimized/maximum-security-poster.jpg",
    "blurb": "A classic hand-drawn-style heist cartoon: a fox sneaks into a gold vault past the guards, and a little old lady steals the show."
  },
  {
    "id": "fox-and-squirrel",
    "ar": 0.5625,
    "title": "Fox & Squirrel",
    "client": "Personal",
    "cat": "cartoons",
    "year": "2026",
    "addedAt": "2026-12-11",
    "tools": [],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/fox-and-squirrel.mp4",
    "poster": "Media/web/animations/optimized/fox-and-squirrel-poster.jpg",
    "blurb": "A storybook-style forest short about a fox, a squirrel and one acorn."
  },
  /* AI film in production. */
  {
    "id": "project-goliath",
    "ar": 1.7778,
    "title": "Project Goliath — Film Excerpt",
    "client": "In production",
    "cat": "ai-film",
    "year": "2026",
    "addedAt": "2026-12-21",
    "tools": [],
    "ai": ["Higgsfield · video", "ChatGPT · character sheets"],
    "sheets": [
      { "src": "Media/web/sheets/project-goliath/drekk.jpg", "thumb": "Media/web/sheets/project-goliath/drekk-thumb.jpg", "label": "Drekk" },
      { "src": "Media/web/sheets/project-goliath/kord.jpg", "thumb": "Media/web/sheets/project-goliath/kord-thumb.jpg", "label": "Kord" },
      { "src": "Media/web/sheets/project-goliath/renn.jpg", "thumb": "Media/web/sheets/project-goliath/renn-thumb.jpg", "label": "Renn" },
      { "src": "Media/web/sheets/project-goliath/serina.jpg", "thumb": "Media/web/sheets/project-goliath/serina-thumb.jpg", "label": "Serina" },
      { "src": "Media/web/sheets/project-goliath/craft.jpg", "thumb": "Media/web/sheets/project-goliath/craft-thumb.jpg", "label": "The Craft" },
      { "src": "Media/web/sheets/project-goliath/pod.jpg", "thumb": "Media/web/sheets/project-goliath/pod-thumb.jpg", "label": "Escape pod" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/project-goliath.mp4",
    "poster": "Media/web/animations/optimized/project-goliath-poster.jpg",
    "blurb": "An excerpt from Project Goliath, a sci-fi survival-action series about the five survivors of a spaceship crash on a jungle planet full of giant creatures. In production; partners and investors welcome."
  },
  /* December 2026 motion additions. */
  {
    "id": "mistral-w16",
    "ar": 0.5625,
    "title": "Bugatti W16 Mistral — Studio Reveal",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-12-20",
    "tools": [],
    "ai": ["Higgsfield · video"],
    "sheets": [
      { "src": "Media/web/sheets/mistral-w16/front.jpg", "thumb": "Media/web/sheets/mistral-w16/front-thumb.jpg", "label": "Front" },
      { "src": "Media/web/sheets/mistral-w16/side.jpg", "thumb": "Media/web/sheets/mistral-w16/side-thumb.jpg", "label": "Side" },
      { "src": "Media/web/sheets/mistral-w16/back.jpg", "thumb": "Media/web/sheets/mistral-w16/back-thumb.jpg", "label": "Back" },
      { "src": "Media/web/sheets/mistral-w16/top.jpg", "thumb": "Media/web/sheets/mistral-w16/top-thumb.jpg", "label": "Top" },
      { "src": "Media/web/sheets/mistral-w16/monogram.jpg", "thumb": "Media/web/sheets/mistral-w16/monogram-thumb.jpg", "label": "EB monogram" },
      { "src": "Media/web/sheets/mistral-w16/logo.jpg", "thumb": "Media/web/sheets/mistral-w16/logo-thumb.jpg", "label": "Bugatti logo" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/mistral-w16.mp4",
    "poster": "Media/web/animations/optimized/mistral-w16-poster.jpg",
    "blurb": "A dark studio reveal — robotic camera rigs sweep around the W16 Mistral, closing on the light signature."
  },
  {
    "id": "uzum-market-orzu",
    "ar": 0.5625,
    "title": "Uzum Market — \"Orzu\" Concept Ad",
    "client": "Concept ad (unofficial)",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-12-20",
    "tools": ["Remotion"],
    "ai": ["Claude · Remotion animation", "ChatGPT · images", "Depth Anything V2 · depth maps"],
    "sheets": [
      { "src": "Media/web/sheets/uzum-market-orzu/boy.jpg", "thumb": "Media/web/sheets/uzum-market-orzu/boy-thumb.jpg", "label": "The boy" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/uzum-market-orzu.mp4",
    "poster": "Media/web/animations/optimized/uzum-market-orzu-poster.jpg",
    "blurb": "A 20-second animated short: a boy's dream of a telescope, one tap in the app, and a night under the stars."
  },
  {
    "id": "uzum-market-sharbat",
    "ar": 0.5625,
    "title": "Uzum Market — \"Sharbat\" Concept Ad",
    "client": "Concept ad (unofficial)",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-12-20",
    "tools": ["Remotion"],
    "ai": ["Claude · Remotion animation", "ChatGPT · images"],
    "type": "video",
    "src": "Media/web/animations/optimized/uzum-market-sharbat.mp4",
    "poster": "Media/web/animations/optimized/uzum-market-sharbat-poster.jpg",
    "blurb": "Every grape holds a world — paper-cut scenes, sticker products and a juice splash into the app, all in one bunch."
  },
  {
    "id": "red-bull-concept",
    "ar": 0.5625,
    "title": "Red Bull — From 4% to Full Charge",
    "client": "Concept ad (unofficial)",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-12-20",
    "tools": ["Remotion"],
    "ai": ["Claude · Remotion animation", "ChatGPT · images"],
    "type": "video",
    "src": "Media/web/animations/optimized/red-bull.mp4",
    "poster": "Media/web/animations/optimized/red-bull-poster.jpg",
    "blurb": "A 25-second product ad cut like a tech launch: from running low to fully charged with one can."
  },
  {
    "id": "sinter-launch",
    "ar": 1.7778,
    "title": "Sinter — Launch Film",
    "client": "Personal",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-12-20",
    "tools": ["Remotion"],
    "ai": ["Claude · Remotion animation"],
    "type": "video",
    "src": "Media/web/animations/optimized/sinter-launch.mp4",
    "poster": "Media/web/animations/optimized/sinter-launch-poster.jpg",
    "blurb": "15-second SaaS launch film — a spark grows into a full brand board, ending on \"From spark to shipped.\""
  },
  {
    "id": "social-media-danger",
    "ar": 1.7778,
    "title": "Social Media Danger",
    "client": "Portfolio work",
    "cat": "ai-film",
    "year": "2026",
    "addedAt": "2026-12-19",
    "tools": [],
    "ai": ["Higgsfield · video"],
    "sheets": [
      { "src": "Media/web/sheets/social-media-danger/sulaymon.jpg", "thumb": "Media/web/sheets/social-media-danger/sulaymon-thumb.jpg", "label": "Sulaymon" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/social-media-danger.mp4",
    "poster": "Media/web/animations/optimized/social-media-danger-poster.jpg",
    "blurb": "AI short about the pull of the phone screen — park setting, close-ups and on-screen messaging."
  },
  {
    "id": "ghost-sigma-cat",
    "ar": 0.5625,
    "title": "Ghost & the Sigma Cat",
    "client": "Personal",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-12-18",
    "tools": [],
    "ai": ["Higgsfield · video", "ChatGPT · character sheets"],
    "sheets": [
      { "src": "Media/web/sheets/ghost-sigma-cat/dossier.jpg", "thumb": "Media/web/sheets/ghost-sigma-cat/dossier-thumb.jpg", "label": "Ghost & Sigma Cat" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/ghost.mp4",
    "poster": "Media/web/animations/optimized/ghost-poster.jpg",
    "blurb": "A masked operator walks out of the smoke — with a cat at his side."
  },
  {
    "id": "chevrolet-malibu",
    "ar": 1.7778,
    "title": "Chevrolet Malibu — Block World",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-12-17",
    "tools": [],
    "ai": ["Higgsfield · video"],
    "sheets": [
      { "src": "Media/web/sheets/chevrolet-malibu/pearl-white.jpg", "thumb": "Media/web/sheets/chevrolet-malibu/pearl-white-thumb.jpg", "label": "Pearl white" },
      { "src": "Media/web/sheets/chevrolet-malibu/details.jpg", "thumb": "Media/web/sheets/chevrolet-malibu/details-thumb.jpg", "label": "Details" }
    ],
    "type": "video",
    "src": "Media/web/animations/optimized/chevrolet-malibu.mp4",
    "poster": "Media/web/animations/optimized/chevrolet-malibu-poster.jpg",
    "blurb": "A real Malibu parked in a blocky birch-and-lavender world — detail shots of lights, wheels and badge."
  },
  {
    "id": "chevrolet-gentra",
    "ar": 0.5625,
    "title": "Chevrolet Gentra — Garage Edit",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-12-17",
    "tools": [],
    "ai": ["Higgsfield · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/chevrolet-gentra.mp4",
    "poster": "Media/web/animations/optimized/chevrolet-gentra-poster.jpg",
    "blurb": "Wide-lens garage edit under ring lights — low passes, wheel close-ups and a smoky exit."
  },
  {
    "id": "bmw-m3-e46-nfs",
    "ar": 0.5625,
    "title": "BMW M3 E46 — Most Wanted Tribute",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-12-15",
    "tools": [],
    "ai": ["Higgsfield · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/bmw-m3-e46-nfs.mp4",
    "poster": "Media/web/animations/optimized/bmw-m3-e46-nfs-poster.jpg",
    "blurb": "The blue-and-silver street-racing M3 in a night car-park edit."
  },
  /* Car edits added with the Car Edits category. */
  {
    "id": "bmw-m8-liquid-phonk",
    "ar": 1.7778,
    "title": "BMW M8 Competition — Liquid Phonk",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-10-20",
    "tools": [],
    "type": "video",
    "src": "Media/web/animations/optimized/bmw-m8-liquid-phonk.mp4",
    "poster": "Media/web/animations/optimized/bmw-m8-liquid-phonk-poster.jpg",
    "blurb": "Phonk edit of the M8 Competition across three paint colours: desert sunset, light-signature close-ups and cuts on the beat."
  },
  {
    "id": "ferrari-458-italia",
    "ar": 0.5625,
    "title": "Ferrari 458 Italia — Aura Edit",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-10-20",
    "tools": [],
    "type": "video",
    "src": "Media/web/animations/optimized/ferrari-458-italia.mp4",
    "poster": "Media/web/animations/optimized/ferrari-458-italia-poster.jpg",
    "blurb": "A black 458 Italia in a night car park, with cold light, headlight flashes and moody aura cuts."
  },
  {
    "id": "chevrolet-malibu-official",
    "ar": 0.5625,
    "title": "Chevrolet Malibu — Official Style",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-10-20",
    "tools": [],
    "type": "video",
    "src": "Media/web/animations/optimized/chevrolet-malibu-official.mp4",
    "poster": "Media/web/animations/optimized/chevrolet-malibu-official-poster.jpg",
    "blurb": "A Malibu spot in an official brand style: badge and wheel macros, the tan leather interior, and a white-studio finish."
  },
  {
    "id": "koenigsegg-one1",
    "ar": 0.5625,
    "title": "Koenigsegg One:1 — Aura Edit",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-10-21",
    "tools": [],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/koenigsegg-one1.mp4",
    "poster": "Media/web/animations/optimized/koenigsegg-one1-poster.jpg",
    "blurb": "A silver One:1 on old-town cobblestones, with low-key black-and-white grading, interior shots and the Koenigsegg mark at the end."
  },
  /* November 25 2026 featured additions. */
  {
    "id": "revuelto-sv-phonk-edit",
    "ar": 1.7778,
    "title": "Lamborghini Revuelto SV — Phonk Edit",
    "client": "Portfolio work",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-11-25",
    "tools": ["After Effects"],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/revuelto-sv-phonk-edit.mp4",
    "poster": "Media/web/animations/optimized/revuelto-sv-phonk-edit-poster.jpg",
    "posterAt": 1,
    "blurb": "Automotive edit cut to a phonk track — hard cuts on the beat, low angles and a studio-lit hero car."
  },
  {
    "id": "monster-energy-full-throttle",
    "ar": 1.7778,
    "title": "Monster Energy — Full Throttle",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-11-25",
    "tools": ["After Effects"],
    "ai": ["Google Flow · video", "ChatGPT · images"],
    "type": "video",
    "src": "Media/web/animations/optimized/monster-energy-full-throttle.mp4",
    "poster": "Media/web/animations/optimized/monster-energy-full-throttle-poster.jpg",
    "posterAt": 3,
    "blurb": "Promo spot for Monster Energy: a hero can wrapped in green smoke, then drift footage and punchy kinetic type."
  },
  {
    "id": "asus-rog-strix",
    "ar": 0.5625,
    "title": "Asus ROG Strix",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-11-25",
    "tools": [],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/asus-rog-strix.mp4",
    "poster": "Media/web/animations/optimized/asus-rog-strix-poster.jpg",
    "blurb": "Asus ROG Strix motion design."
  },
  {
    "id": "bmw-m4-trademark-district",
    "ar": 0.5625,
    "title": "BMW M4 — Trademark District Style",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-11-25",
    "tools": ["Remotion"],
    "type": "video",
    "src": "Media/web/animations/optimized/bmw-m4-trademark-district.mp4",
    "poster": "Media/web/animations/optimized/bmw-m4-trademark-district-poster.jpg",
    "blurb": "Car edit in the Trademark District look — HUD overlays, glitch cuts and spec stacks over AI-generated M4 shots."
  },
  {
    "id": "revuelto-2",
    "ar": 1.7777777777777777,
    "title": "Revuelto 2",
    "client": "Portfolio work",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-11-25",
    "tools": [],
    "ai": ["Google Flow · video", "ChatGPT · images"],
    "type": "video",
    "src": "Media/web/animations/optimized/revuelto-2.mp4",
    "poster": "Media/web/animations/optimized/revuelto-2-poster.jpg",
    "blurb": "Revuelto 2 motion design."
  },
  /* November 20 2026 additions. */
  {
    "id": "koenigsegg-jesko",
    "ar": 0.5625,
    "title": "Koenigsegg Jesko — Flow Edit",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-11-20",
    "tools": ["Remotion"],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/koenigsegg-jesko.mp4",
    "poster": "Media/web/animations/optimized/koenigsegg-jesko-poster.jpg",
    "blurb": "Hypercar rhythm edit cut to the beat of SOL VIBRA — garage flickers, mountain glides, exhaust flames, and drop-synced cuts."
  },
  {
    "id": "porsche-mission-s",
    "ar": 0.5625,
    "title": "Porsche Mission S — Aura Edit",
    "client": "Personal",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-11-20",
    "tools": ["Remotion"],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/porsche-mission-s.mp4",
    "poster": "Media/web/animations/optimized/porsche-mission-s-poster.jpg",
    "blurb": "Dark aura car film — every shot is a light waking up, slow push-ins and soft one-frame cuts on the beat, ending on the Mission S badge."
  },
  {
    "id": "mistral-motion-promo",
    "ar": 0.5625,
    "title": "Mistral Motion — Skill Promo",
    "client": "Personal",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-11-20",
    "tools": ["Remotion"],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/mistral-motion-promo.mp4",
    "poster": "Media/web/animations/optimized/mistral-motion-promo-poster.jpg",
    "blurb": "God Mode 2 promo for the Mistral Motion skill — kinetic type, 3D Flow hero shots, rhythm cuts, and Uzbek voice-over."
  },
  /* October 21 2026 additions — Mistral Motion style tests. */
  {
    "id": "mm-presentation-card",
    "ar": 0.5625,
    "title": "Mistral Motion — Presentation Card",
    "client": "Personal",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-21",
    "tools": ["Remotion"],
    "type": "video",
    "src": "Media/web/animations/optimized/mm-presentation-card.mp4",
    "poster": "Media/web/animations/optimized/mm-presentation-card-poster.jpg",
    "blurb": "A calm keynote told inside one white card — chapter tabs, karaoke type, live phone demos and soft sound design, with an Uzbek voice-over."
  },
  {
    "id": "mm-keynote-glide",
    "ar": 0.5625,
    "title": "Mistral Motion — Keynote Glide",
    "client": "Personal",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-21",
    "tools": ["Remotion"],
    "type": "video",
    "src": "Media/web/animations/optimized/mm-keynote-glide.mp4",
    "poster": "Media/web/animations/optimized/mm-keynote-glide-poster.jpg",
    "blurb": "Apple-keynote pace on a pastel sky — gliding camera, blur-in words, laptop and UI demos, a 3D MM title and soft dissolves."
  },
  {
    "id": "mm-pixel-director",
    "ar": 0.5625,
    "title": "Mistral Motion — Pixel Director",
    "client": "Personal",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-21",
    "tools": ["Remotion"],
    "type": "video",
    "src": "Media/web/animations/optimized/mm-pixel-director.mp4",
    "poster": "Media/web/animations/optimized/mm-pixel-director-poster.jpg",
    "blurb": "A pixel-art director and his mascot act out the voice-over — word-by-word kinetic type, pixel transitions and a neon grid stage."
  },
  /* October 16 2026 additions — new promos and client ads. */
  {
    "id": "premiere-target",
    "ar": 0.5625,
    "title": "Premiere Target — Client Ad",
    "client": "Premiere Target",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-16",
    "tools": ["After Effects"],
    "type": "video",
    "src": "Media/web/animations/optimized/premiere-target.mp4",
    "poster": "Media/web/animations/optimized/premiere-target-poster.jpg",
    "blurb": "Talking-head ad for Premiere Target — punchy Uzbek captions, app UI inserts and sound design cut to the speaker."
  },
  {
    "id": "mervan-makina-promo",
    "ar": 0.5625,
    "title": "Mervan Makina — Cleaning Machines",
    "client": "Mervan Makina",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-16",
    "tools": ["After Effects"],
    "type": "video",
    "src": "Media/web/animations/optimized/mervan-makina-promo.mp4",
    "poster": "Media/web/animations/optimized/mervan-makina-promo-poster.jpg",
    "blurb": "Reel for an industrial cleaning-machine dealer — from mop to machine, a model lineup and warranty facts in motion type."
  },
  {
    "id": "niagara-residence-promo",
    "ar": 0.5625,
    "title": "Niagara Residence",
    "client": "Niagara Residence",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-16",
    "tools": ["After Effects"],
    "type": "video",
    "src": "Media/web/animations/optimized/niagara-residence-promo.mp4",
    "poster": "Media/web/animations/optimized/niagara-residence-promo-poster.jpg",
    "blurb": "Real-estate reel — a presenter, aerial reveal of the residence, location map and handover date in clean motion type."
  },
  {
    "id": "euro-clean-promo",
    "ar": 0.5625,
    "title": "Euro Clean",
    "client": "Euro Clean",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-16",
    "tools": ["After Effects"],
    "type": "video",
    "src": "Media/web/animations/optimized/euro-clean-promo.mp4",
    "poster": "Media/web/animations/optimized/euro-clean-promo-poster.jpg",
    "blurb": "Instagram reel for a carpet and sofa cleaning service — hypoallergenic cleaning, free pickup and bold Uzbek captions in the client's own style."
  },
  {
    "id": "byd-song-plus-promo",
    "ar": 1.7778,
    "title": "BYD Song Plus — Promo",
    "client": "Portfolio work",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-10-16",
    "tools": ["After Effects"],
    "type": "video",
    "src": "Media/web/animations/optimized/byd-song-plus-promo.mp4",
    "poster": "Media/web/animations/optimized/byd-song-plus-promo-poster.jpg",
    "posterAt": 5,
    "blurb": "Automotive promo for the BYD Song Plus — city and mountain drive shots and a close look at the cabin tech."
  },
  {
    "id": "pepsi-promo",
    "ar": 1.7778,
    "title": "Pepsi — Promo",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-16",
    "tools": ["After Effects"],
    "type": "video",
    "src": "Media/web/animations/optimized/pepsi-promo.mp4",
    "poster": "Media/web/animations/optimized/pepsi-promo-poster.jpg",
    "posterAt": 4,
    "blurb": "Drink promo for Pepsi — the can front and centre, ice, pour and fizz cut to an upbeat track."
  },
  /* October 10 2026 additions — 16:9 promos; these lead the home hero. */
  {
    "id": "click-superapp-promo",
    "ar": 1.7778,
    "title": "Click SuperApp Promo",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-10",
    "tools": ["After Effects"],
    "type": "video",
    "src": "Media/web/animations/optimized/click-superapp-promo.mp4",
    "poster": "Media/web/animations/optimized/click-superapp-promo-poster.jpg",
    "posterAt": 6,
    "blurb": "Product promo for the Click super-app — floating UI cards and bold Uzbek type explain the app in seconds."
  },
  {
    "id": "yandex-uz-promo",
    "ar": 1.7778,
    "title": "Yandex Uz Promo",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-10",
    "tools": ["After Effects"],
    "type": "video",
    "src": "Media/web/animations/optimized/yandex-uz-promo.mp4",
    "poster": "Media/web/animations/optimized/yandex-uz-promo-poster.jpg",
    "posterAt": 6,
    "blurb": "Promo for Yandex in Uzbekistan — search, maps and taxi shown as everyday questions with animated UI cards."
  },
  {
    "id": "my-shartnoma-promo",
    "ar": 1.7778,
    "title": "My Shartnoma Promo",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-10",
    "tools": ["After Effects"],
    "ai": ["Google Flow · video", "ChatGPT · images"],
    "type": "video",
    "src": "Media/web/animations/optimized/my-shartnoma-promo.mp4",
    "poster": "Media/web/animations/optimized/my-shartnoma-promo-poster.jpg",
    "posterAt": 6,
    "blurb": "Explainer promo for the My Shartnoma contracts app — a relatable office story told with clean motion type."
  },
  /* October 2026 additions — lightweight web copies; originals preserved. */
  {
    "id": "binance",
    "ar": 0.5625,
    "title": "Binance",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "ai": ["ChatGPT · images"],
    "type": "video",
    "src": "Media/web/animations/optimized/binance.mp4",
    "poster": "Media/web/animations/optimized/binance-poster.jpg",
    "blurb": "Binance motion design."
  },
  {
    "id": "chanel-no5-v2",
    "ar": 0.5625,
    "title": "Chanel No5 v2",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/chanel-no5-v2.mp4",
    "poster": "Media/web/animations/optimized/chanel-no5-v2-poster.jpg",
    "blurb": "Chanel No5 v2 motion design."
  },
  {
    "id": "chanel-no5",
    "ar": 0.5625,
    "title": "Chanel No5",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/chanel-no5.mp4",
    "poster": "Media/web/animations/optimized/chanel-no5-poster.jpg",
    "blurb": "Chanel No5 motion design."
  },
  {
    "id": "duolingo",
    "ar": 0.5625,
    "title": "Duolingo",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "ai": ["ChatGPT · images"],
    "type": "video",
    "src": "Media/web/animations/optimized/duolingo.mp4",
    "poster": "Media/web/animations/optimized/duolingo-poster.jpg",
    "blurb": "Duolingo motion design."
  },
  {
    "id": "figma",
    "ar": 0.5625,
    "title": "Figma",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "ai": ["Google Flow · video", "ChatGPT · images"],
    "type": "video",
    "src": "Media/web/animations/optimized/figma.mp4",
    "poster": "Media/web/animations/optimized/figma-poster.jpg",
    "blurb": "Figma motion design."
  },
  {
    "id": "kia-k5-advertisement",
    "ar": 0.5625,
    "title": "Kia K5 — Advertisement",
    "client": "Portfolio work",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/kia-k5-advertisement.mp4",
    "poster": "Media/web/animations/optimized/kia-k5-advertisement-poster.jpg",
    "blurb": "Kia K5 — Advertisement motion design."
  },
  {
    "id": "lambo-revuelto-1",
    "ar": 0.5625,
    "title": "Lambo Revuelto-1",
    "client": "Portfolio work",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/lambo-revuelto-1.mp4",
    "poster": "Media/web/animations/optimized/lambo-revuelto-1-poster.jpg",
    "blurb": "Lambo Revuelto-1 motion design."
  },
  {
    "id": "revuelto-1",
    "ar": 1.7777777777777777,
    "title": "Revuelto 1",
    "client": "Portfolio work",
    "cat": "car-edits",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "ai": ["Google Flow · video", "ChatGPT · images"],
    "type": "video",
    "src": "Media/web/animations/optimized/revuelto-1.mp4",
    "poster": "Media/web/animations/optimized/revuelto-1-poster.jpg",
    "blurb": "Revuelto 1 motion design."
  },
  {
    "id": "spotify-v2",
    "ar": 0.5625,
    "title": "Spotify v2",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/spotify-v2.mp4",
    "poster": "Media/web/animations/optimized/spotify-v2-poster.jpg",
    "blurb": "Spotify v2 motion design."
  },
  {
    "id": "spotify-v3",
    "ar": 0.5625,
    "title": "Spotify v3",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "type": "video",
    "src": "Media/web/animations/optimized/spotify-v3.mp4",
    "poster": "Media/web/animations/optimized/spotify-v3-poster.jpg",
    "blurb": "Spotify v3 motion design."
  },
  {
    "id": "spotify",
    "ar": 0.5625,
    "title": "Spotify",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "ai": ["Google Flow · video"],
    "type": "video",
    "src": "Media/web/animations/optimized/spotify.mp4",
    "poster": "Media/web/animations/optimized/spotify-poster.jpg",
    "blurb": "Spotify motion design."
  },
  {
    "id": "kia-k5-comfort-ad",
    "ar": 0.562799043062201,
    "title": "Kia K5 — Comfort",
    "client": "Portfolio work",
    "cat": "ads",
    "year": "2026",
    "addedAt": "2026-10-01",
    "tools": [],
    "type": "image",
    "src": "Media/web/ads/23236.png_20260927210449.jpg",
    "thumb": "Media/web/ads/kia-k5-comfort-thumb.jpg",
    "blurb": "Kia K5 Comfort automotive advertising visual."
  },
  {
    "id": "monster-energy-zeus",
    "ar": 1.3333333333333333,
    "title": "Monster Energy Zeus",
    "client": "Portfolio work",
    "cat": "product",
    "year": "2026",
    "addedAt": "2026-09-25",
    "tools": [],
    "type": "image",
    "src": "Media/web/product/monster-energy-zeus.jpg",
    "thumb": "Media/web/product/monster-energy-zeus-thumb.jpg",
    "blurb": "Monster Energy Zeus product visual."
  },
  /* Newly added work. addedAt controls newest-first order across pages. */
  {
    "id": "alien-romulus",
    "ar": 0.6666666666666666,
    "title": "Alien Romulus",
    "client": "Fan work",
    "cat": "movie-posters",
    "year": "2026",
    "addedAt": "2026-09-25",
    "tools": [],
    "type": "image",
    "src": "Media/web/movie-posters/alien-romulus.jpg",
    "blurb": "Movie fan poster for Alien Romulus.",
    "thumb": "Media/web/movie-posters/alien-romulus-thumb.jpg"
  },
  {
    "id": "dune-3",
    "ar": 0.6666666666666666,
    "title": "Dune 3",
    "client": "Fan work",
    "cat": "movie-posters",
    "year": "2026",
    "addedAt": "2026-09-25",
    "tools": [],
    "type": "image",
    "src": "Media/web/movie-posters/dune-3.jpg",
    "blurb": "Movie fan poster for Dune 3.",
    "thumb": "Media/web/movie-posters/dune-3-thumb.jpg"
  },
  {
    "id": "predator-badlands",
    "ar": 0.6666666666666666,
    "title": "Predator Badlands",
    "client": "Fan work",
    "cat": "movie-posters",
    "year": "2026",
    "addedAt": "2026-09-25",
    "tools": [],
    "type": "image",
    "src": "Media/web/movie-posters/predator-badlands.jpg",
    "blurb": "Movie fan poster for Predator Badlands.",
    "thumb": "Media/web/movie-posters/predator-badlands-thumb.jpg"
  },
  {
    "id": "byd-song-plus",
    "ar": 0.6666666666666666,
    "title": "BYD Song Plus",
    "client": "Portfolio work",
    "cat": "product",
    "year": "2026",
    "addedAt": "2026-09-25",
    "tools": [],
    "type": "image",
    "src": "Media/web/product/byd-song-plus.jpg",
    "blurb": "Automotive visual featuring the BYD Song Plus.",
    "thumb": "Media/web/product/byd-song-plus-thumb.jpg"
  },
  {
    "id": "coca-cola",
    "ar": 0.6666666666666666,
    "title": "Coca Cola",
    "client": "Portfolio work",
    "cat": "product",
    "year": "2026",
    "addedAt": "2026-09-25",
    "tools": [],
    "type": "image",
    "src": "Media/web/product/coca-cola.jpg",
    "blurb": "Coca Cola product visual.",
    "thumb": "Media/web/product/coca-cola-thumb.jpg"
  },
  {
    "id": "coca-cola-v0",
    "ar": 0.6666666666666666,
    "title": "Coca Cola — v0",
    "client": "Portfolio work",
    "cat": "product",
    "year": "2026",
    "addedAt": "2026-09-25",
    "tools": [],
    "type": "image",
    "src": "Media/web/product/coca-cola-v0.jpg",
    "blurb": "Alternate Coca Cola product visual.",
    "thumb": "Media/web/product/coca-cola-v0-thumb.jpg"
  },
  {
    "id": "kia-k5",
    "ar": 0.6666666666666666,
    "title": "Kia K5",
    "client": "Portfolio work",
    "cat": "product",
    "year": "2026",
    "addedAt": "2026-09-25",
    "tools": [],
    "type": "image",
    "src": "Media/web/product/kia-k5.jpg",
    "blurb": "Automotive visual featuring the Kia K5.",
    "thumb": "Media/web/product/kia-k5-thumb.jpg"
  },
  {
    "id": "pepsi-co",
    "ar": 0.6666666666666666,
    "title": "Pepsi Co",
    "client": "Portfolio work",
    "cat": "product",
    "year": "2026",
    "addedAt": "2026-09-25",
    "tools": [],
    "type": "image",
    "src": "Media/web/product/pepsi-co.jpg",
    "blurb": "Pepsi product visual.",
    "thumb": "Media/web/product/pepsi-co-thumb.jpg"
  },
  {
    "id": "women-smartwatch",
    "ar": 0.5625,
    "title": "Women Smartwatch",
    "client": "Portfolio work",
    "cat": "animations",
    "year": "2026",
    "addedAt": "2026-09-25",
    "tools": [],
    "type": "video",
    "src": "Media/web/animations/women-smartwatch.mp4",
    "blurb": "Smartwatch product animation.",
    "poster": "Media/web/animations/women-smartwatch-poster.jpg"
  },

  /* ---------------- BANNERS & THUMBNAILS ---------------- */
  {
    id: "nematov-ai-v1-2", ar: 1.7787, title: "Nematov AI", client: "Nematov AI", cat: "banners", year: "2025",
    tools: ["Photoshop", "Illustrator"], type: "image",
    src: "Media/web/banners/nematov-ai-v1-2.jpg", thumb: "Media/web/banners/nematov-ai-v1-2-thumb.jpg",
    blurb: "Channel identity for an AI education creator — a cold, technical palette cut with a single warm focal light so the face still leads the composition."
  },
  {
    id: "code-master-v0-2-with-c", ar: 1.7787, title: "Code Master", client: "Code Master", cat: "banners", year: "2025",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/banners/code-master-v0-2-with-c.jpg", thumb: "Media/web/banners/code-master-v0-2-with-c-thumb.jpg",
    blurb: "Programming-channel banner built around depth: layered code planes behind the subject, with the language mark held as the anchor."
  },
  {
    id: "speedscope", ar: 1.7787, title: "SpeedScope", client: "SpeedScope", cat: "banners", year: "2025",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/banners/speedscope.jpg", thumb: "Media/web/banners/speedscope-thumb.jpg",
    blurb: "High-velocity automotive branding — motion blur, lens flare and hard type lockup tuned to survive YouTube's aggressive downscale."
  },
  {
    id: "wolfgang2", ar: 1.7787, title: "WolfGang", client: "WolfGang", cat: "banners", year: "2024",
    tools: ["Photoshop", "Illustrator"], type: "image",
    src: "Media/web/banners/wolfgang2.jpg", thumb: "Media/web/banners/wolfgang2-thumb.jpg",
    blurb: "Gaming-crew banner. Heavy condensed type, aggressive contrast, and a mark that still reads at avatar size."
  },
  {
    id: "avadex", ar: 1.7787, title: "Avadex", client: "Avadex", cat: "banners", year: "2024",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/banners/avadex.jpg", thumb: "Media/web/banners/avadex-thumb.jpg",
    blurb: "Cover artwork with a restrained palette — the whole piece hangs on one accent hue and a lot of negative space."
  },
  {
    id: "kino-frost-banner", ar: 1.7787, title: "Kino Frost", client: "Kino Frost", cat: "banners", year: "2024",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/banners/kino-frost-banner.jpg", thumb: "Media/web/banners/kino-frost-banner-thumb.jpg",
    blurb: "Cinematic channel art with a cold-grade colour treatment and film-frame framing device."
  },

  /* ---------------- LOGOS & IDENTITY ---------------- */
  {
    id: "phoenix-security-logo-concept", ar: 1.5, title: "Phoenix Security", client: "Concept", cat: "logos", year: "2025",
    tools: ["Illustrator"], type: "image",
    src: "Media/web/logos/phoenix-security-logo-concept.jpg", thumb: "Media/web/logos/phoenix-security-logo-concept-thumb.jpg",
    blurb: "Cybersecurity mark built from a shield and a rising phoenix, resolved on a geometric grid so it holds together down to favicon scale."
  },
  {
    id: "trangok-project-1-after-effects", ar: 1, title: "Trangok — Logo Reveal I", client: "Trangok", cat: "logos", year: "2025",
    tools: ["After Effects", "Illustrator"], type: "video",
    src: "Media/web/logos/trangok-project-1-after-effects.mp4", poster: "Media/web/logos/trangok-project-1-after-effects-poster.jpg",
    blurb: "Logo animation with mechanical easing — the mark assembles from its own construction lines, then settles."
  },
  {
    id: "trangok-project-2after-effects-logo", ar: 1, title: "Trangok — Logo Reveal II", client: "Trangok", cat: "logos", year: "2025",
    tools: ["After Effects"], type: "video",
    src: "Media/web/logos/trangok-project-2after-effects-logo.mp4", poster: "Media/web/logos/trangok-project-2after-effects-logo-poster.jpg",
    blurb: "Second identity animation for the same client — a lighter, faster cut intended as a video intro sting."
  },

  /* ---------------- ADVERTISING ---------------- */
  {
    id: "monster-energy-wide", ar: 1.7787, title: "Monster Energy — Key Visual", client: "Spec work", cat: "ads", year: "2025",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/ads/monster-energy-wide.jpg", thumb: "Media/web/ads/monster-energy-wide-thumb.jpg",
    blurb: "Wide-format key visual. Product hero lit hard against near-black, with splash dynamics carrying the energy of the brand."
  },
  {
    id: "monster-energy", ar: 1, title: "Monster Energy — Poster", client: "Spec work", cat: "ads", year: "2025",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/ads/monster-energy.jpg", thumb: "Media/web/ads/monster-energy-thumb.jpg",
    blurb: "Portrait cut of the same campaign, recomposed for feed and story placements rather than cropped."
  },
  {
    id: "chanel", ar: 1, title: "Chanel — Fragrance", client: "Spec work", cat: "ads", year: "2025",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/ads/bleu-de-chanel.jpg", thumb: "Media/web/ads/bleu-de-chanel-thumb.jpg",
    blurb: "Luxury advertising study. Almost no colour, almost no type — the whole thing is lighting, product placement and restraint."
  },

  /* ---------------- PRODUCT DESIGN ---------------- */
  {
    id: "z-fold-7-v1", ar: 1, title: "Z Fold 7", client: "Concept", cat: "product", year: "2025",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/product/z-fold-7-v1.jpg", thumb: "Media/web/product/z-fold-7-v1-thumb.jpg",
    blurb: "Device launch visual — studio lighting, controlled reflections, and a colour story that lets the hardware silhouette do the talking."
  },
  {
    id: "hoodie-product-cover-dsgn", ar: 1, title: "Hoodie — Product Cover", client: "MODERNZ", cat: "product", year: "2025",
    tools: ["Photoshop", "Illustrator"], type: "image",
    src: "Media/web/product/hoodie-product-cover-dsgn.jpg", thumb: "Media/web/product/hoodie-product-cover-dsgn-thumb.jpg",
    blurb: "Apparel cover art for a streetwear drop, treated like an album sleeve rather than a catalogue shot."
  },
  {
    id: "modernz-wear-design", ar: 0.7993, title: "MODERNZ Wear", client: "MODERNZ", cat: "product", year: "2025",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/product/modernz-wear-design.jpg", thumb: "Media/web/product/modernz-wear-design-thumb.jpg",
    blurb: "Full apparel line visual — consistent grading and mockup discipline so the range reads as one collection."
  },
  {
    id: "t-shirt-1", ar: 1, title: "Tee — Graphic I", client: "MODERNZ", cat: "product", year: "2025",
    tools: ["Illustrator", "Photoshop"], type: "image",
    src: "Media/web/product/t-shirt-1.jpg", thumb: "Media/web/product/t-shirt-1-thumb.jpg",
    blurb: "Print graphic designed for garment, not for screen — heavy weights, limited inks, generous bleed."
  },
  {
    id: "t-shirt-2", ar: 1, title: "Tee — Graphic II", client: "MODERNZ", cat: "product", year: "2025",
    tools: ["Illustrator", "Photoshop"], type: "image",
    src: "Media/web/product/t-shirt-2.jpg", thumb: "Media/web/product/t-shirt-2-thumb.jpg",
    blurb: "Companion print. Same system, different energy — proof the identity survives more than one execution."
  },
  {
    id: "cell-divide-v2-0", ar: 1, title: "Cell Divide v2.0", client: "Cell Divide", cat: "product", year: "2025",
    tools: ["Photoshop", "Illustrator"], type: "image",
    src: "Media/web/product/cell-divide-v2-0.jpg", thumb: "Media/web/product/cell-divide-v2-0-thumb.jpg",
    blurb: "Final iteration of the Cell Divide packaging concept — the version where the type system finally locked."
  },
  {
    id: "cell-divide-v1-3", ar: 1, title: "Cell Divide v1.3", client: "Cell Divide", cat: "product", year: "2025",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/product/cell-divide-v1-3.jpg", thumb: "Media/web/product/cell-divide-v1-3-thumb.jpg",
    blurb: "Mid-stage revision. Kept here deliberately — the iteration is part of the work."
  },
  {
    id: "cell-divide-v1-0", ar: 1, title: "Cell Divide v1.0", client: "Cell Divide", cat: "product", year: "2024",
    tools: ["Photoshop"], type: "image",
    src: "Media/web/product/cell-divide-v1-0.jpg", thumb: "Media/web/product/cell-divide-v1-0-thumb.jpg",
    blurb: "The first pass at the concept, before the palette was pulled back and the composition simplified."
  },

  /* ---------------- MOTION ---------------- */
  {
    id: "project-9-after-effects", ar: 1.7778, title: "Motion Study 09", client: "Personal", cat: "animations", year: "2025",
    tools: ["After Effects"], type: "video",
    src: "Media/web/animations/project-9-after-effects.mp4", poster: "Media/web/animations/project-9-after-effects-poster.jpg",
    blurb: "Longest of the motion studies — shape-layer choreography with overlapping action and a deliberate hold before the resolve."
  },
  {
    id: "project-8-after-effects", ar: 1.7778, title: "Motion Study 08", client: "Personal", cat: "animations", year: "2025",
    tools: ["After Effects"], type: "video",
    src: "Media/web/animations/project-8-after-effects.mp4", poster: "Media/web/animations/project-8-after-effects-poster.jpg",
    blurb: "Kinetic typography exercise focused on entrance timing and the weight of a well-placed pause."
  },
  {
    id: "project-10-after-effects", ar: 1.7778, title: "Motion Study 10", client: "Personal", cat: "animations", year: "2025",
    tools: ["After Effects"], type: "video",
    src: "Media/web/animations/project-10-after-effects.mp4", poster: "Media/web/animations/project-10-after-effects-poster.jpg",
    blurb: "Short transition loop — built to be dropped between cuts in a longer edit."
  },
  {
    id: "project-4-after-effects", ar: 1.7734, title: "Motion Study 04", client: "Personal", cat: "animations", year: "2024",
    tools: ["After Effects"], type: "video",
    src: "Media/web/animations/project-4-after-effects.mp4", poster: "Media/web/animations/project-4-after-effects-poster.jpg",
    blurb: "Early animation study. Simple mechanics, but it's where the easing habits came from."
  },

  /* ---------------- PRESENTATIONS ---------------- */
  {
    id: "lambo-1", ar: 1.7778, title: "Automotive", client: "Presentation", cat: "presentations", year: "2025",
    tools: ["After Effects", "Photoshop"], type: "video",
    src: "Media/web/presentations/lambo-1.mp4", poster: "Media/web/presentations/lambo-1-poster.jpg",
    blurb: "Animated presentation sequence — camera moves and transitions cut to a rhythm rather than to the slide count."
  },
  {
    id: "tokio-1", ar: 1.7778, title: "Tokyo", client: "Presentation", cat: "presentations", year: "2025",
    tools: ["After Effects"], type: "video",
    src: "Media/web/presentations/tokio-1.mp4", poster: "Media/web/presentations/tokio-1-poster.jpg",
    blurb: "City sequence built on neon grading and hard type cuts synced to the edit."
  },
  {
    id: "fighter-jet-1", ar: 1.7778, title: "Aviation", client: "Presentation", cat: "presentations", year: "2025",
    tools: ["After Effects"], type: "video",
    src: "Media/web/presentations/fighter-jet-1.mp4", poster: "Media/web/presentations/fighter-jet-1-poster.jpg",
    blurb: "Technical-brief styling — HUD motifs, precise alignment, and motion that stays out of the information's way."
  },
  {
    id: "earth", ar: 1.7778, title: "Earth", client: "Presentation", cat: "presentations", year: "2025",
    tools: ["After Effects"], type: "video",
    src: "Media/web/presentations/earth.mp4", poster: "Media/web/presentations/earth-poster.jpg",
    blurb: "Orbital opener for an environmental deck. Slow, wide, and deliberately unhurried."
  },
  {
    id: "cars", ar: 1.7778, title: "Cars", client: "Presentation", cat: "presentations", year: "2024",
    tools: ["After Effects"], type: "video",
    src: "Media/web/presentations/cars.mp4", poster: "Media/web/presentations/cars-poster.jpg",
    blurb: "Product-reveal sequence with layered parallax and a hard-cut finish."
  },
  {
    id: "nature", ar: 1.7778, title: "Nature", client: "Presentation", cat: "presentations", year: "2024",
    tools: ["After Effects"], type: "video",
    src: "Media/web/presentations/nature.mp4", poster: "Media/web/presentations/nature-poster.jpg",
    blurb: "Softer counterpoint to the rest of the set — organic transitions, warm grade, longer holds."
  },

  /* ---------------- BRAND PACKS ---------------- */
  {
    id: "kingston-blake-etsy-banner-fashion", ar: 3.9823, title: "Kingston Blake — Store Banner", client: "Kingston Blake", cat: "etsy", year: "2025",
    tools: ["Photoshop", "Illustrator"], type: "image",
    src: "Media/web/etsy/kingston-blake-etsy-banner-fashion.jpg", thumb: "Media/web/etsy/kingston-blake-etsy-banner-fashion-thumb.jpg",
    blurb: "Storefront banner for a fashion label — part of a full Etsy pack covering banner, mark and listing style."
  },
  {
    id: "kingston-blake-etsy-logo-fashion", ar: 1, title: "Kingston Blake — Mark", client: "Kingston Blake", cat: "etsy", year: "2025",
    tools: ["Illustrator"], type: "image",
    src: "Media/web/etsy/kingston-blake-etsy-logo-fashion.jpg", thumb: "Media/web/etsy/kingston-blake-etsy-logo-fashion-thumb.jpg",
    blurb: "Primary logotype, drawn for a fashion label that needed to look older than it is."
  },
  {
    id: "kingston-blake-kingston-blake-logo-white", ar: 1.8957, title: "Kingston Blake — Reversed", client: "Kingston Blake", cat: "etsy", year: "2025",
    tools: ["Illustrator"], type: "image",
    src: "Media/web/etsy/kingston-blake-kingston-blake-logo-white.png",
    thumb: "Media/web/etsy/kingston-blake-kingston-blake-logo-white.png",
    blurb: "Reversed lockup from the identity pack, for dark packaging and labels."
  },
  {
    id: "kingston-blake-kingston-blake-logo-black", ar: 1.8957, title: "Kingston Blake — Primary", client: "Kingston Blake", cat: "etsy", year: "2025",
    tools: ["Illustrator"], type: "image", light: true,
    src: "Media/web/etsy/kingston-blake-kingston-blake-logo-black.png",
    thumb: "Media/web/etsy/kingston-blake-kingston-blake-logo-black.png",
    blurb: "Positive lockup on light — the master artwork the rest of the pack derives from."
  },
  {
    id: "punny-planet-etsy-banner", ar: 3.9823, title: "Punny Planet — Store Banner", client: "Punny Planet", cat: "etsy", year: "2025",
    tools: ["Photoshop", "Illustrator"], type: "image",
    src: "Media/web/etsy/punny-planet-etsy-banner.jpg", thumb: "Media/web/etsy/punny-planet-etsy-banner-thumb.jpg",
    blurb: "Playful storefront identity — a deliberate tonal opposite to Kingston Blake, from the same hand."
  },
  {
    id: "punny-planet-p-planet", ar: 1, title: "Punny Planet — Mark", client: "Punny Planet", cat: "etsy", year: "2025",
    tools: ["Illustrator"], type: "image", light: true,
    src: "Media/web/etsy/punny-planet-p-planet.png", thumb: "Media/web/etsy/punny-planet-p-planet.png",
    blurb: "Character-led mark built to survive being printed on mugs, stickers and everything else."
  },
];

/* Sort once for every page and category filter. ISO addedAt dates take
   precedence; older entries fall back to their project year. Equal dates
   retain their authored order. Add addedAt: "YYYY-MM-DD" to each new work. */
RS.newestWorks = function (works = RS.works) {
  const date = (w) => {
    const parsed = Date.parse(w.addedAt || `${w.year}-01-01`);
    return Number.isFinite(parsed) ? parsed : 0;
  };
  return [...works].sort((a, b) => date(b) - date(a));
};
RS.works = RS.newestWorks();

/* Keep the original carousel until newly added work is clean 16:9.
   ar is source width / height. The tiny tolerance only accommodates
   four-decimal metadata (1.7778); other formats cannot replace a slide.
   Images and videos both qualify. Each one replaces an original slide,
   newest first; past four, extra 16:9 additions add slides (max 8). */
RS.buildHero = function (works = RS.works) {
  const defaults = [
    { id: "nematov-ai-v1-2", label: "Nematov AI", kicker: "Channel Identity" },
    { id: "monster-energy-wide", label: "Monster Energy", kicker: "Advertising" },
    { id: "speedscope", label: "SpeedScope", kicker: "Channel Design" },
    { id: "wolfgang2", label: "WolfGang", kicker: "Gaming Brand" },
  ];
  const MAX = 8;
  const replacements = RS.newestWorks(works).filter((w) =>
    (w.type === "image" || w.type === "video") &&
    Number.isFinite(Date.parse(w.addedAt)) &&
    Number.isFinite(w.ar) && Math.abs(w.ar - 16 / 9) <= 0.00005 &&
    !defaults.some((slide) => slide.id === w.id)
  ).slice(0, MAX);

  const count = Math.max(defaults.length, replacements.length);
  return Array.from({ length: count }, (_, index) => {
    const replacement = replacements[index];
    if (replacement) return {
      src: replacement.type === "video" ? replacement.poster : replacement.src,
      video: replacement.type === "video" ? replacement.src : null,
      posterAt: replacement.posterAt || 0,
      label: replacement.title,
      kicker: RS.categories.find((c) => c.id === replacement.cat)?.label || "Latest Work",
    };
    const slide = defaults[index];
    const original = works.find((w) => w.id === slide.id);
    return { src: original.src, video: null, posterAt: 0, label: slide.label, kicker: slide.kicker };
  });
};
RS.hero = RS.buildHero();

/* Capability pillars used on the home + about pages. */
RS.services = [
  {
    n: "01", title: "Brand Identity",
    body: "Logos, marks and the rules around them. Built on a grid, tested at every size, delivered with the files you actually need.",
    tags: ["Logo design", "Brand guidelines", "Logo animation"]
  },
  {
    n: "02", title: "Content Design",
    body: "Banners, thumbnails, covers and social sets that survive compression, thumbnails and a scrolling thumb.",
    tags: ["YouTube", "Instagram", "Etsy packs"]
  },
  {
    n: "03", title: "Motion Design",
    body: "After Effects work — logo reveals, kinetic type, animated presentations. Timing first, effects second.",
    tags: ["After Effects", "Logo reveals", "Presentations"]
  },
  {
    n: "04", title: "Product & Advertising",
    body: "Key visuals, packaging concepts and apparel graphics. Studio-grade compositing and colour discipline.",
    tags: ["Key visuals", "Apparel", "Packaging"]
  },
];

RS.tools = [
  { name: "Photoshop",     icon: "Media/Icons/photoshop-svg.svg" },
  { name: "Illustrator",   icon: "Media/Icons/illustrator-svg.svg" },
  { name: "After Effects", icon: "Media/Icons/aftereffects-svg.svg" },
  { name: "Behance",       icon: "Media/Icons/behance-svg.svg" },
  { name: "Pinterest",     icon: "Media/Icons/pinterest-svg.svg" },
  { name: "Unsplash",      icon: "Media/Icons/unsplash-svg.svg" },
  { name: "ChatGPT",       icon: "Media/Icons/chatgpt-svg.svg" },
  { name: "Claude",        icon: "Media/Icons/claude-svg.svg" },
];

RS.contact = {
  email: "sulaymonruziboev75@gmail.com",
  phone: "+998 94 314 55 77",
  phoneHref: "+998943145577",
  location: "Tashkent, Uzbekistan",
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/rev9.skynet/",     icon: "Media/Icons/instagram-png.png" },
    { name: "Behance",   href: "https://www.behance.net/sulaymoruziboe",     icon: "Media/Icons/behance-svg-wht.svg" },
    { name: "Telegram",  href: "https://t.me/skynetuz",                  icon: "Media/Icons/telegram-svg.svg" },
  ],
};
