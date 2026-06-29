// ── PROGRESS BAR ──
window.addEventListener('scroll', () => {
  const el = document.documentElement;
  const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
  document.getElementById('progress').style.width = pct + '%';
});

// ── CUSTOM CURSOR ──
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
let mx = -100, my = -100, rx = -100, ry = -100;
window.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top = my + 'px';
});
(function lerpRing() {
  rx += (mx - rx) * 0.15;
  ry += (my - ry) * 0.15;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(lerpRing);
})();

// ── THEME TOGGLE ──
document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');
});

// ── MOBILE MENU ──
const menuBtn = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── FADE IN ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── ANIMATED COUNTERS ──
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const inc = target / (1800 / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + inc, target);
    el.textContent = Math.floor(current).toLocaleString('id-ID');
    if (current >= target) clearInterval(timer);
  }, 16);
}
const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(animateCounter);
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.4 });
const statsEl = document.getElementById('heroStats');
if (statsEl) statsObserver.observe(statsEl);

// ── TOGGLE DETAIL CARD ──
function toggleDetail(id) {
  const box = document.getElementById('detail-' + id);
  const btn = box.previousElementSibling;
  box.classList.toggle('open');
  btn.textContent = box.classList.contains('open') ? 'Tutup Detail' : 'Buka Detail Bedah Situs';
}

// ── SEARCH FILTER ──
document.getElementById('searchInput').addEventListener('input', function () {
  const q = this.value.toLowerCase().trim();
  const iaiKeys = ['iai', 'ikatan', 'ca', 'sak', 'pendidik', 'manajemen', 'mahasiswa'];
  const iapiKeys = ['iapi', 'institut', 'cpa', 'spap', 'kap', 'auditor', 'rekan'];
  const iaiCard = document.getElementById('card-iai');
  const iapiCard = document.getElementById('card-iapi');
  if (!q) { iaiCard.classList.remove('hidden'); iapiCard.classList.remove('hidden'); return; }
  iaiCard.classList.toggle('hidden', !iaiKeys.some(k => k.includes(q) || q.includes(k)));
  iapiCard.classList.toggle('hidden', !iapiKeys.some(k => k.includes(q) || q.includes(k)));
});

// ── ACCORDION ──
function toggleAcc(btn) {
  const panel = btn.nextElementSibling;
  const isOpen = panel.classList.contains('open');
  btn.classList.toggle('active', !isOpen);
  panel.classList.toggle('open', !isOpen);
}

// ── QUIZ ──
const quizData = [
  { q: "Apa kepanjangan dari 'CA' yang merupakan sertifikasi utama dari IAI?", opts: ["Certified Accountant","Chartered Accountant","Corporate Auditor","Chief Accountant"], ans: 1, exp: "Benar! CA = Chartered Accountant, sertifikasi profesi utama yang diselenggarakan oleh IAI." },
  { q: "Standar Profesional Akuntan Publik (SPAP) diterbitkan oleh organisasi mana?", opts: ["IAI (Ikatan Akuntan Indonesia)","DSAK-IAI","IAPI (Institut Akuntan Publik Indonesia)","OJK"], ans: 2, exp: "Tepat! SPAP adalah produk regulasi utama IAPI yang mengatur standar praktik audit." },
  { q: "Situs iaiglobal.or.id paling tepat dianalogikan sebagai...", opts: ["Panduan bagi tim ahli untuk memeriksa kelayakan bangunan","Panduan cara membangun dan menyusun rumah (Laporan Keuangan)","Direktori pencarian legalitas KAP di seluruh Indonesia","Portal pendaftaran ujian CPA Indonesia"], ans: 1, exp: "Betul! IAI = cara menyusun laporan keuangan. IAPI = cara memeriksa/mengaudit laporan tersebut." },
  { q: "Pengguna utama situs IAPI adalah...", opts: ["Seluruh mahasiswa akuntansi dan dosen","Akuntan manajemen internal perusahaan swasta","Akuntan Publik, Rekan KAP, dan Calon CPA","Pegawai pemerintahan di sektor publik"], ans: 2, exp: "Tepat! IAPI berfokus eksklusif pada profesi Akuntan Publik dan ekosistem KAP." },
  { q: "Tahun berapakah IAI didirikan sebagai organisasi akuntansi tertua di Indonesia?", opts: ["1945","1957","1966","2007"], ans: 1, exp: "Benar! IAI didirikan pada 23 Desember 1957, sementara IAPI baru berdiri pada 2007." }
];

let qIdx = 0, score = 0;

function renderQuiz() {
  const q = quizData[qIdx];
  document.getElementById('questionText').textContent = q.q;
  document.getElementById('quizProgressFill').style.width = (qIdx / quizData.length * 100) + '%';
  document.getElementById('quizQuestionNum').textContent = 'Soal ' + (qIdx + 1) + ' dari ' + quizData.length;
  document.getElementById('currentScore').textContent = score;
  document.getElementById('feedbackText').textContent = '';
  const container = document.getElementById('optionsContainer');
  container.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'q-opt';
    btn.textContent = opt;
    btn.onclick = () => handleAnswer(i);
    container.appendChild(btn);
  });
}

function handleAnswer(idx) {
  const q = quizData[qIdx];
  const btns = document.querySelectorAll('.q-opt');
  btns.forEach(b => b.disabled = true);
  btns[q.ans].classList.add('correct');
  if (idx !== q.ans) btns[idx].classList.add('wrong');
  else score += 20;
  document.getElementById('currentScore').textContent = score;
  const fb = document.getElementById('feedbackText');
  fb.textContent = (idx === q.ans ? '✓ ' : '✗ ') + q.exp;
  fb.style.color = idx === q.ans ? '#22c55e' : '#ef4444';
  setTimeout(() => {
    qIdx++;
    if (qIdx >= quizData.length) showResult();
    else renderQuiz();
  }, 1400);
}

function showResult() {
  document.getElementById('quizContainer').style.display = 'none';
  const rc = document.getElementById('resultContainer');
  rc.style.display = 'block';
  document.getElementById('finalScore').innerHTML = score + '<small>/100</small>';
  const msg = score >= 100 ? 'Luar biasa! Pemahaman kamu sangat mendalam. Nilai sempurna!'
    : score >= 80 ? 'Bagus sekali! Kamu menguasai materi ini dengan baik.'
    : score >= 60 ? 'Cukup baik. Ada beberapa konsep yang masih bisa diperdalam.'
    : 'Masih perlu belajar lagi. Baca ulang materi bedah situs di atas ya!';
  document.getElementById('resultMsg').textContent = msg;
}

function resetQuiz() {
  qIdx = 0; score = 0;
  document.getElementById('quizContainer').style.display = 'block';
  document.getElementById('resultContainer').style.display = 'none';
  renderQuiz();
}

renderQuiz();
