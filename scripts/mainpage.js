// mainpage.js - welcome badge, logout, and the animated book cover

//!if (!localStorage.getItem("user")) {
   // window.location.href = "../index.html";
//}

function logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("userName");
    window.location.href = "../index.html";
}

window.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const lite = root.classList.contains("lite");                       // set before first paint
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cards = document.querySelectorAll(".plaque");

    /* ---------- Welcome greeting ---------- */
    const userName = localStorage.getItem("userName") || localStorage.getItem("user");
    const badge = document.getElementById("welcomeBadge");
    if (userName && badge) {
        badge.textContent = "اهلًا وسهلًا " + userName;
        badge.style.display = "block";
    }

    /* ---------- Cursor light (desktop only; loop sleeps when the light has arrived) ---------- */
    const light = document.querySelector(".fx-light");
    if (light && finePointer && !lite) {
        const R = light.offsetWidth / 2;
        let tx = innerWidth / 2, ty = innerHeight * 0.3, x = tx, y = ty, running = false;
        const place = () => { light.style.transform = `translate3d(${x - R}px,${y - R}px,0)`; };
        const step = () => {
            x += (tx - x) * 0.12; y += (ty - y) * 0.12; place();
            if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) requestAnimationFrame(step);
            else running = false;
        };
        place();
        addEventListener("pointermove", (e) => {
            tx = e.clientX; ty = e.clientY;
            if (!running) { running = true; requestAnimationFrame(step); }
        }, { passive: true });
    }

    /* ---------- Gold dust (starts after the entrance animations, 30fps, sprite-based) ---------- */
    let stopDust = () => {};
    const canvas = document.querySelector(".fx-dust");
    if (canvas && !lite) {
        const startDust = () => {
            const ctx = canvas.getContext("2d");
            const dpr = Math.min(devicePixelRatio || 1, 1.5);
            let w = 0, h = 0, raf = 0, last = 0;

            const size = () => {
                w = innerWidth; h = innerHeight;
                canvas.width = w * dpr; canvas.height = h * dpr;
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            };
            size();
            let lastW = innerWidth;
            addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; size(); } });  // ignore mobile URL-bar resizes

            // draw the glow once, then just stamp it
            const sprite = document.createElement("canvas");
            sprite.width = sprite.height = 32;
            const sc = sprite.getContext("2d");
            const g = sc.createRadialGradient(16, 16, 0, 16, 16, 16);
            g.addColorStop(0, "rgba(255,226,140,1)"); g.addColorStop(.4, "rgba(255,226,140,.35)"); g.addColorStop(1, "rgba(255,226,140,0)");
            sc.fillStyle = g; sc.fillRect(0, 0, 32, 32);

            const make = (anywhere) => ({
                x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10,
                r: Math.random() * 5 + 3, v: Math.random() * 0.3 + 0.1,
                s: Math.random() * 6.28, a: Math.random() * 0.5 + 0.25
            });
            const motes = Array.from({ length: finePointer ? 34 : 16 }, () => make(true));

            const frame = (t) => {
                raf = requestAnimationFrame(frame);
                if (t - last < 33) return;                       // ~30fps is plenty for slow dust
                last = t;
                ctx.clearRect(0, 0, w, h);
                for (const m of motes) {
                    m.y -= m.v; m.x += Math.sin(t / 1800 + m.s) * 0.25;
                    if (m.y < -10) Object.assign(m, make(false));
                    ctx.globalAlpha = m.a * (0.6 + 0.4 * Math.sin(t / 700 + m.s));
                    ctx.drawImage(sprite, m.x - m.r, m.y - m.r, m.r * 2, m.r * 2);
                }
            };
            raf = requestAnimationFrame(frame);

            document.addEventListener("visibilitychange", () => {   // pause in background tabs
                cancelAnimationFrame(raf);
                if (!document.hidden) raf = requestAnimationFrame(frame);
            });
            stopDust = () => { cancelAnimationFrame(raf); canvas.style.display = "none"; };
        };
        const later = () => setTimeout(startDust, 1200);
        document.readyState === "complete" ? later() : addEventListener("load", later, { once: true });
    }

    /* ---------- 3D tilt + glow (mouse only, batched to one update per frame) ---------- */
    if (finePointer && !lite) {
        cards.forEach((card) => {
            let rect = null, px = 0.5, py = 0.5, raf = 0;
            const apply = () => {
                raf = 0;
                card.style.setProperty("--ry", ((px - 0.5) * 14) + "deg");
                card.style.setProperty("--rx", ((0.5 - py) * 12) + "deg");
                card.style.setProperty("--mx", (px * 100) + "%");
                card.style.setProperty("--my", (py * 100) + "%");
            };
            card.addEventListener("pointerenter", () => { rect = card.getBoundingClientRect(); });
            card.addEventListener("pointermove", (e) => {
                if (!rect) rect = card.getBoundingClientRect();
                px = (e.clientX - rect.left) / rect.width;
                py = (e.clientY - rect.top) / rect.height;
                if (!raf) raf = requestAnimationFrame(apply);
            }, { passive: true });
            card.addEventListener("pointerleave", () => {
                rect = null; px = py = 0.5;
                if (raf) { cancelAnimationFrame(raf); raf = 0; }
                card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg");
            });
        });
    }

    /* ---------- Prefetch pages so the next section opens instantly ---------- */
    const prefetched = new Set();
    const prefetch = (href) => {
        if (prefetched.has(href)) return;
        prefetched.add(href);
        const l = document.createElement("link");
        l.rel = "prefetch"; l.href = href;
        document.head.appendChild(l);
    };
    cards.forEach((c) => ["pointerenter", "touchstart", "focus"].forEach((ev) =>
        c.addEventListener(ev, () => prefetch(c.href), { passive: true, once: true })));
    const saveData = navigator.connection && navigator.connection.saveData;
    if (!saveData && "requestIdleCallback" in window) {
        requestIdleCallback(() => cards.forEach((c) => prefetch(c.href)), { timeout: 4000 });
    }

    /* ---------- Page-turn transition ---------- */
    const turn = document.createElement("div");
    turn.className = "page-turn";
    turn.innerHTML = '<div class="page-turn__leaf"></div>';
    document.body.appendChild(turn);
    const leaf = turn.firstChild;
    let leaving = false;

    cards.forEach((card) => {
        card.addEventListener("click", (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;   // allow open-in-new-tab
            e.preventDefault();
            if (leaving) return;
            leaving = true;
            const href = card.href;
            if (lite) { location.href = href; return; }
            stopDust();                                                            // free the GPU for the turn
            turn.classList.add("is-turning");
            let done = false;
            const go = () => { if (!done) { done = true; location.href = href; } };
            leaf.addEventListener("animationend", go, { once: true });
            setTimeout(go, 900);                                                   // safety net
        });
    });

    // Returning with the browser's back button: reset the leaf
    addEventListener("pageshow", (e) => {
        if (e.persisted) { turn.classList.remove("is-turning"); leaving = false; }
    });
});