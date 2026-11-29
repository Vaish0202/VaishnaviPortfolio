(() => {
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), D);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const hasGsap = !!window.gsap;
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* =========================================================
     RENDER CONTENT
  ========================================================= */
  $$("[data-bind]").forEach((el) => (el.textContent = get(el.dataset.bind)));
  $$("[data-href]").forEach((el) => (el.href = get(el.dataset.href)));
  $$("[data-src]").forEach((el) => (el.src = get(el.dataset.src)));
  $("#year").textContent = new Date().getFullYear();
  $("#mail-link").href = `mailto:${D.email}?subject=${encodeURIComponent("AI engineer role")}`;

  // hero name split into letters for the intro animation
  const nameEl = $(".hero__name");
  nameEl.setAttribute("aria-label", D.name);
  nameEl.innerHTML = D.name.split(" ").map((w) =>
    `<span class="word" aria-hidden="true">${[...w].map((c) => `<span class="ch">${esc(c)}</span>`).join("")}</span>`).join(" ");

  // orbit chips
  const orbit = $("#orbit");
  orbit.innerHTML = D.orbit.map((t, i) => {
    const a = (i / D.orbit.length) * 360;
    return `<span class="orbit__chip" style="--a:${a}deg"><span>${esc(t)}</span></span>`;
  }).join("");

  // marquee (doubled for a seamless loop)
  const mq = D.marquee.map((t) => `<span>${esc(t)}</span>`).join("");
  $("#marquee").innerHTML = mq + mq;

  // stats
  $("#stats").innerHTML = D.stats.map((s) => `
    <div><dt>${esc(s.label)}</dt>
    <dd data-to="${s.value}" data-dec="${s.decimals || 0}" data-suf="${esc(s.suffix || "")}">${s.value.toFixed(s.decimals || 0)}${esc(s.suffix || "")}</dd></div>`).join("");

  // about
  $("#about-paras").innerHTML = D.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#facts").innerHTML = D.about.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join("");
  $("#caps").innerHTML = D.capabilities.map((c) => `
    <article class="cap spot"><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p>
    <ul class="tags">${c.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></article>`).join("");

  // experience
  $("#experience").innerHTML = D.experience.map((e) => `
    <li class="job reveal">
      <span class="job__node" aria-hidden="true"></span>
      <p class="job__meta">${esc(e.dates)}</p>
      <h3>${esc(e.role)}</h3>
      <p class="job__org">${esc(e.org)}</p>
      <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </li>`).join("");

  // projects + filter
  const tags = ["All", ...new Set(D.projects.flatMap((p) => p.tags))];
  const filters = $("#filters");
  filters.innerHTML = tags.map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-tag="${esc(t)}">${esc(t)}</button>`).join("");
  $("#project-list").innerHTML = D.projects.map((p) => `
    <article class="project spot" data-tags="${esc(p.tags.join(","))}">
      <p class="project__context">${esc(p.context)}</p>
      <h3>${esc(p.title)}</h3>
      <p class="project__summary">${esc(p.summary)}</p>
      ${p.pipeline ? `<ol class="pipe" aria-label="Pipeline">${p.pipeline.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}
      <ul class="project__points">${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <ul class="tags">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <p class="project__links">
        ${(p.links || []).map((l) => `<a class="link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}
        ${p.run ? `<a class="link" href="#agents" data-run="${esc(p.id)}">Watch it run</a>` : ""}
      </p>
    </article>`).join("");
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("button", filters).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const tag = b.dataset.tag;
    const cards = $$(".project");
    cards.forEach((card) => (card.hidden = tag !== "All" && !card.dataset.tags.split(",").includes(tag)));
    if (hasGsap && !reduceMotion) gsap.fromTo(cards.filter((c) => !c.hidden), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4, stagger: .06, ease: "power2.out" });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  // research
  const lastName = D.name.split(" ").slice(-1)[0];
  $("#research-list").innerHTML = D.research.map((r, i) => `
    <article class="paper reveal">
      <p class="paper__meta">${esc(r.venue)}<br>${esc(r.date)}</p>
      <div>
        <h3><a href="https://doi.org/${esc(r.doi)}" target="_blank" rel="noopener">${esc(r.title)}</a></h3>
        <p>${esc(r.finding)}</p>
        <p class="paper__actions">
          <a class="link" href="https://doi.org/${esc(r.doi)}" target="_blank" rel="noopener">Read the paper ↗</a>
          <button class="link" type="button" data-cite="${i}">Copy citation</button>
          <span class="doi">doi:${esc(r.doi)}</span>
        </p>
      </div>
    </article>`).join("");
  $("#research-list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cite]");
    if (!b) return;
    const r = D.research[+b.dataset.cite];
    copy(`${lastName}, ${D.name[0]}. (${r.date.match(/\d{4}/)[0]}). ${r.title}. Zenodo. https://doi.org/${r.doi}`, "Citation copied");
  });

  // skills
  $("#skills-list").innerHTML = D.skills.map((g) => `
    <div class="skill reveal"><h3>${esc(g.group)}</h3><ul class="tags">${g.items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("");

  // certifications
  $("#cert-list").innerHTML = D.certifications.map((c) => `
    <li class="cert spot" data-issuer="${esc(c.issuer.toLowerCase())}">
      ${c.img ? `<img src="${esc(c.img)}" alt="" loading="lazy" />` : `<span class="cert__seal" aria-hidden="true"><b>${esc(c.short || "")}</b></span>`}
      <div><strong>${esc(c.name)}</strong><span>${esc(c.issuer)} · ${esc(c.year)}</span>
      ${c.href ? `<a class="link" href="${esc(c.href)}" target="_blank" rel="noopener">Verify ↗</a>` : ""}</div>
    </li>`).join("");
  $("#badge-list").innerHTML = D.badges.map((b) => `
    <li class="badge"><a href="${esc(b.href)}" target="_blank" rel="noopener">
      <img src="${esc(b.img)}" alt="" loading="lazy" /><span>${esc(b.name)} ↗</span></a></li>`).join("");

  // education + hobbies
  const ed = D.education;
  $("#edu").innerHTML = `
    <img src="${esc(ed.img)}" alt="MIT Academy of Engineering campus" loading="lazy" />
    <h3>${esc(ed.degree)}</h3><p class="edu__school">${esc(ed.school)} · ${esc(ed.dates)}</p>
    <ul class="edu__notes">${ed.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
    <ul class="edu__earlier">${ed.earlier.map((s) => `<li><span>${esc(s.name)}</span><b>${esc(s.result)}</b></li>`).join("")}</ul>`;
  $("#hobbies").innerHTML = D.hobbies.map((h) => `
    <li class="hobby reveal"><img src="${esc(h.img)}" alt="" loading="lazy" /><span>${esc(h.name)}</span></li>`).join("");

  /* =========================================================
     SMALL INTERACTIONS
  ========================================================= */
  const toast = $(".toast");
  let toastTimer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2200);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); say(msg); }
    catch { say("Couldn't copy. Select the text and copy it manually."); }
  }
  $("#copy-email").addEventListener("click", () => copy(D.email, "Email copied"));

  // theme
  $(".theme").addEventListener("click", () => {
    const cur = document.documentElement.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  });

  // mobile menu
  const menuBtn = $(".nav__menu");
  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    $(".nav").classList.toggle("is-open", !open);
  });
  $$(".nav__links a").forEach((a) => a.addEventListener("click", () => {
    menuBtn.setAttribute("aria-expanded", "false");
    $(".nav").classList.remove("is-open");
  }));

  // scroll progress, nav shadow, active section
  const bar = $(".progress");
  const nav = $(".nav");
  addEventListener("scroll", () => {
    const h = document.documentElement;
    bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
    nav.classList.toggle("is-scrolled", h.scrollTop > 10);
  }, { passive: true });
  const navMap = new Map($$(".nav__links a").map((a) => [a.getAttribute("href").slice(1), a]));
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && navMap.has(e.target.id)) {
        navMap.forEach((a) => a.removeAttribute("aria-current"));
        navMap.get(e.target.id).setAttribute("aria-current", "true");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => sectionObserver.observe(s));

  // spotlight that follows the pointer on cards
  if (finePointer) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }

  // typed role
  (function typeRoles() {
    const el = $("#role");
    if (reduceMotion) { el.textContent = D.roles[0]; return; }
    let i = 0, j = 0, del = false;
    (function tick() {
      const word = D.roles[i];
      el.textContent = word.slice(0, j);
      if (!del && j === word.length) { del = true; return setTimeout(tick, 1800); }
      if (del && j === 0) { del = false; i = (i + 1) % D.roles.length; }
      j += del ? -1 : 1;
      setTimeout(tick, del ? 28 : 55);
    })();
  })();

  /* =========================================================
     POINTER: Shery mouse follower + magnets (from the original site)
  ========================================================= */
  if (finePointer && !reduceMotion) {
    if (window.Shery && hasGsap) {
      try {
        Shery.mouseFollower({ skew: true, ease: "cubic-bezier(0.23, 1, 0.320, 1)", duration: 0.6 });
        Shery.makeMagnet(".magnet", { ease: "cubic-bezier(0.23, 1, 0.320, 1)", duration: 0.8 });
      } catch { fallbackPointer(); }
    } else {
      fallbackPointer();
    }
  }
  function fallbackPointer() {
    const dot = document.createElement("div");
    dot.className = "cursor";
    document.body.appendChild(dot);
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; });
    document.addEventListener("pointerover", (e) => dot.classList.toggle("is-big", !!e.target.closest("a,button,input,.spot")));
    (function loop() {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      dot.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    })();
  }

  /* =========================================================
     HERO: neural-network canvas that reacts to the pointer
  ========================================================= */
  (function net() {
    const canvas = $(".hero__net");
    const ctx = canvas.getContext("2d");
    const hero = $(".hero");
    let W, H, dpr, nodes = [], mouse = { x: -999, y: -999 }, running = true, raf;
    function colors() {
      const cs = getComputedStyle(document.documentElement);
      return { node: cs.getPropertyValue("--net-node").trim(), line: cs.getPropertyValue("--net-line").trim(), hot: cs.getPropertyValue("--accent").trim() };
    }
    let C = colors();
    new MutationObserver(() => (C = colors())).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (W * H) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        r: Math.random() * 1.6 + .8,
      }));
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      const LINK = 120;
      for (const n of nodes) {
        if (!reduceMotion) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0 || n.x > W) n.vx *= -1;
          if (n.y < 0 || n.y > H) n.vy *= -1;
          const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy);
          if (d < 160) { n.x += dx * 0.006; n.y += dy * 0.006; }
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.globalAlpha = 1 - d / LINK;
            ctx.strokeStyle = C.line; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 170) {
          ctx.globalAlpha = 1 - md / 170;
          ctx.strokeStyle = C.hot; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = md < 170 ? C.hot : C.node;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      if (running && !reduceMotion) raf = requestAnimationFrame(frame);
    }
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      if (reduceMotion) frame();
    });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
    new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) frame();
    }).observe(hero);
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { resize(); frame(); }, 150); });
    resize(); frame();
  })();

  // hero photo tilt toward the pointer
  if (finePointer && !reduceMotion) {
    const vis = $(".hero__visual");
    $(".hero").addEventListener("pointermove", (e) => {
      const r = vis.getBoundingClientRect();
      const rx = ((e.clientY - (r.top + r.height / 2)) / r.height) * -8;
      const ry = ((e.clientX - (r.left + r.width / 2)) / r.width) * 8;
      vis.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    $(".hero").addEventListener("pointerleave", () => (vis.style.transform = ""));
  }

  /* =========================================================
     LIVE AGENT TRACE
  ========================================================= */
  const runnable = D.projects.filter((p) => p.run);
  const tabs = $("#agent-tabs");
  tabs.innerHTML = runnable.map((p, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-id="${esc(p.id)}">${esc(p.short)}</button>`).join("");
  const stepsEl = $("#trace-steps"), footEl = $("#trace-foot"), graphEl = $("#graph");
  let runToken = 0, current = runnable[0], autoCycle = true, cycleTimer;

  function play(project) {
    current = project;
    const token = ++runToken;
    clearTimeout(cycleTimer);
    $$("button", tabs).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.id === project.id)));
    $("#trace-title").textContent = project.title;
    const run = project.run.map(([step, detail, t, state]) => ({ step, detail, t, state }));
    stepsEl.innerHTML = run.map((r) => `
      <li class="step" data-state="queued"><span class="step__icon" aria-hidden="true"></span>
      <span class="step__name">${esc(r.step)}</span><span class="step__detail">${esc(r.detail)}</span>
      <span class="step__time">${r.t == null ? "" : r.t < 0.01 ? "<1ms" : r.t.toFixed(1) + "s"}</span></li>`).join("");
    graphEl.innerHTML = run.map((r) => `<li data-state="queued"><span>${esc(r.step.replace(/_/g, " "))}</span></li>`).join("");
    footEl.textContent = "";
    const items = $$(".step", stepsEl), nodes = $$("li", graphEl);
    const healed = run.filter((r) => r.state === "heal").length;
    const total = run.reduce((a, r) => a + (r.t || 0), 0);
    const finish = () => {
      footEl.textContent = `${run.length} steps · ${total.toFixed(1)}s${healed ? ` · ${healed} failure self-healed` : ""} · paused for human review`;
      if (autoCycle && !reduceMotion) {
        cycleTimer = setTimeout(() => {
          const next = runnable[(runnable.indexOf(project) + 1) % runnable.length];
          play(next);
        }, 5000);
      }
    };
    const set = (k, s) => {
      items[k].dataset.state = s; nodes[k].dataset.state = s;
      if (s === "running" && graphEl.scrollWidth > graphEl.clientWidth) graphEl.scrollTo({ left: nodes[k].offsetLeft - 40, behavior: "smooth" });
    };
    if (reduceMotion) { run.forEach((r, k) => set(k, r.state || "pass")); return finish(); }
    let k = 0;
    (function next() {
      if (token !== runToken) return;
      if (k > 0) set(k - 1, run[k - 1].state || "pass");
      if (k === items.length) return finish();
      set(k, "running");
      k++;
      setTimeout(next, run[k - 1].state === "fail" ? 1000 : 560);
    })();
  }
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    autoCycle = false;
    play(runnable.find((p) => p.id === b.dataset.id));
  });
  $(".trace__replay").addEventListener("click", () => { autoCycle = false; play(current); });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-run]");
    if (!a) return;
    autoCycle = false;
    play(runnable.find((p) => p.id === a.dataset.run));
  });
  // start when the section scrolls into view
  let started = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !started) { started = true; play(current); }
  }, { threshold: 0.3 }).observe($("#agents"));

  /* =========================================================
     GSAP: intro + scroll-linked motion
  ========================================================= */
  function countUp(el) {
    const to = +el.dataset.to, dec = +el.dataset.dec, suf = el.dataset.suf;
    if (!hasGsap || reduceMotion) return;
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.6, ease: "power3.out", onUpdate: () => (el.textContent = o.v.toFixed(dec) + suf) });
  }

  if (hasGsap && !reduceMotion) {
    // hero intro
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero__name .ch", { yPercent: 110, opacity: 0, duration: .8, stagger: .035 })
      .from(".status, .hero__role, .hero__intro", { y: 18, opacity: 0, duration: .6, stagger: .08 }, "-=.45")
      .from(".hero__cta > *, .socials li", { y: 14, opacity: 0, duration: .5, stagger: .06 }, "-=.35")
      .from(".hero__photo", { scale: .85, opacity: 0, duration: 1 }, .15)
      .from(".orbit__chip", { opacity: 0, scale: .4, duration: .5, stagger: .05 }, .6);

    if (window.ScrollTrigger) {
      // section reveals
      gsap.set(".reveal", { opacity: 0 });
      ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: .7, stagger: .08, ease: "power2.out", overwrite: true }),
      });

      gsap.set(".cap, .project, .cert, .badge", { opacity: 0 });
      ScrollTrigger.batch(".cap, .project, .cert, .badge", {
        start: "top 90%",
        once: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 30, scale: .98 }, { opacity: 1, y: 0, scale: 1, duration: .6, stagger: .08, ease: "power2.out" }),
      });

      // pipeline chips light up one after another
      $$(".pipe").forEach((pipe) => {
        gsap.from($$("li", pipe), {
          scrollTrigger: { trigger: pipe, start: "top 85%", once: true },
          opacity: 0, x: -10, duration: .35, stagger: .09, ease: "power2.out",
        });
      });

      // timeline line draws as you scroll
      gsap.fromTo(".timeline-line", { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: ".timeline-wrap", start: "top 75%", end: "bottom 60%", scrub: true },
      });

      // stats count up
      $$("#stats dd").forEach((el) => ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => countUp(el) }));

      // about photo parallax
      gsap.to(".about__photo img", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".about", scrub: true } });

      // marquee speeds up with scroll velocity
      const track = $("#marquee");
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = Math.min(Math.abs(self.getVelocity()) / 1000, 3);
          track.style.animationDuration = `${40 / (1 + v)}s`;
        },
      });

      // contact headline
      gsap.from(".contact__title", { scrollTrigger: { trigger: ".contact", start: "top 80%" }, y: 40, opacity: 0, duration: .9, ease: "power3.out" });
    }
  }

  /* =========================================================
     LIVE GITHUB REPOS
  ========================================================= */
  (async function repos() {
    const list = $("#repo-list");
    try {
      const res = await fetch(`https://api.github.com/users/${D.githubUser}/repos?sort=pushed&per_page=20`);
      if (!res.ok) throw new Error(res.status);
      const data = (await res.json()).filter((r) => !r.fork && r.name !== D.githubUser).slice(0, 6);
      if (!data.length) throw new Error("empty");
      const ago = (d) => {
        const days = Math.round((Date.now() - new Date(d)) / 864e5);
        return days < 1 ? "today" : days < 30 ? `${days}d ago` : days < 365 ? `${Math.round(days / 30)}mo ago` : `${Math.round(days / 365)}y ago`;
      };
      list.innerHTML = data.map((r) => `
        <li class="repo spot"><a href="${esc(r.html_url)}" target="_blank" rel="noopener">
          <strong>${esc(r.name)}</strong>
          <span class="repo__desc">${esc(r.description || "No description yet")}</span>
          <span class="repo__meta">${r.language ? `<i class="lang"></i>${esc(r.language)} · ` : ""}★ ${r.stargazers_count} · updated ${ago(r.pushed_at)}</span>
        </a></li>`).join("");
      if (hasGsap && !reduceMotion) gsap.from(".repo", { opacity: 0, y: 20, stagger: .06, duration: .5, scrollTrigger: window.ScrollTrigger ? { trigger: list, start: "top 90%" } : undefined });
    } catch {
      list.innerHTML = `<li class="repos__empty">GitHub didn't respond. <a class="link" href="${esc(D.links.github)}" target="_blank" rel="noopener">Browse repositories on GitHub ↗</a></li>`;
    }
  })();

  /* =========================================================
     ASK MY CV: BM25 retrieval in the browser
  ========================================================= */
  const chunks = [];
  const add = (source, text) => chunks.push({ source, text });
  add("Summary", D.intro);
  D.about.paragraphs.forEach((p) => add("About", p));
  D.experience.forEach((e) => e.points.forEach((p) => add(`${e.role}, ${e.org.split(",")[0]}`, p)));
  D.projects.forEach((p) => {
    add(`Project: ${p.title}`, `${p.summary} Stack: ${p.stack.join(", ")}.`);
    p.points.forEach((x) => add(`Project: ${p.title}`, x));
  });
  D.research.forEach((r) => add("Research", `${r.title}. ${r.finding}`));
  D.skills.forEach((g) => add(`Skills: ${g.group}`, g.items.join(", ") + "."));
  add("Certifications", D.certifications.map((c) => `${c.issuer} ${c.name} (${c.year})`).join("; ") + ".");
  add("Education", `${D.education.degree}, ${D.education.school}, ${D.education.dates}. ${D.education.notes.join(". ")}.`);
  add("Availability", `${D.status}. Email ${D.email}.`);

  const STOP = new Set("a an and are as at be by did do does for from has have her how i in is it its of on or she that the their this to was what when where which who with you your can about any built has know does experience".split(" "));
  const SYN = { rag: ["retrieval"], retrieval: ["rag"], llm: ["llama", "openai"], agent: ["agentic", "langgraph"], agentic: ["agent"], test: ["testing", "qa"], cloud: ["aws"], aws: ["cloud"], ml: ["xgboost", "machine"], paper: ["research", "preprint"], publish: ["research", "preprint"], heal: ["healing"], degree: ["education", "tech"] };
  const stem = (w) => w.replace(/(ing|ed|es|s)$/, "");
  const tok = (s) => s.toLowerCase().replace(/[^a-z0-9.+\s-]/g, " ").split(/[\s-]+/).filter((w) => w && !STOP.has(w)).map(stem);
  const docs = chunks.map((c) => tok(c.source + " " + c.text));
  const avgdl = docs.reduce((a, d) => a + d.length, 0) / docs.length;
  const df = {};
  docs.forEach((d) => new Set(d).forEach((w) => (df[w] = (df[w] || 0) + 1)));
  function search(q) {
    let terms = tok(q);
    terms = [...new Set(terms.concat(terms.flatMap((t) => (SYN[t] || []).map(stem))))];
    const k1 = 1.4, b = 0.75, N = docs.length;
    return docs.map((d, i) => {
      let s = 0;
      terms.forEach((t) => {
        const f = d.filter((w) => w === t).length;
        if (!f) return;
        const idf = Math.log(1 + (N - df[t] + 0.5) / (df[t] + 0.5));
        s += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.length / avgdl));
      });
      return { i, s, terms };
    }).filter((r) => r.s > 0).sort((a, z) => z.s - a.s).slice(0, 3);
  }
  const highlight = (text, terms) =>
    esc(text).replace(/[A-Za-z0-9.+]+/g, (w) => (terms.includes(stem(w.toLowerCase())) ? `<mark>${w}</mark>` : w));
  const results = $("#ask-results");
  function ask(q) {
    const hits = search(q);
    if (!hits.length) {
      results.innerHTML = `<li class="ask__none">No passage matched. Try a skill or tool name, such as LangGraph, RAG or AWS.</li>`;
      return;
    }
    const top = hits[0].s;
    results.innerHTML = hits.map((h) => `
      <li><p class="ask__source">${esc(chunks[h.i].source)}<span><i style="--w:${Math.round((h.s / top) * 100)}%"></i>${Math.round((h.s / top) * 100)}%</span></p>
      <p>${highlight(chunks[h.i].text, h.terms)}</p></li>`).join("");
    if (hasGsap && !reduceMotion) gsap.from("#ask-results li", { opacity: 0, y: 14, stagger: .08, duration: .4 });
  }
  const SUGGEST = ["Has she built self-healing agents?", "Which vector databases?", "What research has she published?", "AWS", "Does she know MCP?"];
  $("#ask-chips").innerHTML = SUGGEST.map((s) => `<button type="button">${esc(s)}</button>`).join("");
  $("#ask-chips").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $("#ask-input").value = b.textContent;
    ask(b.textContent);
  });
  $("#ask-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#ask-input").value.trim();
    if (q) ask(q);
  });
})();
