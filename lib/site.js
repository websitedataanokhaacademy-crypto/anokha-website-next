/* eslint-disable */
// Original js/main.js from the static site, wrapped so it runs once after React hydrates.
// CMS changes: WhatsApp number + default theme come from admin Settings (window.__CMS), form submissions
// are saved as leads (/api/leads), and a few null-guards so an edited header/footer can't break the page.

export default function initSite() {
  /* =========================================================
     Anokha Academy — interactions
     ========================================================= */

  /* ---- Edit these ---- */
  const CONFIG = {
    // WhatsApp number with country code, digits only. e.g. "919876543210".
    // Leave empty until you have the real number — the form will still show a success state.
    whatsapp: ((typeof window !== "undefined" && window.__CMS && window.__CMS.whatsapp) || "").replace(/\D/g, ""),
  };
  const DEFAULT_THEME = (typeof window !== "undefined" && window.__CMS && window.__CMS.defaultTheme) || "purple";

  (() => {
    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- colour theme picker ---------- */
    const THEME_COLORS = { purple: "#7b2cbf", green: "#15803d", blue: "#2563eb", orange: "#c2410c", dark: "#0f0d14" };
    const applyTheme = (t) => {
      if (!THEME_COLORS[t]) t = "purple";
      const root = document.documentElement;
      if (t === "purple") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", t);
      // swap logo + favicon to the matching colour version (assets/<name>-<theme>.png)
      const sfx = t === "purple" ? "" : "-" + t;
      $$('img[src*="assets/logo-"], link[rel="icon"]').forEach((el) => {
        const attr = el.tagName === "LINK" ? "href" : "src";
        el.setAttribute(attr, el.getAttribute(attr).replace(/(logo-horizontal|logo-mark|favicon)(-[a-z]+)?\.png/, "$1" + sfx + ".png"));
      });
      const meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", THEME_COLORS[t]);
      $$(".theme-opt").forEach((b) => b.setAttribute("aria-checked", b.dataset.t === t ? "true" : "false"));
    };
    let savedTheme = DEFAULT_THEME;
    try { savedTheme = localStorage.getItem("anokha-theme") || DEFAULT_THEME; } catch (e) {}
    applyTheme(savedTheme);

    const themePick = $("#themePick");
    if (themePick) {
      const btn = $("#themeBtn", themePick);
      const setOpen = (open) => { themePick.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
      btn.addEventListener("click", (e) => { e.stopPropagation(); setOpen(!themePick.classList.contains("open")); });
      $$(".theme-opt", themePick).forEach((o) => o.addEventListener("click", () => {
        applyTheme(o.dataset.t);
        try { localStorage.setItem("anokha-theme", o.dataset.t); } catch (e) {}
        setOpen(false);
      }));
      document.addEventListener("click", (e) => { if (!themePick.contains(e.target)) setOpen(false); });
      addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    }

    /* ---------- load-in ---------- */
    requestAnimationFrame(() => setTimeout(() => document.body.classList.add("loaded"), 60));

    /* ---------- year ---------- */
    const yr = $("#yr"); if (yr) yr.textContent = new Date().getFullYear();

    /* ---------- nav: scrolled / hide on scroll down / progress ---------- */
    const nav = $("#nav");
    const bar = $(".progress span");
    const wa = $(".wa-float");
    const onScroll = () => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (nav) nav.classList.toggle("scrolled", y > 30);
      if (wa) wa.classList.toggle("show", y > innerHeight * 0.6);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ---------- mobile menu ---------- */
    const burger = $("#burger");
    const menu = $("#mobileMenu");
    const setMenu = (open) => {
      if (!burger || !menu) return;
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open);
      menu.setAttribute("aria-hidden", !open);
      document.body.style.overflow = open ? "hidden" : "";
    };
    if (burger) burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
    if (menu) $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

    /* ---------- reveal on scroll ---------- */
    $$(".bc-cols i").forEach((el, i) => el.style.setProperty("--i", i));
    const revealObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
      }),
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    $$(".reveal").forEach((el) => revealObs.observe(el));

    /* ---------- counters ---------- */
    const fmt = (n, d) => n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
    const countObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        countObs.unobserve(el);
        const target = parseFloat(el.dataset.count);
        const dec = parseInt(el.dataset.decimals || "0", 10);
        const pre = el.dataset.prefix || "";
        if (reduceMotion) { el.textContent = pre + fmt(target, dec); return; }
        const dur = 1800, t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = pre + fmt(target * eased, dec);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
      { threshold: 0.6 }
    );
    $$("[data-count]").forEach((el) => countObs.observe(el));

    /* ---------- hero: parallax + spotlight ---------- */
    const hero = $("#hero");
    const visual = $("#heroVisual");
    const spot = $("#spot");
    if (finePointer && !reduceMotion && hero) {
      const layers = $$("[data-depth]", visual);
      const tilt = $("#phone");
      let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
      const loop = () => {
        cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
        layers.forEach((l) => {
          const d = parseFloat(l.dataset.depth);
          l.style.transform = `translate3d(${cx * d * 14}px, ${cy * d * 14}px, 0)`;
        });
        if (tilt) tilt.style.transform = `rotateY(${cx * 16}deg) rotateX(${-cy * 10}deg)`;
        raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : null;
      };
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width - 0.5;
        ty = (e.clientY - r.top) / r.height - 0.5;
        spot.style.left = e.clientX - r.left + "px";
        spot.style.top = e.clientY - r.top + "px";
        if (!raf) raf = requestAnimationFrame(loop);
      });
      hero.addEventListener("pointerleave", () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
    }

    /* ---------- hero: interactive ad demo ---------- */
    const phone = $("#phone");
    if (phone && visual) {
      const DUR = 6000;
      const ORDER = ["meta", "google", "yt", "in"];
      const DATA = {
        meta:   { label: "Meta Ads · this week",      value: "312 leads",  sub: "at ₹59 per lead",            bubbles: ["+1 lead", "+1 lead", "₹1,499 sale"] },
        google: { label: "Google Search · this week", value: "96 calls",   sub: "8.4% click-through rate",    bubbles: ["Call booked", "+1 lead"] },
        yt:     { label: "YouTube · this month",      value: "2.1L views", sub: "at ₹0.30 per view",          bubbles: ["+1 subscriber", "Watched 100%"] },
        in:     { label: "LinkedIn · this month",     value: "31 demos",   sub: "booked with HR & ops heads", bubbles: ["+1 B2B lead", "Demo booked"] },
      };
      const screen = $("#screen");
      const screens = $$(".scr", phone);
      const tabs = $$(".ps", visual);
      const chip = $("#resultChip");
      const bubbleBox = $("#bubbles");
      const tapEl = $("#tap");
      const gQuery = $("#gQuery"), gAd = $("#gAd");
      const ytSkip = $("#ytSkip"), ytTime = $("#ytTime");
      const igLikes = $("#igLikes");
      let idx = 0, timers = [], running = false;

      const later = (fn, ms) => timers.push(setTimeout(fn, ms));
      const clearAll = () => { timers.forEach(clearTimeout); timers = []; };
      const restartAnim = (el) => { if (!el) return; el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; };

      // centre of an element in the phone screen's own (unscaled) coordinates
      const centerIn = (el) => {
        let x = el.offsetWidth / 2, y = el.offsetHeight / 2, n = el;
        while (n && n !== screen) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
        return { x, y };
      };
      const tap = (el, at) => later(() => {
        const { x, y } = centerIn(el);
        tapEl.style.left = x + "px"; tapEl.style.top = y + "px";
        tapEl.classList.remove("go"); void tapEl.offsetWidth; tapEl.classList.add("go");
        el.classList.add("pressed"); setTimeout(() => el.classList.remove("pressed"), 200);
      }, at);
      const bubble = (text, at) => later(() => {
        const b = document.createElement("span");
        b.className = "bubble"; b.textContent = text;
        b.style.setProperty("--x", Math.round(Math.random() * 50 - 25) + "px");
        bubbleBox.appendChild(b);
        b.addEventListener("animationend", () => b.parentNode && b.parentNode.removeChild(b));
      }, at);
      const popBubbles = (p, start) => DATA[p].bubbles.forEach((t, i) => bubble(t, start + i * 900));

      const scripts = {
        meta(s) {
          let likes = 12.4;
          const tick = () => { likes += 0.1; igLikes.textContent = likes.toFixed(1) + "k"; later(tick, 650); };
          igLikes.textContent = "12.4k"; later(tick, 650);
          tap($("[data-tap]", s), 2500); popBubbles("meta", 2700);
        },
        google(s) {
          const q = "dentist near me open now";
          gQuery.textContent = ""; gAd.classList.remove("show");
          [...q].forEach((ch, i) => later(() => { gQuery.textContent += ch; }, 250 + i * 55));
          later(() => gAd.classList.add("show"), 250 + q.length * 55 + 250);
          tap($("[data-tap]", s), 3300); popBubbles("google", 3500);
        },
        yt(s) {
          ytSkip.classList.remove("ready");
          for (let i = 0; i <= 5; i++) later(() => {
            ytSkip.textContent = 5 - i > 0 ? "Skip in " + (5 - i) : "Skip ad ▸";
            ytSkip.classList.toggle("ready", 5 - i === 0);
            ytTime.textContent = "0:" + String(15 - i).padStart(2, "0");
          }, i * 1000);
          tap($("[data-tap]", s), 2800); popBubbles("yt", 3000);
        },
        in(s) { tap($("[data-tap]", s), 2600); popBubbles("in", 2800); },
      };
      const staticState = () => {
        gQuery.textContent = "dentist near me open now"; gAd.classList.add("show");
        ytSkip.textContent = "Skip ad ▸"; ytSkip.classList.add("ready");
      };

      const activate = (i) => {
        clearAll();
        idx = i;
        const p = ORDER[i];
        phone.dataset.p = p;
        screens.forEach((s) => s.classList.toggle("is-active", s.dataset.p === p));
        tabs.forEach((t) => {
          const on = t.dataset.p === p;
          t.classList.toggle("on", on);
          t.setAttribute("aria-selected", on);
          if (on) restartAnim($(".ps-bar", t));
        });
        const active = screens.find((s) => s.dataset.p === p);
        $$(".ig-progress i, .yt-bar i, .yt-orb", active).forEach(restartAnim);

        chip.classList.add("swap");
        setTimeout(() => {
          $("#rcLabel").textContent = DATA[p].label;
          $("#rcValue").textContent = DATA[p].value;
          $("#rcSub").textContent = DATA[p].sub;
          chip.classList.remove("swap");
        }, 260);

        if (reduceMotion) { staticState(); return; }
        scripts[p](active);
        later(() => activate((idx + 1) % ORDER.length), DUR);
      };

      tabs.forEach((t) => t.addEventListener("click", () => activate(ORDER.indexOf(t.dataset.p))));

      // only animate while the hero is on screen
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !running) { running = true; activate(idx); }
        else if (!e.isIntersecting && running) { running = false; clearAll(); }
      }, { threshold: 0.2 }).observe(visual);
    }

    /* ---------- magnetic buttons ---------- */
    if (finePointer && !reduceMotion) {
      $$(".magnetic").forEach((btn) => {
        btn.addEventListener("pointermove", (e) => {
          const r = btn.getBoundingClientRect();
          const x = e.clientX - r.left - r.width / 2;
          const y = e.clientY - r.top - r.height / 2;
          btn.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
        });
        btn.addEventListener("pointerleave", () => {
          btn.style.transition = "transform .6s cubic-bezier(.22,1,.36,1), background .3s, box-shadow .3s";
          btn.style.transform = "";
          setTimeout(() => (btn.style.transition = ""), 600);
        });
      });
    }

    /* ---------- services: filter ---------- */
    const bento = $("#svcBento");
    if (bento) {
      const filters = $$(".sf");
      filters.forEach((btn) => btn.addEventListener("click", () => {
        const f = btn.dataset.f;
        filters.forEach((x) => { const on = x === btn; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
        bento.classList.toggle("filtering", f !== "all");
        $$(".sc", bento).forEach((card) => card.classList.toggle("match", f === "all" || card.dataset.cat === f));
      }));
      // stagger the calendar posts popping in
      $$(".mini-cal i", bento).forEach((cell, i) => cell.style.setProperty("--k", i));
    }

    /* ---------- services: quick-match goal card ---------- */
    const goalCard = $("#goalCard");
    if (goalCard && bento) {
      const SVC = {
        eco: ["01", "Digital Ecosystem"], meta: ["02", "Meta Ads"], google: ["03", "Google Ads"],
        yt: ["04", "YouTube Ads"], li: ["05", "LinkedIn Ads"], smm: ["06", "Social Media"],
        cal: ["07", "SM Management"], web: ["08", "Website"], app: ["09", "App Design"],
      };
      const GOALS = {
        leads:     ["meta", "google", "web"],
        sales:     ["meta", "google", "eco"],
        awareness: ["yt", "smm", "cal"],
        b2b:       ["li", "google", "web"],
        website:   ["web", "app", "eco"],
      };
      const chips = $$(".gc-chip", goalCard);
      const picks = $("#gcPicks");
      const order = chips.map((c) => c.dataset.goal);
      let gi = 0, cycle = null;

      const show = (goal) => {
        chips.forEach((c) => c.classList.toggle("on", c.dataset.goal === goal));
        picks.innerHTML = GOALS[goal]
          .map((k, i) => '<span class="gc-pick" style="--i:' + i + '"><b>' + SVC[k][0] + "</b>" + SVC[k][1] + "</span>")
          .join("");
        // restart the chip's timer bar
        const on = chips.find((c) => c.dataset.goal === goal);
        on.classList.remove("on"); void on.offsetWidth; on.classList.add("on");
      };
      const highlight = (goal) => {
        const keys = GOALS[goal];
        bento.classList.add("filtering");
        $$(".sc", bento).forEach((card) => card.classList.toggle("match", keys.some((k) => card.classList.contains("sc-" + k))));
        $$(".sf").forEach((x) => { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
        const top = bento.getBoundingClientRect().top;
        if (top > innerHeight * 0.55) scrollTo({ top: top + scrollY - 140, behavior: reduceMotion ? "auto" : "smooth" });
      };
      const stopCycle = () => { clearInterval(cycle); cycle = null; goalCard.classList.remove("auto"); };

      chips.forEach((c) => c.addEventListener("click", () => {
        stopCycle();
        gi = order.indexOf(c.dataset.goal);
        show(c.dataset.goal);
        highlight(c.dataset.goal);
      }));

      show(order[0]);
      if (!reduceMotion) {
        goalCard.classList.add("auto");
        const start = () => {
          if (cycle || !goalCard.classList.contains("auto")) return;
          cycle = setInterval(() => { gi = (gi + 1) % order.length; show(order[gi]); }, 2800);
        };
        new IntersectionObserver(([e]) => {
          if (e.isIntersecting) start();
          else if (cycle) { clearInterval(cycle); cycle = null; }
        }).observe(goalCard);
        goalCard.addEventListener("pointerenter", () => { if (cycle) { clearInterval(cycle); cycle = null; } });
        goalCard.addEventListener("pointerleave", start);
      }
    }

    /* ---------- process line ---------- */
    const steps = $("#steps"), fill = $("#stepsFill");
    const stepEls = $$(".step");
    const onStep = () => {
      if (!steps) return;
      const r = steps.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.1)));
      fill.style.transform = `scaleX(${p})`;
      stepEls.forEach((s, i) => s.classList.toggle("lit", p >= (i / stepEls.length) + 0.02 || (innerWidth <= 820 && s.getBoundingClientRect().top < innerHeight * 0.7)));
    };
    addEventListener("scroll", onStep, { passive: true });
    onStep();

    /* ---------- FAQ ---------- */
    $$(".acc-item").forEach((item, idx) => {
      const q = $(".acc-q", item);
      q.addEventListener("click", () => {
        const open = !item.classList.contains("open");
        item.classList.toggle("open", open);
        q.setAttribute("aria-expanded", open);
      });
      if (idx === 0) { item.classList.add("open"); q.setAttribute("aria-expanded", "true"); }
    });

    /* ---------- WhatsApp links ---------- */
    const waUrl = (msg = "Hi Anokha Academy! I'd like to know more.") =>
      `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    if (CONFIG.whatsapp) {
      $$("[data-wa]").forEach((a) => { a.href = waUrl(); a.target = "_blank"; a.rel = "noopener"; });
      // show the real number wherever data-wa-num is used (e.g. "+91 98765 43210")
      const n = CONFIG.whatsapp;
      const pretty = n.length === 12 && n.startsWith("91") ? `+91 ${n.slice(2, 7)} ${n.slice(7)}` : "+" + n;
      $$("[data-wa-num]").forEach((el) => { el.textContent = pretty; });
    }

    /* ---------- forms (contact + academy query) ---------- */
    const shake = (el) => el.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(0)" }],
      { duration: 300 }
    );
    const setupForm = ({ form, fields, done, nameOut, message }) => {
      if (!form) return;
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const val = (k) => (fd.get(k) || "").toString().trim();
        let ok = true;
        fields.forEach(({ id, test }) => {
          const bad = !test($(id).value.trim());
          $(id).closest(".field").classList.toggle("err", bad);
          if (bad) ok = false;
        });
        if (!ok) { shake(form); return; }

        // save the enquiry in the admin panel (Leads)
        const data = {};
        fd.forEach((v, k) => { data[k] = data[k] ? data[k] + ", " + v : v.toString(); });
        try {
          fetch("/api/leads", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ form: form.id, page: location.pathname, fields: data }),
            keepalive: true,
          }).catch(() => {});
        } catch (e) {}

        $(nameOut).textContent = val("name").split(" ")[0];
        $(done).classList.add("show");
        if (CONFIG.whatsapp) setTimeout(() => window.open(waUrl(message(val)), "_blank", "noopener"), 900);
      });
      $$(".field input, .field textarea", form).forEach((i) =>
        i.addEventListener("input", () => i.closest(".field").classList.remove("err"))
      );
    };
    const isName = (v) => v.length >= 2;
    const isPhone = (v) => v.replace(/\D/g, "").length >= 10;
    const checkedNeeds = () => $$('#ctForm input[name="needs"]:checked').map((i) => i.value);
    // picking a "What do you need?" chip clears the requirements error
    $$('#ctForm input[name="needs"]').forEach((i) => i.addEventListener("change", () => {
      const f = $("#f-req"); if (f) f.closest(".field").classList.remove("err");
    }));

    setupForm({
      form: $("#ctForm"),
      fields: [
        { id: "#f-name", test: isName },
        { id: "#f-phone", test: isPhone },
        // requirements: write something OR pick at least one "What do you need?" chip
        ...($("#f-req") ? [{ id: "#f-req", test: (v) => v.length >= 3 || checkedNeeds().length > 0 }] : []),
      ],
      done: "#formDone",
      nameOut: "#fdName",
      message: (v) => [
        "Hi Anokha Academy! I'm " + v("name") + ".",
        "I want to grow my business" + (v("business") ? " (" + v("business") + ")" : "") + ".",
        checkedNeeds().length ? "I need: " + checkedNeeds().join(", ") : "",
        v("requirement") ? "My requirements: " + v("requirement") : "",
        v("service") ? "Interested in: " + v("service") : "",
        v("budget") ? "Monthly budget: " + v("budget") : "",
        v("message") ? "About my goals: " + v("message") : "",
        v("email") ? "Email: " + v("email") : "",
        "My number: " + v("phone"),
      ].filter(Boolean).join("\n"),
    });

    /* ---------- blog: topic filter ---------- */
    const postGrid = $("#postGrid");
    if (postGrid) {
      const btns = $$(".bf");
      const empty = $("#blogEmpty");
      btns.forEach((btn) => btn.addEventListener("click", () => {
        const f = btn.dataset.f;
        btns.forEach((b) => { const on = b === btn; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
        let shown = 0;
        $$(".post-card", postGrid).forEach((c) => {
          const match = f === "all" || c.dataset.cat === f;
          c.hidden = !match;
          if (match) { shown++; c.classList.add("in"); }
        });
        if (empty) empty.hidden = shown > 0;
      }));
    }

    /* ---------- contact: preselect service from ?service=slug ---------- */
    const svcSelect = $("#f-service");
    if (svcSelect) {
      const slug = new URLSearchParams(location.search).get("service");
      const opt = slug && $$("option", svcSelect).find((o) => o.dataset.slug === slug);
      if (opt) svcSelect.value = opt.value;
    }

    setupForm({
      form: $("#queryForm"),
      fields: [{ id: "#q-name", test: isName }, { id: "#q-phone", test: isPhone }, { id: "#q-msg", test: (v) => v.length >= 3 }],
      done: "#queryDone",
      nameOut: "#qdName",
      message: (v) => [
        "Hi Anokha Academy! I'm " + v("name") + (v("city") ? " from " + v("city") : "") + ".",
        "Query about the offline training: " + v("query"),
        "My number: " + v("phone"),
      ].join("\n"),
    });

    /* ---------- opportunities page: jobs / courses / consulting form ---------- */
    setupForm({
      form: $("#joinForm"),
      fields: [{ id: "#j-name", test: isName }, { id: "#j-phone", test: isPhone }, { id: "#j-interest", test: (v) => v.length > 0 }],
      done: "#joinDone",
      nameOut: "#jdName",
      message: (v) => [
        "Hi Anokha Academy! I'm " + v("name") + (v("city") ? " from " + v("city") : "") + ".",
        "Interested in: " + v("interest"),
        v("message") ? "Message: " + v("message") : "",
        v("email") ? "Email: " + v("email") : "",
        "My number: " + v("phone"),
      ].filter(Boolean).join("\n"),
    });
    // any link/button with data-interest="…" picks that option in the form before scrolling to it
    const interestSel = $("#j-interest");
    if (interestSel) {
      interestSel.addEventListener("change", () => interestSel.closest(".field").classList.remove("err"));
      $$("[data-interest]").forEach((a) => a.addEventListener("click", () => {
        const opt = $$("option", interestSel).find((o) => o.value === a.dataset.interest);
        if (opt) { interestSel.value = opt.value; interestSel.closest(".field").classList.remove("err"); }
      }));
    }

    /* ---------- "Book a free strategy call" popup (every page except /contact) ----------
       Opens by itself once per visit after a few seconds, and from the header "Free audit" button
       or any element with data-popup="call". Submissions are saved in Admin → Leads (form: callForm). */
    (() => {
      if (/^\/(contact|admin)(\/|$)/.test(location.pathname) || $("#callPop")) return;
      const SERVICES = [
        "Offline Training (Academy)", "Business Consulting", "Performance Marketing", "Facebook & Instagram Ads",
        "Google Ads", "SEO Services", "GEO Services", "AEO Services", "WhatsApp Marketing", "Email Marketing",
        "Funnel Designing", "Landing Page Designing", "Content Marketing", "Ecommerce Marketing",
        "Google My Business", "Marketing Automation", "A.I. Marketing System", "Not sure yet, help me choose",
      ];
      const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
      const field = (id, name, label, type, extra = "") =>
        `<div class="field"><input id="${id}" name="${name}" type="${type}" placeholder=" " ${extra}/><label for="${id}">${label}</label></div>`;
      const wrap = document.createElement("div");
      wrap.innerHTML =
        `<div class="cp" id="callPop" role="dialog" aria-modal="true" aria-labelledby="cp-title" hidden>` +
        `<div class="cp-backdrop" data-cp-close></div>` +
        `<form class="ct-form cp-card" id="callForm" novalidate>` +
        `<button type="button" class="cp-x" aria-label="Close" data-cp-close>&times;</button>` +
        `<p class="cp-kicker mono">Free · 30 minutes · No pressure</p>` +
        `<h2 class="form-title" id="cp-title">Book a free <em class="serif">strategy call</em></h2>` +
        `<p class="cp-sub">Looking for the right plan for your business? Send us your details and we will call you within 24 hours.</p>` +
        `<div class="field-row">${field("cp-first", "name", "First name*", "text", 'autocomplete="given-name"')}${field("cp-last", "lastName", "Last name", "text", 'autocomplete="family-name"')}</div>` +
        `<div class="field-row">${field("cp-email", "email", "Email address*", "email", 'autocomplete="email"')}${field("cp-phone", "phone", "Phone / WhatsApp*", "tel", 'autocomplete="tel" inputmode="tel"')}</div>` +
        `<div class="field-row"><div class="field field-select"><select id="cp-service" name="service"><option value="">Select a service</option>` +
        SERVICES.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("") +
        `</select><label for="cp-service">Service*</label></div>${field("cp-company", "company", "Company name", "text", 'autocomplete="organization"')}</div>` +
        `<button type="submit" class="btn btn-primary btn-block">Schedule now <i class="arr">→</i></button>` +
        `<p class="form-note mono">No spam. We reply within 24 hrs.</p>` +
        `<div class="form-done" id="callDone" aria-live="polite"><div class="fd-check"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></div>` +
        `<h3>Thanks, <span id="cdName">friend</span>!</h3><p>Your call request is booked. We will contact you within 24 hours.</p></div>` +
        `</form></div>`;
      const pop = wrap.firstChild;
      document.body.appendChild(pop);

      const form = $("#callForm", pop);
      let lastFocus = null, autoTimer = null;
      // localStorage: cp-seen = when the popup was last closed (don't auto-open again for a day),
      // cp-done = a request was sent from this device (never auto-open again)
      const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
      const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
      const open = () => {
        clearTimeout(autoTimer);
        if (!pop.hidden) return;
        lastFocus = document.activeElement;
        pop.hidden = false;
        document.documentElement.classList.add("cp-lock");
        requestAnimationFrame(() => requestAnimationFrame(() => pop.classList.add("open")));
        setTimeout(() => { const f = $("#cp-first", pop); if (f && finePointer) f.focus(); }, 350);
      };
      const close = () => {
        if (pop.hidden) return;
        set("cp-seen", String(Date.now()));
        pop.classList.remove("open");
        document.documentElement.classList.remove("cp-lock");
        setTimeout(() => { pop.hidden = true; }, 350);
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      };
      $$("[data-cp-close]", pop).forEach((b) => b.addEventListener("click", close));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
      $$('.nav-cta, [data-popup="call"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(); }));
      $("#cp-service", pop).addEventListener("change", (e) => e.target.closest(".field").classList.remove("err"));

      setupForm({
        form,
        fields: [
          { id: "#cp-first", test: isName },
          { id: "#cp-email", test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) },
          { id: "#cp-phone", test: isPhone },
          { id: "#cp-service", test: (v) => v.length > 0 },
        ],
        done: "#callDone",
        nameOut: "#cdName",
        message: (v) => [
          "Hi Anokha Academy! I'm " + v("name") + (v("lastName") ? " " + v("lastName") : "") + (v("company") ? " from " + v("company") : "") + ".",
          "I want to book a free strategy call for: " + v("service"),
          "Email: " + v("email"),
          "My number: " + v("phone"),
        ].join("\n"),
      });
      // runs after setupForm's handler: once a request is sent, never auto-open again on this device
      form.addEventListener("submit", () => {
        if ($("#callDone", pop).classList.contains("show")) { set("cp-done", "1"); setTimeout(close, 3500); }
      });

      if (!get("cp-done") && !(Date.now() - Number(get("cp-seen") || 0) < 864e5)) autoTimer = setTimeout(open, 8000);
    })();

    /* ---------- video cards: data-video = YouTube link or a video file (/media/….mp4) ---------- */
    const ytId = (u) => {
      const m = String(u).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
      return m ? m[1] : null;
    };
    $$("[data-video]").forEach((card) => {
      const url = (card.dataset.video || "").trim();
      const frame = $(".op-vid-frame", card) || card;
      if (!url) return;
      const id = ytId(url);
      const isFile = /\.(mp4|webm|mov)(\?|$)/i.test(url);
      if (!id && !isFile) return;
      card.classList.add("has-video");
      if (id) frame.style.backgroundImage = `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`;
      frame.setAttribute("role", "button");
      frame.setAttribute("tabindex", "0");
      frame.setAttribute("aria-label", "Play video");
      const play = () => {
        if (frame.dataset.playing) return;
        frame.dataset.playing = "1";
        let el;
        if (id) {
          el = document.createElement("iframe");
          el.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
          el.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
          el.allowFullscreen = true;
          el.title = ($("h3", card) || {}).textContent || "Video";
        } else {
          el = document.createElement("video");
          el.src = url; el.controls = true; el.autoplay = true; el.playsInline = true;
        }
        frame.appendChild(el);
      };
      frame.addEventListener("click", play);
      frame.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } });
    });

    /* ---------- academy: classroom seats filling up ---------- */
    const seats = $$(".seats-grid i");
    if (seats.length) {
      const order = seats.map((_, i) => i).sort(() => Math.random() - 0.5);
      const fill = (n) => seats.forEach((s, i) => s.classList.toggle("on", order.indexOf(i) < n));
      if (reduceMotion) fill(11);
      else {
        let n = 0, timer = null;
        const step = () => { n = n >= seats.length ? 0 : n + 1; fill(n); timer = setTimeout(step, n === seats.length ? 2200 : 260); };
        new IntersectionObserver(([e]) => {
          if (e.isIntersecting && !timer) step();
          else if (!e.isIntersecting && timer) { clearTimeout(timer); timer = null; }
        }).observe($(".classroom"));
      }
    }
  })();
}
