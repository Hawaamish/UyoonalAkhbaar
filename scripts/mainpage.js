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
    // 👋 Welcome greeting
    const userName = localStorage.getItem("userName") || localStorage.getItem("user");
    const badge = document.getElementById("welcomeBadge");
    if (userName && badge) {
        badge.textContent = "اهلًا وسهلًا " + userName;
        badge.style.display = "block";
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    /* ---------- 1. Light that follows the cursor (drifts on its own when idle) ---------- */
    let tx = innerWidth / 2, ty = innerHeight * 0.3, x = tx, y = ty, lastMove = 0;
    const move = (e) => {
        const p = e.touches ? e.touches[0] : e;
        tx = p.clientX; ty = p.clientY; lastMove = performance.now();
    };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("touchmove", move, { passive: true });

    function light(t) {
        if (t - lastMove > 3000) {              // idle: slow figure-eight drift
            tx = innerWidth  * (0.5 + 0.3 * Math.sin(t / 3200));
            ty = innerHeight * (0.4 + 0.25 * Math.sin(t / 2100));
        }
        x += (tx - x) * 0.06; y += (ty - y) * 0.06;
        root.style.setProperty("--lx", x + "px");
        root.style.setProperty("--ly", y + "px");
        if (!reduce) requestAnimationFrame(light);
    }
    if (!reduce) requestAnimationFrame(light);

    /* ---------- 2. Floating gold dust ---------- */
    const canvas = document.querySelector(".fx-dust");
    if (canvas && !reduce) {
        const ctx = canvas.getContext("2d");
        let w, h, motes = [];
        const size = () => {
            const d = Math.min(devicePixelRatio || 1, 2);
            w = canvas.width = innerWidth * d; h = canvas.height = innerHeight * d;
            ctx.setTransform(d, 0, 0, d, 0, 0); w /= d; h /= d;
        };
        const mote = (anywhere) => ({
            x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10,
            r: Math.random() * 1.8 + 0.6, v: Math.random() * 0.35 + 0.12,
            s: Math.random() * Math.PI * 2, a: Math.random() * 0.5 + 0.25
        });
        size();
        motes = Array.from({ length: innerWidth < 600 ? 22 : 45 }, () => mote(true));
        addEventListener("resize", size);

        (function draw(t) {
            ctx.clearRect(0, 0, w, h);
            for (const m of motes) {
                m.y -= m.v; m.x += Math.sin(t / 1800 + m.s) * 0.25;
                if (m.y < -10) Object.assign(m, mote(false));
                const tw = m.a * (0.6 + 0.4 * Math.sin(t / 700 + m.s));
                const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 5);
                g.addColorStop(0, `rgba(255,226,140,${tw})`);
                g.addColorStop(1, "rgba(255,226,140,0)");
                ctx.fillStyle = g;
                ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 5, 0, 6.283); ctx.fill();
            }
            if (!document.hidden) requestAnimationFrame(draw);
            else document.addEventListener("visibilitychange", () => requestAnimationFrame(draw), { once: true });
        })(0);
    }

    /* ---------- 3. 3D tilt + cursor glow on plaques ---------- */
    document.querySelectorAll(".plaque").forEach((card) => {
        if (!reduce) {
            card.addEventListener("pointermove", (e) => {
                if (e.pointerType === "touch") return;
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
                card.style.setProperty("--ry", ((px - 0.5) * 14) + "deg");
                card.style.setProperty("--rx", ((0.5 - py) * 12) + "deg");
                card.style.setProperty("--mx", (px * 100) + "%");
                card.style.setProperty("--my", (py * 100) + "%");
            });
            card.addEventListener("pointerleave", () => {
                card.style.setProperty("--rx", "0deg");
                card.style.setProperty("--ry", "0deg");
            });
        }
    });

    /* ---------- 4. Page-turn transition on click ---------- */
    const turn = document.createElement("div");
    turn.className = "page-turn";
    turn.innerHTML = '<div class="page-turn__leaf"></div>';
    document.body.appendChild(turn);

    document.querySelectorAll(".plaque").forEach((card) => {
        card.addEventListener("click", (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // allow new-tab opens
            e.preventDefault();
            const href = card.href;
            if (reduce) { location.href = href; return; }
            turn.classList.add("is-turning");
            setTimeout(() => (location.href = href), 700);
        });
    });

    // Coming back with the browser's back button: reset the leaf
    addEventListener("pageshow", (e) => { if (e.persisted) turn.classList.remove("is-turning"); });
});