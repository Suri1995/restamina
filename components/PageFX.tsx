"use client";
import { useEffect } from "react";
import { selectMethod } from "@/lib/fx";

const $ = (s: string) => document.querySelector<HTMLElement>(s);
const $$ = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));
const clamp = (v: number) => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0);

/**
 * Progressive-enhancement layer: scroll/pointer effects that act on the DOM.
 * Everything registered here is cleaned up on unmount (safe with React Strict Mode).
 * React-owned widgets (Methods, Tracker, Quiz, ...) keep their state in their own components.
 */
export default function PageFX() {
  useEffect(() => {
    const off: (() => void)[] = [];
    const on = (t: EventTarget, e: string, f: (ev: any) => void, o?: AddEventListenerOptions) => {
      t.addEventListener(e, f, o);
      off.push(() => t.removeEventListener(e, f, o));
    };
    const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const root = document.documentElement;
    try { const v = localStorage.getItem("th"); if (v) root.dataset.theme = v; } catch {}

    // Preloader: counter, then curtain wipe
    const pn = $("#pn"), t0 = performance.now();
    let raf = 0;
    const count = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100);
      if (pn) pn.textContent = String(Math.round(k * 100));
      if (k < 1) raf = requestAnimationFrame(count);
    };
    raf = requestAnimationFrame(count);
    const hide = setTimeout(() => $("#pre")?.classList.add("hide"), 1300);
    off.push(() => { cancelAnimationFrame(raf); clearTimeout(hide); });

    // Split headline / section titles into animated words
    const h1 = $(".hero h1");
    if (h1 && !h1.dataset.split) {
      h1.dataset.split = "1";
      h1.innerHTML = (h1.textContent || "").split(" ")
        .map((w, i) => `<span class="wd${w === "intention." ? " it" : ""}" style="animation-delay:${i * 0.14 + 1.1}s">${w}</span>`).join(" ");
    }
    $$("h2").forEach((h) => {
      if (h.dataset.split) return;
      h.dataset.split = "1";
      let n = 0;
      h.innerHTML = h.innerHTML.replace(/(<[^>]+>)|([^<\s]+)/g, (_m, t, w) => t || `<span class="hw" style="--i:${n++ % 8}">${w}</span>`);
    });

    // Scroll reveal
    $$("h2,.t,.f,.two>div,details,.hud,.st,.wc,.bt").forEach((e) => e.classList.add("rv"));
    const io = new IntersectionObserver((es) => es.forEach((x) => {
      if (!x.isIntersecting) return;
      const t = x.target as HTMLElement;
      t.style.transitionDelay = `${(Array.prototype.indexOf.call(t.parentNode!.children, t) % 4) * 90}ms`;
      t.classList.add("in");
      io.unobserve(t);
      if (t.hasAttribute("data-tilt")) setTimeout(() => { t.classList.remove("rv", "in"); t.style.transitionDelay = ""; }, 1500);
    }), { threshold: 0.15 });
    $$(".rv").forEach((e) => io.observe(e));
    off.push(() => io.disconnect());

    // Chart / bar / donut draw-in
    const io2 = new IntersectionObserver((es) => es.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add("in"); io2.unobserve(x.target); }
    }), { threshold: 0.3 });
    $$(".cr,.cv,.dn").forEach((e) => io2.observe(e));
    off.push(() => io2.disconnect());

    // Count-up numbers
    const co = new IntersectionObserver((es) => es.forEach((x) => {
      if (!x.isIntersecting) return;
      co.unobserve(x.target);
      const el = x.target as HTMLElement, n = +(el.dataset.n || 0), s = performance.now();
      const u = (t: number) => {
        const k = Math.min(1, (t - s) / 1600);
        el.textContent = String(Math.round(n * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(u);
      };
      requestAnimationFrame(u);
    }), { threshold: 0.6 });
    $$("[data-n]").forEach((e) => co.observe(e));
    off.push(() => co.disconnect());

    // Scroll spy for nav, rail and dock
    const spy = new IntersectionObserver((es) => es.forEach((x) => {
      if (x.isIntersecting) $$("nav div a,#rail a,#dock a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + x.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("section[id]").forEach((s) => spy.observe(s));
    off.push(() => spy.disconnect());

    // Scroll-linked effects
    const nav = $("nav"), pg = $("#pg"), hc = $(".hc"), par = $("#par"), bimg = $("#bimg"), out = $("#outT"), outBox = $(".out");
    const topB = $("#top"), sk = $("#body"), hz = $(".hzs"), day = $(".day"), rh = $("#rh"), rf = $("#rf"), hzi = $("#hzi");
    const SG = $$(".sg"), SC = ["#183629", "#1b3a39", "#2b3a26", "#33291a"], mqs = $$(".mq span");
    let ly = 0, lv = 0;
    const onScroll = () => {
      const y = scrollY, ih = innerHeight;
      if (pg) pg.style.transform = `scaleX(${y / (root.scrollHeight - ih || 1)})`;
      if (nav) nav.style.transform = y > ly && y > 300 ? "translateY(-160%)" : "";
      ly = y;
      topB?.classList.toggle("show", y > 900);
      if (sk) {
        const p = clamp(-sk.getBoundingClientRect().top / (sk.offsetHeight - ih || 1)), h = p * 24, i = h < 4 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3;
        if (rh) rh.textContent = String(Math.round(h));
        if (rf) rf.style.strokeDashoffset = String(100 - p * 100);
        SG.forEach((s, j) => s.classList.toggle("on", j === i));
        if (!rm) sk.style.background = SC[i];
      }
      if (rm) return;
      const k = Math.max(-8, Math.min(8, (y - lv) * 0.12));
      lv = y;
      mqs.forEach((e) => e.style.setProperty("--sk", k + "deg"));
      if (hc && y < 900) { hc.style.transform = `translateY(${y * 0.22}px) scale(${1 - y / 4000})`; hc.style.opacity = String(Math.max(0, 1 - y / 650)); }
      if (out && outBox) out.style.transform = `translateX(${outBox.getBoundingClientRect().top * 0.45}px)`;
      if (bimg) {
        const r = bimg.parentElement!.getBoundingClientRect(), p = clamp((ih - r.top) / (ih * 0.85));
        bimg.style.clipPath = `inset(${(1 - p) * 14}% ${(1 - p) * 9}% round ${(1 - p) * 48}px)`;
        if (par) par.style.transform = `translateY(${bimg.getBoundingClientRect().top * -0.1}px) scale(1.12)`;
      }
      if (hz && day) {
        const p = clamp(-hz.getBoundingClientRect().top / (hz.offsetHeight - ih || 1)), pa = day.parentElement!;
        const cw = pa.clientWidth - 2 * parseFloat(getComputedStyle(pa).paddingLeft);
        day.style.transform = `translateX(${-Math.max(0, day.scrollWidth - cw) * p}px)`;
        if (hzi) hzi.style.width = p * 100 + "%";
      }
    };
    on(window, "scroll", onScroll, { passive: true });
    onScroll();

    // Pointer effects (delegated): tilt, spotlight, magnetic buttons, cursor ring, hero parallax
    let tilt: HTMLElement | null = null, mag: HTMLElement | null = null, big = false;
    let tx = 0, ty = 0, rx = 0, ry = 0;
    const ring = $("#ring"), glow = $("#glow"), hero = $(".hero"), arch = $(".arch img");
    const LAB: [string, string][] = [[".t,.cr", "Open"], [".fc", "Flip"], [".mtab", "Pick"]];
    on(document, "pointermove", (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (ring) ring.style.opacity = "1";
      if (glow) glow.style.transform = `translate(${tx - 200}px,${ty - 200}px)`;
      const t = e.target as Element;
      const tl = t.closest<HTMLElement>("[data-tilt]");
      if (tilt && tilt !== tl) tilt.style.transform = "";
      tilt = tl;
      if (tl && !rm) {
        const r = tl.getBoundingClientRect();
        tl.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 14}deg) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 14}deg)`;
      }
      const sp = t.closest<HTMLElement>(".t,.m");
      if (sp) { const r = sp.getBoundingClientRect(); sp.style.setProperty("--x", e.clientX - r.left + "px"); sp.style.setProperty("--y", e.clientY - r.top + "px"); }
      const bt = t.closest<HTMLElement>(".btn");
      if (mag && mag !== bt) mag.style.transform = "";
      mag = bt;
      if (bt) { const r = bt.getBoundingClientRect(); bt.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`; }
      if (hero && arch && hero.contains(t)) {
        const r = hero.getBoundingClientRect();
        arch.style.translate = `${-((e.clientX - r.left) / r.width - 0.5) * 24}px ${-((e.clientY - r.top) / r.height - 0.5) * 24}px`;
      }
      if (ring) {
        const lab = LAB.find(([s]) => t.closest(s));
        ring.textContent = lab ? lab[1] : "";
        ring.classList.toggle("lab", !!lab);
        big = !!t.closest("a,button,summary,input,select,[data-tilt]");
        ring.classList.toggle("big", big);
      }
    });
    let rr = 0;
    const loop = () => {
      rr = requestAnimationFrame(loop);
      rx += (tx - rx) * 0.15; ry += (ty - ry) * 0.15;
      if (ring) ring.style.transform = `translate(${rx - 18}px,${ry - 18}px)${big ? " scale(1.7)" : ""}`;
    };
    loop();
    off.push(() => cancelAnimationFrame(rr));

    // Delegated clicks: type cards, theme toggle, search button
    on(document, "click", (e: MouseEvent) => {
      const t = e.target as Element;
      const card = t.closest("#types .t");
      if (card) { selectMethod(Array.from(card.parentElement!.children).indexOf(card)); return; }
      if (t.closest("#th")) {
        const cur = root.dataset.theme || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
        const v = cur === "dark" ? "light" : "dark";
        root.dataset.theme = v;
        try { localStorage.setItem("th", v); } catch {}
      }
      if (t.closest("#sb")) window.dispatchEvent(new Event("open-palette"));
    });
    on(document, "keydown", (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "Enter" && t.matches("#types .t")) t.click();
    });

    // Hero particle network
    const cv = $("#fx") as HTMLCanvasElement | null;
    if (cv && !rm) {
      const cx = cv.getContext("2d")!;
      type Dot = { x: number; y: number; vx: number; vy: number };
      let W = 0, H = 0, N: Dot[] = [];
      const M = { x: -999, y: -999 };
      const rs = () => {
        const r = cv.parentElement!.getBoundingClientRect();
        W = cv.width = r.width; H = cv.height = r.height;
        N = Array.from({ length: Math.min(60, (W / 18) | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 }));
      };
      rs();
      on(window, "resize", rs);
      on(cv.parentElement!, "pointermove", (e: PointerEvent) => { const r = cv.getBoundingClientRect(); M.x = e.clientX - r.left; M.y = e.clientY - r.top; });
      let id = 0;
      const f = () => {
        id = requestAnimationFrame(f);
        if (scrollY > H) return;
        cx.clearRect(0, 0, W, H);
        N.forEach((p, i) => {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
          const dx = M.x - p.x, dy = M.y - p.y;
          if (Math.hypot(dx, dy) < 140) { p.x += dx * 0.01; p.y += dy * 0.01; }
          cx.fillStyle = "rgba(233,178,76,.8)";
          cx.beginPath(); cx.arc(p.x, p.y, 1.6, 0, 6.3); cx.fill();
          for (let j = i + 1; j < N.length; j++) {
            const q = N[j], d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < 110) { cx.strokeStyle = `rgba(185,205,176,${0.25 * (1 - d / 110)})`; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); }
          }
        });
      };
      f();
      off.push(() => cancelAnimationFrame(id));
    }

    return () => off.forEach((f) => f());
  }, []);
  return null;
}
