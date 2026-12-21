// Builds vyliria.html and nerved.html from the channel folders.
// Run: node Work/build-channels.js   (re-run after adding songs/episodes + their web pictures)
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const has = (rel) => fs.existsSync(path.join(ROOT, rel));

// ---- data: only items that have a web picture (audio-only songs have none yet)
const songs = fs.readdirSync("D:/YouTube/Vyliria/Work").filter((d) => /^\d+\./.test(d))
  .map((d) => ({ n: parseInt(d), title: d.replace(/^\d+\.\s*/, "") }))
  .map((s) => ({ ...s, img: `Media/web/channels/vyliria/tracks/${slug(s.title)}.jpg` }))
  .filter((s) => has(s.img)).sort((a, b) => a.n - b.n);
const chars = fs.readdirSync(path.join(ROOT, "Media/web/channels/vyliria/chars"))
  .map((f) => ({ name: f.replace(".jpg", "").replace(/^./, (c) => c.toUpperCase()), img: `Media/web/channels/vyliria/chars/${f}` }));
const eps = fs.readdirSync("D:/YouTube/NERVED").filter((d) => /^\d+ /.test(d))
  .map((d) => ({ n: parseInt(d), title: d.replace(/^\d+\s*/, "") }))
  .map((e) => ({ ...e, img: `Media/web/channels/nerved/eps/${slug(e.title)}.jpg` }))
  .filter((e) => has(e.img)).sort((a, b) => a.n - b.n);

const head = (title, desc, fonts, theme) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="${theme}">
  <title>${title}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?${fonts}&family=Manrope:wght@400..700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/channels.css">
  <link rel="stylesheet" href="assets/css/dock.css">
</head>`;
const back = `<a class="ch-back" href="index.html"><span aria-hidden="true">←</span> Sulaymon Ruziboev · Portfolio</a>`;
const foot = `<script defer src="assets/js/dock.js"></script>
<script defer src="assets/js/channel-fx.js"></script>
</body>
</html>
`;

// ================= VYLIRIA: twilight anime / dreamy night =================
const vy = `${head("Vyliria — Music Channel · Sulaymon Ruziboev",
  "Vyliria — my YouTube music channel: emotional phonk and late-night anime music with 15 original characters.",
  "family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Quicksand:wght@400;500;600", "#1a1230")}
<body class="vy">
  <div class="vy-sky" aria-hidden="true"><i></i><i></i><i></i></div>
  ${back}
  <header class="vy-hero">
    <video class="vy-hero__loop" src="Media/web/channels/vyliria/loop.mp4" autoplay muted loop playsinline poster="Media/web/channels/vyliria/tracks/skyline.jpg"></video>
    <div class="vy-hero__veil"></div>
    <div class="vy-hero__in">
      <img class="vy-logo" src="Media/web/channels/vyliria/logo.png" alt="Vyliria logo" width="120" height="120">
      <p class="vy-kicker">YouTube · Music channel · @vyliria</p>
      <h1>Vyliria</h1>
      <p class="vy-lead">Late-night music for missing a place that doesn't exist. Emotional phonk, sad phonk and dreamy anime soundscapes, told through fifteen original characters.</p>
      <div class="vy-actions">
        <a class="vy-btn" href="https://www.youtube.com/@vyliria" target="_blank" rel="noopener">Listen on YouTube</a>
        <a class="vy-btn vy-btn--ghost" href="#songs">See the songs</a>
      </div>
    </div>
  </header>

  <section class="vy-sec vy-story">
    <div class="vy-wrap vy-story__grid">
      <div><p class="vy-kicker">Why it exists</p><h2>From listening as a kid <em>to building my own sound</em></h2></div>
      <div class="vy-chapters">
        <article><span>01 · Then</span><h3>Always chasing the feeling</h3><p>Music has been my favourite thing for as long as I can remember: melodies, hooks, and how one chord change can shift a whole room.</p></article>
        <article><span>02 · Now</span><h3>AI as a sketchbook</h3><p>I write the songs with AI to study arrangement, structure and dynamics, then direct every video: characters, loops and edits.</p></article>
        <article><span>03 · Next</span><h3>FL Studio from zero</h3><p>Learning FL Studio by hand, from piano roll to mixing, so the next tracks are made from scratch.</p></article>
      </div>
    </div>
  </section>

  <section class="vy-sec">
    <div class="vy-wrap">
      <p class="vy-kicker">The cast</p>
      <h2>Fifteen original characters</h2>
      <div class="vy-cast">
${chars.map((c) => `        <figure><img src="${c.img}" alt="${esc(c.name)}" loading="lazy"><figcaption>${esc(c.name)}</figcaption></figure>`).join("\n")}
      </div>
    </div>
  </section>

  <section class="vy-sec" id="songs">
    <div class="vy-wrap">
      <p class="vy-kicker">Discography · ${songs.length} songs</p>
      <h2>Songs on the channel</h2>
      <ol class="vy-songs">
${songs.map((s) => `        <li><a href="https://www.youtube.com/@vyliria/search?query=${encodeURIComponent(s.title)}" target="_blank" rel="noopener"><img src="${s.img}" alt="" loading="lazy"><span class="vy-songs__n">${String(s.n).padStart(2, "0")}</span><b>${esc(s.title)}</b></a></li>`).join("\n")}
      </ol>
    </div>
  </section>

  <footer class="vy-foot"><a class="vy-btn" href="https://www.youtube.com/@vyliria" target="_blank" rel="noopener">Open Vyliria on YouTube</a><p>Hobby channel by Sulaymon Ruziboev · Characters, loops and edits made with AI tools</p></footer>
${foot}`;

// ================= NERVED: declassified dossier / noir =================
const isWhatIf = (e) => /^What If/i.test(e.title);
const card = (e) => `        <li><a href="https://www.youtube.com/@nerveb/search?query=${encodeURIComponent(e.title)}" target="_blank" rel="noopener">
          <span class="nv-file__tab">FILE ${String(e.n).padStart(3, "0")}</span>
          <img src="${e.img}" alt="" loading="lazy">
          <b>${esc(e.title)}</b>
        </a></li>`;
const nv = `${head("NERVED — Mystery Channel · Sulaymon Ruziboev",
  "NERVED — my YouTube channel investigating famous conspiracy theories, declassified operations and 'What If' thought experiments.",
  "family=Special+Elite&family=IBM+Plex+Mono:wght@400;500;600&family=Anton", "#0c0e0d")}
<body class="nv">
  <div class="nv-grain" aria-hidden="true"></div>
  ${back}
  <header class="nv-hero">
    <video class="nv-hero__clip" src="Media/web/channels/nerved/teaser.mp4" autoplay muted loop playsinline poster="Media/web/channels/nerved/eps/ice-wall.jpg"></video>
    <div class="nv-hero__in">
      <p class="nv-stamp">Declassified</p>
      <img class="nv-logo" src="Media/web/channels/nerved/logo.png" alt="NERVED logo" width="110" height="110">
      <p class="nv-kicker">Case archive · YouTube · @nerveb</p>
      <h1>NERVED</h1>
      <p class="nv-lead">Famous conspiracy theories, <span class="nv-redact">classified</span> military operations and impossible "What If" scenarios, investigated with the real documents. The legend, the evidence, and the verdict left to you.</p>
      <a class="nv-btn" href="https://www.youtube.com/@nerveb" target="_blank" rel="noopener">Open the archive on YouTube</a>
    </div>
  </header>

  <section class="nv-sec">
    <div class="nv-wrap">
      <ul class="nv-method">
        <li><span>01</span>The legend, as believers tell it</li>
        <li><span>02</span>Where the claims came from</li>
        <li><span>03</span>Declassified files, logs and FOIA records</li>
        <li><span>04</span>An open verdict for the viewer</li>
      </ul>
    </div>
  </section>

  <section class="nv-sec">
    <div class="nv-wrap">
      <p class="nv-kicker">Section A · ${eps.filter((e) => !isWhatIf(e)).length} files</p>
      <h2>Declassified files</h2>
      <ol class="nv-files">
${eps.filter((e) => !isWhatIf(e)).map(card).join("\n")}
      </ol>
    </div>
  </section>

  <section class="nv-sec">
    <div class="nv-wrap">
      <p class="nv-kicker">Section B · ${eps.filter(isWhatIf).length} scenarios</p>
      <h2>What if…?</h2>
      <ol class="nv-files">
${eps.filter(isWhatIf).map(card).join("\n")}
      </ol>
    </div>
  </section>

  <footer class="nv-foot"><a class="nv-btn" href="https://www.youtube.com/@nerveb" target="_blank" rel="noopener">Watch NERVED on YouTube</a><p>Channel by Sulaymon Ruziboev · Scripts, voice and visuals produced with AI tools</p></footer>
${foot}`;

fs.writeFileSync(path.join(ROOT, "vyliria.html"), vy);
fs.writeFileSync(path.join(ROOT, "nerved.html"), nv);
console.log(`vyliria: ${songs.length} songs, ${chars.length} characters · nerved: ${eps.length} episodes`);
