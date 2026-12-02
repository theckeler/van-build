{
  const trips = window.TRIPS || [];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Flat list of every photo, used by the viewer
  const all = [];
  trips.forEach(t => t.photos.forEach(([file, cap]) => all.push({ file, cap, trip: t })));

  // Filters
  const filters = document.getElementById("filters");
  filters.innerHTML = [`<button type="button" data-id="all" aria-pressed="true">All trips</button>`]
    .concat(trips.map(t => `<button type="button" data-id="${esc(t.id)}" aria-pressed="false">${esc(t.name.split(":")[0].split(",")[0])}</button>`))
    .join("");

  // Trips + masonry columns
  const wrap = document.getElementById("trips");
  let i = 0;
  wrap.innerHTML = trips.map(t => `
    <section class="trip" data-id="${esc(t.id)}">
      <div class="trip-head"><h3>${esc(t.name)}</h3><span class="when">${esc(t.when)}</span></div>
      <p class="trip-note">${esc(t.note)}</p>
      <div class="rows">
        ${t.photos.map(([file, cap]) => `
          <button type="button" class="tile" style="--r:${(window.RATIOS||{})[file]||1.333}" data-i="${i++}" aria-label="Open photo: ${esc(cap)}">
            <img src="images/thumb/${esc(file)}.jpg" alt="${esc(cap)}" loading="lazy" decoding="async">
            <span>${esc(cap)}</span>
          </button>`).join("")}
      </div>
    </section>`).join("");

  // Masonry: drop each photo into the shortest column. Re-run only when the column count changes.
  const boxes = [...wrap.querySelectorAll(".rows")];
  const tilesOf = boxes.map(b => [...b.querySelectorAll(".tile")]);
  const cols = () => innerWidth >= 1240 ? 5 : innerWidth >= 900 ? 4 : innerWidth >= 640 ? 3 : 2;
  let current = 0;
  const pack = () => {
    const n = cols();
    if (n === current) return;
    current = n;
    boxes.forEach((box, k) => {
      const cs = Array.from({ length: n }, () => { const c = document.createElement("div"); c.className = "col"; return c; });
      const h = new Array(n).fill(0);
      tilesOf[k].forEach(t => {
        const r = parseFloat(t.style.getPropertyValue("--r")) || 1.333;
        const i = h.indexOf(Math.min(...h));
        cs[i].appendChild(t);
        h[i] += 1 / r;
      });
      box.replaceChildren(...cs);
    });
  };
  pack();
  addEventListener("resize", pack);

  // A photo that fails to load hides its tile instead of leaving a hole.
  wrap.addEventListener("error", e => {
    const t = e.target.closest && e.target.closest(".tile");
    if (t) t.hidden = true;
  }, true);

  let visible = all.map((_, n) => n);

  filters.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const id = b.dataset.id;
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    wrap.querySelectorAll(".trip").forEach(s => { s.hidden = id !== "all" && s.dataset.id !== id; });
    visible = all.map((p, n) => (id === "all" || p.trip.id === id) ? n : -1).filter(n => n >= 0);
  });

  // Lightbox
  const lb = document.getElementById("lb");
  const img = document.getElementById("lbImg");
  const cap = document.getElementById("lbCap");
  let cur = 0, lastFocus = null;

  const show = n => {
    cur = n;
    const p = all[n];
    img.src = `images/full/${p.file}.jpg`;
    img.alt = p.cap;
    cap.textContent = `${p.cap} · ${p.trip.name.split(":")[0]}, ${p.trip.when}`;
  };
  const open = n => { lastFocus = document.activeElement; show(n); lb.hidden = false; document.body.style.overflow = "hidden"; document.getElementById("lbClose").focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
  const step = d => {
    const pos = visible.indexOf(cur);
    show(visible[(pos + d + visible.length) % visible.length]);
  };

  wrap.addEventListener("click", e => {
    const t = e.target.closest(".tile");
    if (t) open(Number(t.dataset.i));
  });
  document.getElementById("lbClose").addEventListener("click", close);
  document.getElementById("lbPrev").addEventListener("click", () => step(-1));
  document.getElementById("lbNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // Swipe on touch screens
  let sx = null;
  lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    sx = null;
  });
}

// Theme toggle: Auto follows the device, Light and Dark override it.
{
  const root = document.documentElement;
  const box = document.getElementById("theme");
  const mark = t => box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.t === t)));
  let saved = "auto";
  try { saved = localStorage.getItem("theme") || "auto"; } catch (e) {}
  mark(saved);
  box.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const t = b.dataset.t;
    if (t === "auto") delete root.dataset.theme; else root.dataset.theme = t;
    try { t === "auto" ? localStorage.removeItem("theme") : localStorage.setItem("theme", t); } catch (e) {}
    mark(t);
  });
}

// Sticky top bar: goes solid past the hero and highlights the section in view.
{
  const bar = document.getElementById("topbar");
  const hero = document.querySelector(".hero");
  const links = [...bar.querySelectorAll(".jump a")];
  const onScroll = () => {
    bar.classList.toggle("solid", window.scrollY > hero.offsetHeight - bar.offsetHeight - 10);
    let cur = null;
    links.forEach(a => {
      const sec = document.querySelector(a.getAttribute("href"));
      if (sec && sec.getBoundingClientRect().top <= 120) cur = a;
    });
    links.forEach(a => a.classList.toggle("on", a === cur));
  };
  // Trip titles stick just under the bar, so they need its height.
  const setBar = () => document.documentElement.style.setProperty("--bar-h", bar.offsetHeight + "px");
  setBar();
  window.addEventListener("resize", setBar);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
}
