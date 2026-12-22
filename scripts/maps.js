// Maps page: card grid + OpenSeadragon lightbox viewer.

const grid = document.getElementById('mainGrid');
const lightbox = document.getElementById('lightbox');
const closeBtn = document.getElementById('lightboxClose');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const rotateBtn = document.getElementById('rotateBtn');
const homeBtn = document.getElementById('homeBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const titleEl = document.getElementById('lbTitle');
const counterEl = document.getElementById('lbCounter');

const IDLE_DELAY = 3000;
const cards = Array.from(grid.querySelectorAll('.post-card'));
const items = cards.map(card => ({
    src: card.querySelector('img').getAttribute('src'),
    title: card.querySelector('h3').textContent.trim()
}));

let currentIndex = 0;
let viewer = null;
let idleTimer = null;
let lastFocused = null;
let pseudoFullscreen = false;

const toArabicDigits = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

// ---------- Viewer ----------
function createViewer(source) {
    viewer = OpenSeadragon({
        id: 'openseadragon-container',
        prefixUrl: 'https://cdnjs.cloudflare.com/ajax/libs/openseadragon/4.1.0/images/',
        tileSources: source,
        showNavigationControl: false,
        showNavigator: true,
        navigatorPosition: 'BOTTOM_LEFT',
        navigatorSizeRatio: 0.18,
        navigatorAutoFade: true,
        navigatorBackground: 'rgba(20,18,16,0.6)',
        navigatorBorderColor: 'rgba(255,255,255,0.5)',
        navigatorDisplayRegionColor: '#d4b49c',
        maxZoomPixelRatio: 6,
        minZoomLevel: 0.5,
        visibilityRatio: 0.5,
        constrainDuringPan: true,
        animationTime: 1.1,
        springStiffness: 7,
        zoomPerClick: 2,
        zoomPerScroll: 1.25,
        imageLoaderLimit: 4,
        gestureSettingsMouse: { clickToZoom: false, dblClickToZoom: true },
        gestureSettingsTouch: { pinchRotate: false, flickEnabled: true }
    });

    viewer.addHandler('open', () => setLoading(false));
    viewer.addHandler('open-failed', () => {
        setLoading(false);
        lightbox.classList.add('has-error');
    });
    // Arrow left/right navigate between maps instead of panning.
    viewer.addHandler('canvas-key', e => {
        if (['ArrowLeft', 'ArrowRight', 'f', 'F'].includes(e.originalEvent.key)) {
            e.preventDefaultAction = true;
        }
    });
}

function setLoading(on) {
    lightbox.classList.toggle('is-loading', on);
}

function showImage(index) {
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    const source = { type: 'image', url: item.src };

    titleEl.textContent = item.title;
    counterEl.textContent = toArabicDigits(currentIndex + 1) + ' / ' + toArabicDigits(items.length);
    lightbox.classList.remove('has-error');
    setLoading(true);

    if (viewer) {
        viewer.viewport.setRotation(0, true);
        viewer.open(source);
    } else {
        createViewer(source);
    }
}

// ---------- Open / close ----------
function openLightbox(index) {
    lastFocused = document.activeElement;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lb-lock');
    showImage(index);
    wakeUI();
    closeBtn.focus({ preventScroll: true });
}

function closeLightbox() {
    if (getFullscreenElement() === lightbox) exitFullscreen();
    setPseudoFullscreen(false);
    lightbox.classList.remove('open', 'ui-idle');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lb-lock');
    clearTimeout(idleTimer);
    if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
}

const isOpen = () => lightbox.classList.contains('open');
const showNext = () => showImage(currentIndex + 1);
const showPrev = () => showImage(currentIndex - 1);

// ---------- Fullscreen ----------
function getFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function exitFullscreen() {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) { const p = exit.call(document); if (p && p.catch) p.catch(() => {}); }
}

function setPseudoFullscreen(on) {
    pseudoFullscreen = on;
    lightbox.classList.toggle('pseudo-fs', on);
    updateFullscreenUI();
}

function toggleFullscreen() {
    if (getFullscreenElement() === lightbox || pseudoFullscreen) {
        if (pseudoFullscreen) setPseudoFullscreen(false);
        else exitFullscreen();
        return;
    }
    const request = lightbox.requestFullscreen || lightbox.webkitRequestFullscreen;
    if (!request) { setPseudoFullscreen(true); return; }
    const p = request.call(lightbox);
    // Browsers that refuse (e.g. iOS Safari) fall back to a UI-only immersive mode.
    if (p && p.catch) p.catch(() => setPseudoFullscreen(true));
}

function updateFullscreenUI() {
    const active = getFullscreenElement() === lightbox || pseudoFullscreen;
    lightbox.classList.toggle('is-fullscreen', active);
    const icon = fullscreenBtn.querySelector('i');
    icon.className = active ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
    const label = active ? 'الخروج من ملء الشاشة (F)' : 'ملء الشاشة (F)';
    fullscreenBtn.title = label;
    fullscreenBtn.setAttribute('aria-label', label);
    // Layout changes size; let OSD recompute after the transition.
    if (viewer) setTimeout(() => viewer.forceResize(), 150);
}

document.addEventListener('fullscreenchange', updateFullscreenUI);
document.addEventListener('webkitfullscreenchange', updateFullscreenUI);

// ---------- Auto-hide controls ----------
function wakeUI() {
    lightbox.classList.remove('ui-idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
        if (isOpen()) lightbox.classList.add('ui-idle');
    }, IDLE_DELAY);
}

['mousemove', 'pointerdown', 'touchstart', 'keydown'].forEach(evt =>
    lightbox.addEventListener(evt, () => { if (isOpen()) wakeUI(); }, { passive: true })
);

// ---------- Events ----------
cards.forEach((card, index) => {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.addEventListener('click', () => openLightbox(index));
    card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(index); }
    });
});

nextBtn.addEventListener('click', e => { e.stopPropagation(); showNext(); });
prevBtn.addEventListener('click', e => { e.stopPropagation(); showPrev(); });
closeBtn.addEventListener('click', closeLightbox);
fullscreenBtn.addEventListener('click', toggleFullscreen);
zoomInBtn.addEventListener('click', () => { viewer.viewport.zoomBy(1.6); viewer.viewport.applyConstraints(); });
zoomOutBtn.addEventListener('click', () => { viewer.viewport.zoomBy(1 / 1.6); viewer.viewport.applyConstraints(); });
homeBtn.addEventListener('click', () => { viewer.viewport.setRotation(0); viewer.viewport.goHome(); });
rotateBtn.addEventListener('click', () => viewer.viewport.setRotation(viewer.viewport.getRotation() + 90));

// Keyboard: Esc closes (or exits fullscreen first), arrows navigate (RTL), F toggles fullscreen.
document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    switch (e.key) {
        case 'Escape':
            // Native fullscreen consumes the first Esc itself.
            if (pseudoFullscreen) setPseudoFullscreen(false);
            else if (!getFullscreenElement()) closeLightbox();
            break;
        case 'ArrowRight': showPrev(); break;
        case 'ArrowLeft': showNext(); break;
        case 'f': case 'F': toggleFullscreen(); break;
        case 'r': case 'R': rotateBtn.click(); break;
        case '0': homeBtn.click(); break;
    }
});
