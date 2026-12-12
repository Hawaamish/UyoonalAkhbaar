// بيانات الكتب
const BOOKS = [
  {
    "title": "وقعة الجمل في نهج البلاغة",
    "author": "د. عصري الباني",
    "image": "وقعة الجمل في نهج البلاغة_عصري الباني.jpg",
    "link": "https://drive.google.com/file/d/1B6PNdX0oWbPsrqpj59q7R_hgRoUhHuBS/view?usp=drivesdk",
    "type": "المراجع"
  },
  {
    "title": "حقيقة الخلاف بين الصحابة في معركتي الجمل وصفين وقضية التحكيم",
    "author": "الدكتور علي محمد الصلابي",
    "image": "الصحابة في معركتي الجمل وصفين وقضية التحكيم.jpg",
    "link": "https://drive.google.com/file/d/1_xuZ8qPzajilQyHAohdib81GMSCCWnHh/view?usp=drivesdk",
    "type": "المراجع"
  },
  {
    "title": "الفتنة ووقعة الجمل",
    "author": "سيف بن عمر الضبي الأسدي (جمع وتصنيف: أحمد راتب عرموش)",
    "image": "الفتنة ووقعة الجمل.jpg",
    "link": "https://drive.google.com/file/d/1DRSUamOaYprnLCktsu8SuVLP15-awrNH/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "وقعة الجمل",
    "author": "محمد زكريا البصري",
    "image": "وقعة الجمل.jpg",
    "link": "https://drive.google.com/file/d/1hAj_iRXA5srVwsbHtVbNtumyBDnXBEoL/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "كتاب الردة والفتوح وكتاب الجمل ومسير عائشة وعلي",
    "author": "سيف بن عمر التميمي الضبي الأسيدي",
    "image": "الجمل ومسير عائشة وعلي.jpg",
    "link": "https://drive.google.com/file/d/1fuwVJx3A8Dd0HCfF2XX3nZbkmqN6hys3/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "معركة الجمل",
    "author": "عبد الرسول زين الدين",
    "image": "معركة الجمل.jpg",
    "link": "https://drive.google.com/file/d/18VPRe9jONwALTB4rybGCv46aabyIK1-M/view?usp=drivesdk",
    "type": "المراجع"
  },
  {
    "title": "حرب الجمل وحرب صفين",
    "author": "السيد محسن الأمين الحسيني العاملي",
    "image": "حرب الجمل وحرب صفين.jpg",
    "link": "https://drive.google.com/file/d/1wqFMiY-1T46JzbBxd0gZjw7yycg7LjpP/view?usp=drivesdk",
    "type": "المراجع"
  },
  {
    "title": "الجمل: قراءة نقدية فيما جنى وما حمل",
    "author": "أبو الحسن محمد علي مكي",
    "image": "الجمل، قراءة نقدية فيما جنى و ما حمل - أبو الحسن محمد علي مكي.jpg",
    "link": "https://drive.google.com/file/d/1KwHwUJrSpVVLXZR4E8WMS2X8Vf_rVrLD/view?usp=drivesdk",
    "type": "المراجع"
  },
  {
    "title": "الجمل أو النصرة في حرب البصرة",
    "author": "أبو عبد الله محمد بن محمد بن النعمان الملقب بالشيخ المفيد",
    "image": "الجمل أو النصرة في حرب البصرة للمفيد.jpg",
    "link": "https://drive.google.com/file/d/1T6LVWP5Vdr10XWC4rVopJSVlSUdkKzoH/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "أنساب الأشراف (الجزء الثاني)",
    "author": "أحمد بن يحيى بن جابر البلاذري (تحقيق: الشيخ محمد باقر المحمودي)",
    "image": "02_Ansaab al Ashraaf_Albalazori_juz2.jpg",
    "link": "https://drive.google.com/file/d/1n-HSxVQU2arGNB_0U23O_48AUeM9UQOa/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "تاريخ الطبري: تاريخ الرسل والملوك (الجزء الرابع)",
    "author": "أبو جعفر محمد بن جرير الطبري (تحقيق: محمد أبو الفضل إبراهيم)",
    "image": "03_TareekhTabari_Juz4.jpg",
    "link": "https://drive.google.com/file/d/12rGFHfGb7dqyn9siYtbXWq3Hp_o5rGeU/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "مروج الذهب ومعادن الجوهر (الأجزاء ١-٢)",
    "author": "أبو الحسن علي بن الحسين بن علي المسعودي (تحقيق: محمد محيي الدين عبد الحميد)",
    "image": "04_murooj Al Zahab_Masoodi_juz1-2.jpg",
    "link": "https://drive.google.com/file/d/1oluSABEz7As6CGbxpSjRHm0-lwOteeL3/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "الكامل في التاريخ (المجلد الثالث)",
    "author": "أبو الحسن علي بن أبي الكرم محمد بن محمد الشيباني المعروف بابن الأثير الجزري (تحقيق: أبي الفداء عبد الله القاضي)",
    "image": "05_Kamil Fil Taareekh_Ibn Aseer_juz3.jpg",
    "link": "https://drive.google.com/file/d/1aOOnwAfMDMZKmibUxUWw9BqDNO0wvQMd/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "البداية والنهاية (الجزء العاشر)",
    "author": "الحافظ عماد الدين أبو الفداء إسماعيل بن عمر بن كثير القرشي الدمشقي (تحقيق: الدكتور عبد الله بن عبد المحسن التركي)",
    "image": "06_Al bidayah wa Nihaya_juz10_Ibn Kaseer.jpg",
    "link": "https://drive.google.com/file/d/1ikgc1yiywUfVgbjkTLJBwO0QB_e2ACge/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "تاريخ ابن خلدون المسمى ديوان المبتدأ والخبر في تاريخ العرب والبربر ومن عاصرهم من ذوي الشأن الأكبر (الجزء الثاني)",
    "author": "عبد الرحمن بن خلدون (ضبط المتن: الأستاذ خليل شحادة، مراجعة: الدكتور سهيل زكار)",
    "image": "07_Taareekh Ibn Khaldoon_juz2.jpg",
    "link": "https://drive.google.com/file/d/1UhYJZ1FLRpBk1j8kgbM0eULcvXDUgcVI/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "بحار الأنوار الجامعة لدرر أخبار الأئمة الأطهار (الجزء ٣٢: الفتن والمحن)",
    "author": "العلامة الشيخ محمد باقر المجلسي",
    "image": "بحار الأنوار الجامعة لدرر أخبار الائمة الأطهار - الشيخ محمد باقر المجلسي - ج032 ، الفتن والمحن.jpg",
    "link": "https://drive.google.com/file/d/1QbOWo-xPlcwj55H56PaU1HpnoEknHh3U/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "الإمامة والسياسة المعروف بتاريخ الخلفاء (١-٢)",
    "author": "الإمام أبو محمد عبد الله بن مسلم بن قتيبة الدينوري (تحقيق: الأستاذ علي شيري)",
    "image": "01_Imamah wa Siyasah_Ibn Qutaibah.jpg",
    "link": "https://drive.google.com/file/d/1OgHa6WtLyZ14UtC-y6hoaPTcgDrgvr4m/view?usp=drivesdk",
    "type": "المصادر"
  },
  {
    "title": "جداول بأسماء القبائل العربية وفروعها (من كتاب: التنظيمات الاجتماعية والاقتصادية في البصرة في القرن الأول الهجري)",
    "author": "الدكتور صالح أحمد العلي (أو غير محدد على الصفحة)",
    "image": "Extracted pages - Qabail Basra.jpg",
    "link": "https://drive.google.com/open?id=14skzacV-ANNzDfwlaS8HwH5kNmsTl6G4&usp=drive_fs",
    "type": "المراجع"
  },
  {
    "title": "مجلة سومر: مجلة علمية تبحث في آثار العراق القديمة (المجلد الثامن، الجزء الأول، ١٩٥٢م) - مقال: خطط البصرة",
    "author": "الحكومة العراقية - مديرية الآثار القديمة العامة (مقال خطط البصرة: الدكتور صالح أحمد العلي)",
    "image": "sumer08.jpg",
    "link": "https://drive.google.com/open?id=16zA_s97kxoKN76eEDWG6O_p8GERK0XB4&usp=drive_fs",
    "type": "المراجع"
  }
];

// مسارات صور الأغلفة: يجرّب نفس المجلد أولاً ثم المجلد الأعلى تلقائياً.
const IMG_BASES = ['', '../'];
let baseIdx = 0;

const $ = s => document.querySelector(s);
const caseEl = $('#case'), panel = $('#panel'), veil = $('#veil');
let filter = 'all', cols = 0, current = null, lastFocus = null;

const cls = t => t === 'المراجع' ? 'ref' : 'src';
const imgSrc = (b, i = baseIdx) => IMG_BASES[i] + encodeURIComponent(b.image);

// عدد الكتب في كل رف حسب عرض الشاشة
function layout() {
  const w = Math.min(window.innerWidth, 1200) - 28;
  const bw = w < 480 ? 92 : w < 800 ? 112 : 130;
  const gap = w < 480 ? 14 : 24;
  const c = Math.max(1, Math.floor((w - 32 + gap) / (bw + gap)));
  caseEl.style.setProperty('--bw', bw + 'px');
  caseEl.style.setProperty('--gap', gap + 'px');
  return c;
}

function bookEl(b, i) {
  const el = document.createElement('button');
  el.className = 'book';
  el.style.setProperty('--i', i);
  el.setAttribute('aria-label', b.title);
  const img = new Image();
  img.src = imgSrc(b); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
  const cover = document.createElement('div');
  cover.className = 'cover';
  let tried = baseIdx;
  img.onload = () => { baseIdx = tried; };
  img.onerror = () => {
    if (tried + 1 < IMG_BASES.length) { tried++; img.src = imgSrc(b, tried); return; }
    img.remove(); const f = document.createElement('div'); f.className = 'fallback'; f.textContent = b.title; cover.prepend(f);
  };
  cover.append(img);
  const flag = document.createElement('span');
  flag.className = 'flag ' + cls(b.type); flag.title = b.type;
  cover.append(flag);
  const label = document.createElement('div');
  label.className = 'label'; label.textContent = b.title;
  el.append(cover, label);
  el.onclick = () => openPanel(b, el);
  return el;
}

function render() {
  const rank = b => b.type === 'المصادر' ? 0 : 1;
  const list = BOOKS.filter(b => filter === 'all' || b.type === filter).sort((a, b) => rank(a) - rank(b));
  cols = layout();
  const frag = document.createDocumentFragment();
  for (let i = 0; i < list.length; i += cols) {
    const shelf = document.createElement('section');
    shelf.className = 'shelf';
    list.slice(i, i + cols).forEach((b, k) => shelf.append(bookEl(b, i + k)));
    frag.append(shelf);
  }
  caseEl.replaceChildren(frag);
}

function setFilter(f) {
  if (f === filter) return;
  filter = f;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.filter === f));
  closePanel();
  caseEl.classList.add('fade');
  setTimeout(() => { render(); caseEl.classList.remove('fade'); window.scrollTo({ top: 0 }); }, 180);
}

function openPanel(b, el) {
  document.querySelectorAll('.book.sel').forEach(x => x.classList.remove('sel'));
  el.classList.add('sel');
  current = el; lastFocus = el;
  const pc = $('#pCover');
  let pt = baseIdx;
  pc.onerror = () => { if (pt + 1 < IMG_BASES.length) { pt++; pc.src = imgSrc(b, pt); } };
  pc.src = imgSrc(b);
  $('#pTitle').textContent = b.title;
  $('#pAuthor').textContent = b.author;
  $('#pOpen').href = b.link;
  $('#pRibbon').className = 'ribbon ' + cls(b.type);
  panel.classList.add('on'); veil.classList.add('on');
  panel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
  panel.scrollTop = 0;
}

function closePanel() {
  if (!panel.classList.contains('on')) return;
  panel.classList.remove('on'); veil.classList.remove('on');
  panel.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
  document.querySelectorAll('.book.sel').forEach(x => x.classList.remove('sel'));
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

// الأعداد على الأزرار
const counts = { all: BOOKS.length };
BOOKS.forEach(b => counts[b.type] = (counts[b.type] || 0) + 1);
document.querySelectorAll('.tab').forEach(t => {
  t.querySelector('.n').textContent = '(' + (counts[t.dataset.filter] || 0).toLocaleString('ar-EG') + ')';
  t.onclick = () => setFilter(t.dataset.filter);
});

$('#close').onclick = closePanel;
veil.onclick = closePanel;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });

let rt;
addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(() => { const c = layout(); if (c !== cols) { closePanel(); render(); } }, 150);
});

render();