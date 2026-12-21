/* YouTube channels dock, same behaviour as sulaymonruziboev.com's Hobbies dock:
   closed by default; click the edge handle to open; swipe it right to tuck. */
(function () {
  var here = location.pathname.split("/").pop();
  var CH = [
    { href: "vyliria.html", img: "Media/web/channels/vyliria/logo.png", name: "Vyliria", sub: "Music · AI → FL Studio" },
    { href: "nerved.html", img: "Media/web/channels/nerved/logo.png", name: "NERVED", sub: "Mysteries · declassified files" },
  ];
  var dock = document.createElement("aside");
  dock.className = "ch-dock";
  dock.setAttribute("aria-label", "My YouTube channels");
  dock.innerHTML =
    '<div class="ch-tab" role="button" tabindex="0" aria-expanded="false" aria-controls="ch-panel" aria-label="Open my YouTube channels">' +
      '<svg class="ch-tab__bg" viewBox="0 0 48 136" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ch-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f1f3f5" stop-opacity="0.95"/><stop offset="55%" stop-color="#d9dee2" stop-opacity="0.95"/><stop offset="100%" stop-color="#c6cdd3" stop-opacity="0.95"/></linearGradient></defs>' +
      '<path d="M48,0 C48,22 6,20 6,44 L6,92 C6,116 48,114 48,136 Z" fill="url(#ch-grad)"/><path class="ch-tab__stroke" d="M48,0 C48,22 6,20 6,44 L6,92 C6,116 48,114 48,136" fill="none"/></svg>' +
      '<span class="ch-tab__in"><span class="ch-tab__dot" aria-hidden="true"></span><span class="ch-tab__text">YOUTUBE</span></span>' +
    "</div>" +
    '<div class="ch-panel" id="ch-panel" role="dialog" aria-label="My YouTube channels">' +
      '<div class="ch-panel__head"><div><p class="ch-panel__kicker">Off the clock</p><h2>My YouTube channels</h2></div>' +
      '<button class="ch-panel__close" type="button" aria-label="Close channels panel">×</button></div>' +
      '<ul class="ch-list">' +
      CH.map(function (c) {
        return '<li><a class="ch-item' + (c.href === here ? " is-here" : "") + '" href="' + c.href + '">' +
          '<img src="' + c.img + '" alt="" width="44" height="44" loading="lazy">' +
          "<span><b>" + c.name + "</b><i>" + c.sub + "</i></span>" +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></li>';
      }).join("") +
      "</ul></div>";
  document.body.appendChild(dock);

  var tab = dock.querySelector(".ch-tab");
  var panel = dock.querySelector(".ch-panel");
  function setOpen(on) {
    dock.classList.toggle("is-open", on);
    if (on) dock.classList.remove("is-tucked");
    tab.setAttribute("aria-expanded", on ? "true" : "false");
  }
  function setTucked(on) { if (on) setOpen(false); dock.classList.toggle("is-tucked", on); }

  // Drag the handle sideways to tuck / untuck it (touch + mouse)
  var sx = 0, sy = 0, dragging = false, moved = false;
  tab.addEventListener("pointerdown", function (e) { if (e.button) return; sx = e.clientX; sy = e.clientY; dragging = true; moved = false; });
  addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      moved = true;
      if (dx > 22 && !dock.classList.contains("is-tucked")) { setTucked(true); dragging = false; }
      else if (dx < -18 && dock.classList.contains("is-tucked")) { setTucked(false); dragging = false; }
    }
  });
  addEventListener("pointerup", function () { dragging = false; });
  addEventListener("pointercancel", function () { dragging = false; });

  function activate() {
    if (moved) { moved = false; return; }
    if (dock.classList.contains("is-tucked")) { setTucked(false); return; }
    setOpen(!dock.classList.contains("is-open"));
  }
  tab.addEventListener("click", activate);
  tab.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); } });
  dock.querySelector(".ch-panel__close").addEventListener("click", function () { setOpen(false); });
  // Swipe right on the open panel, Escape, or a click outside closes it
  var px = 0;
  panel.addEventListener("pointerdown", function (e) { px = e.clientX; });
  panel.addEventListener("pointerup", function (e) { if (e.clientX - px > 45) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  document.addEventListener("click", function (e) { if (dock.classList.contains("is-open") && !dock.contains(e.target)) setOpen(false); });
})();
