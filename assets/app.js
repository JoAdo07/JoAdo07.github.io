(() => {
  "use strict";

  /* ---------------- GitHub contributions ---------------- */
  // Real public data from github.com/users/JoAdo07/contributions (2026).
  const LEVELS = "00000000000000000000000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000030000000000000000020000000000000000000001041122440023212121221201112421000210002031010012011002114001012131030000000000000000000000000000000";
  const COUNTS = {"2026-09-27":2,"2026-10-04":4,"2026-10-11":2,"2026-10-18":2,"2026-11-01":3,"2026-11-22":2,"2026-09-28":4,"2026-10-05":6,"2026-10-12":3,"2026-10-19":2,"2026-11-09":2,"2026-11-16":4,"2026-11-30":5,"2026-09-01":4,"2026-09-29":4,"2026-10-06":4,"2026-10-13":3,"2026-10-20":4,"2026-10-27":4,"2026-11-03":5,"2026-11-10":4,"2026-11-17":1,"2026-11-24":2,"2026-09-23":1,"2026-09-30":7,"2026-10-07":2,"2026-10-14":2,"2026-10-21":9,"2026-10-28":2,"2026-11-04":2,"2026-11-18":2,"2026-11-25":4,"2026-01-29":1,"2026-10-01":8,"2026-10-08":4,"2026-10-15":3,"2026-10-22":3,"2026-11-12":2,"2026-11-19":8,"2026-11-26":2,"2026-08-14":5,"2026-09-25":10,"2026-10-09":2,"2026-10-23":1,"2026-11-06":2,"2026-11-13":2,"2026-11-27":5,"2026-09-26":2,"2026-10-10":3,"2026-10-17":2,"2026-11-28":2};
  const MONTHS = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];

  const graph = document.getElementById("graph");
  const monthsEl = document.getElementById("months");

  if (graph && monthsEl) {
    const STEP = 12; // 9px cell + 3px gap, mirrors styles.css
    const DAY = 86400000;
    const start = Date.UTC(2025, 11, 28); // Sunday before Jan 1, 2026
    const yearStart = Date.UTC(2026, 0, 1);
    const offset = Math.round((yearStart - start) / DAY);
    const fmt = new Intl.DateTimeFormat("it-IT", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    });

    const frag = document.createDocumentFragment();
    for (let i = 0; i < 371; i += 1) {
      const d = new Date(start + i * DAY);
      const cell = document.createElement("i");

      if (d.getUTCFullYear() === 2026) {
        const iso = d.toISOString().slice(0, 10);
        const idx = Math.round((d.getTime() - yearStart) / DAY);
        const count = COUNTS[iso] || 0;
        cell.dataset.l = LEVELS[idx] || "0";
        cell.title = count === 0
          ? `Nessun contributo · ${fmt.format(d)}`
          : `${count} contribut${count === 1 ? "o" : "i"} · ${fmt.format(d)}`;
      } else {
        cell.className = "pad";
      }
      frag.appendChild(cell);
    }
    graph.appendChild(frag);

    const monthsFrag = document.createDocumentFragment();
    MONTHS.forEach((name, m) => {
      const first = Date.UTC(2026, m, 1);
      const idx = offset + Math.round((first - yearStart) / DAY);
      const label = document.createElement("span");
      label.textContent = name;
      label.style.left = `${Math.floor(idx / 7) * STEP}px`;
      monthsFrag.appendChild(label);
    });
    monthsEl.appendChild(monthsFrag);

    // On phones, start at the most recent weeks where the activity is.
    const scroller = graph.closest(".graph-scroll");
    if (scroller && window.matchMedia("(max-width: 640px)").matches) {
      scroller.scrollLeft = scroller.scrollWidth;
    }
  }

  /* ---------------- Header state ---------------- */
  const topbar = document.getElementById("topbar");
  const contact = document.getElementById("contatti");
  const onScroll = () => {
    if (!topbar) return;
    topbar.classList.toggle("scrolled", window.scrollY > 8);
    if (contact) {
      const rect = contact.getBoundingClientRect();
      topbar.classList.toggle("on-dark", rect.top <= 64 && rect.bottom > 64);
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------------- Nav scrollspy ---------------- */
  const links = Array.from(document.querySelectorAll("[data-nav]"));
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const targets = Array.from(byId.keys())
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  links[0]?.classList.add("active");

  if ("IntersectionObserver" in window && targets.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => {
            a.classList.remove("active");
            a.removeAttribute("aria-current");
          });
          const current = byId.get(entry.target.id);
          if (current) {
            current.classList.add("active");
            current.setAttribute("aria-current", "true");
          }
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    targets.forEach((t) => spy.observe(t));
  }

  /* ---------------- Reveal on scroll ---------------- */
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    reveals.forEach((el) => io.observe(el));
  }
})();
