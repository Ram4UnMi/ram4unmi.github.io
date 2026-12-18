/* ============================================================
   Landing portofolio teks (index.html): bahasa EN/ID (berbagi
   DesaSave.lang dengan game), mode gelap/terang, animasi reveal.
   Offline, tanpa modul ES / fetch.
   ============================================================ */
(function () {
  'use strict';

  var I18N = {
    navProjects: { en: 'Projects', id: 'Proyek' },
    navSkills: { en: 'Skills', id: 'Keahlian' },
    navExp: { en: 'Experience', id: 'Pengalaman' },
    navContact: { en: 'Contact', id: 'Kontak' },
    navGame: { en: '🎮 Play the Village', id: '🎮 Main di Desa' },
    navDesign: { en: '🎨 Design 3D', id: '🎨 Desain 3D' },
    openBadge: { en: 'Open to work — UI/UX · Flutter · Visual Design · IT · Data', id: 'Terbuka untuk kerja — UI/UX · Flutter · Desain Visual · IT · Data' },
    lede: { en: 'Informatics Engineering graduate of Universitas Komputer Indonesia (2022–2026), GPA 3.80. I build end-to-end Flutter apps, design user experiences and visual content, and research computer vision — including a research internship at JAIST, Japan.', id: 'Lulusan S1 Teknik Informatika Universitas Komputer Indonesia (2022–2026), IPK 3,80. Saya membangun aplikasi Flutter end-to-end, merancang pengalaman pengguna dan konten visual, serta meneliti computer vision — termasuk magang riset di JAIST, Jepang.' },
    ctaProjects: { en: 'See Projects', id: 'Lihat Proyek' },
    ctaEmail: { en: 'Email Me', id: 'Email Saya' },
    st1: { en: 'GPA — Informatics, UNIKOM', id: 'IPK — Teknik Informatika, UNIKOM' },
    st2: { en: 'Data Analyst & Graphic Design', id: 'Data Analis & Desain Grafis' },
    st3: { en: 'Users tested the ticket app', id: 'Pengguna menguji aplikasi tiket' },
    st4: { en: 'Faster QR ticket validation', id: 'Validasi tiket QR lebih cepat' },
    vilTitle: { en: '🏡 Portfolio Village — the playable version', id: '🏡 Desa Portofolio — versi yang bisa dimainkan' },
    vilDesc: { en: 'This portfolio is also a pixel village game and a 3D design room. In a hurry? Everything is on this page — play when you have a minute.', id: 'Portofolio ini juga berupa game desa pixel dan ruangan desain 3D. Buru-buru? Semuanya ada di halaman ini — mainkan saat ada waktu.' },
    vilGame: { en: '🎮 Play the Game', id: '🎮 Main Game-nya' },
    vilDesign: { en: '🎨 3D Design Room', id: '🎨 Ruangan Desain 3D' },
    kProjects: { en: 'Selected Work', id: 'Karya Pilihan' },
    hProjects: { en: '🚀 Projects', id: '🚀 Proyek' },
    pProjects: { en: 'Real projects from internships, research, and personal builds — results first.', id: 'Proyek nyata dari magang, riset, dan karya pribadi — hasil dulu yang ditampilkan.' },
    p1t: { en: 'Tourism Ticket App — Disparbud Majalengka', id: 'Aplikasi Tiket Wisata — Disparbud Majalengka' },
    p1d: { en: 'End-to-end UI/UX and Flutter development (web & Android) for a tourism ticket booking app during my internship at the Majalengka Tourism and Culture Office. Also designed the logo & branding.', id: 'UI/UX end-to-end dan pengembangan Flutter (web & Android) untuk aplikasi pemesanan tiket wisata saat magang di Dinas Pariwisata dan Kebudayaan Majalengka. Sekaligus merancang logo & branding.' },
    p1m: { en: '200+ test users · QR validation +40%', id: '200+ pengguna uji · validasi QR +40%' },
    p2t: { en: 'Japanese Waste Detection — JAIST Research', id: 'Japanese Waste Detection — Riset JAIST' },
    p2d: { en: 'Waste object detection with YOLOv8 and a FastAPI backend (REST API, SQLite/SQLAlchemy). At JAIST, Japan: 8 detection-configuration experiments, PCA/UMAP/Isolation Forest pipeline, LMM/GEE analysis and Association Rule Mining.', id: 'Deteksi objek sampah dengan YOLOv8 dan backend FastAPI (REST API, SQLite/SQLAlchemy). Di JAIST, Jepang: eksperimen 8 konfigurasi deteksi, pipeline PCA/UMAP/Isolation Forest, analisis LMM/GEE dan Association Rule Mining.' },
    p2m: { en: '1,150 predictions analyzed · 8 configs', id: '1.150 prediksi dianalisis · 8 konfigurasi' },
    p3d: { en: 'Decentralized B2B product reservation app: Solidity smart contracts on Ethereum Sepolia with a React + MetaMask frontend — transparent, permanently recorded orders.', id: 'Aplikasi terdesentralisasi reservasi produk B2B: smart contract Solidity di Ethereum Sepolia dengan frontend React + MetaMask — pesanan transparan dan tercatat permanen.' },
    p3m: { en: 'Smart contract · Ethereum Sepolia', id: 'Smart contract · Ethereum Sepolia' },
    p4t: { en: 'Content Design — Laznas PYI', id: 'Desain Konten — Laznas PYI' },
    p4d: { en: 'Visual Designer creating content for 8 Instagram accounts at once, guided by insight composition (65/22/12).', id: 'Visual Designer yang membuat konten untuk 8 akun Instagram sekaligus, dipandu komposisi insight (65/22/12).' },
    p4m: { en: '8 accounts · avg. +20 followers/account/month', id: '8 akun · rata-rata +20 pengikut/akun/bulan' },
    tagVisual: { en: 'Visual Design', id: 'Desain Visual' },
    p5t: { en: 'TaniXplore — Agriculture Platform', id: 'TaniXplore — Platform Pertanian' },
    p5d: { en: 'Agriculture exploration platform integrated with the Maps API, making it easy to find farmland and produce (2024).', id: 'Platform eksplorasi pertanian terintegrasi Maps API, memudahkan mencari lahan dan hasil tani (2024).' },
    p6t: { en: 'IoT Smart Door & Anime Face Recognition', id: 'Smart Door IoT & Anime Face Recognition' },
    p6d: { en: 'IoT-based Smart Door Notification (2025) and an Anime Face Recognition project (2025) — hands-on experiments with sensors and computer vision.', id: 'Smart Door Notification berbasis IoT (2025) dan proyek Anime Face Recognition (2025) — eksperimen langsung dengan sensor dan computer vision.' },
    kSkills: { en: 'Toolbox', id: 'Peralatan' },
    hSkills: { en: '🛠️ Skills', id: '🛠️ Keahlian' },
    sk1: { en: 'Programming & Frameworks', id: 'Pemrograman & Framework' },
    sk3: { en: 'Design', id: 'Desain' },
    kExp: { en: 'Journey', id: 'Perjalanan' },
    hExp: { en: '💼 Experience', id: '💼 Pengalaman' },
    e1t: { en: 'Research Intern — JAIST', id: 'Research Intern — JAIST' },
    e1d: { en: 'Computer Vision & Reliability Analysis: 8 object-detection configurations, PCA/UMAP/Isolation Forest pipeline, LMM/GEE modeling and Association Rule Mining over 1,150 predictions.', id: 'Computer Vision & Reliability Analysis: 8 konfigurasi deteksi objek, pipeline PCA/UMAP/Isolation Forest, pemodelan LMM/GEE dan Association Rule Mining atas 1.150 prediksi.' },
    e2t: { en: 'Visual Designer — Laznas PYI', id: 'Visual Designer — Laznas PYI' },
    e2d: { en: 'Content design for 8 Instagram accounts, averaging +20 followers per account per month.', id: 'Desain konten untuk 8 akun Instagram, rata-rata +20 pengikut per akun per bulan.' },
    e3t: { en: 'UI/UX & Flutter Developer Intern — Majalengka Tourism and Culture Office', id: 'UI/UX & Flutter Developer Intern — Dinas Pariwisata dan Kebudayaan Majalengka' },
    e3d: { en: 'Designed and built the tourism ticket app (web & Android), tested by 200+ users; QR scan sped up validation by 40%; created the logo & branding.', id: 'Merancang dan membangun aplikasi tiket wisata (web & Android), diuji 200+ pengguna; scan QR mempercepat validasi 40%; membuat logo & branding.' },
    e4t: { en: 'Media Division — Glosarium Photography Club, UNIKOM', id: 'Divisi Dekomedia — UKM Fotografi Glosarium UNIKOM' },
    e4d: { en: 'Visual content and campus event documentation; content engagement up 25%.', id: 'Konten visual dan dokumentasi acara kampus; engagement konten naik 25%.' },
    kEdu: { en: 'Credentials', id: 'Kredensial' },
    hEdu: { en: '🎓 Education & Certifications', id: '🎓 Pendidikan & Sertifikasi' },
    ed1t: { en: "Bachelor's in Informatics Engineering", id: 'S1 Teknik Informatika' },
    ed1d: { en: 'Universitas Komputer Indonesia (UNIKOM), 2022–2026.', id: 'Universitas Komputer Indonesia (UNIKOM), 2022–2026.' },
    ed3t: { en: 'BNSP Junior Graphic Design', id: 'BNSP Desain Grafis Muda' },
    kExplore: { en: 'Bonus', id: 'Bonus' },
    hExplore: { en: '🗺️ Explore the Interactive Versions', id: '🗺️ Jelajahi Versi Interaktifnya' },
    pExplore: { en: 'Same portfolio, three ways to experience it — built by hand, works offline.', id: 'Portofolio yang sama, tiga cara menikmatinya — dibuat manual, jalan offline.' },
    x1t: { en: 'Portfolio Village Game', id: 'Game Desa Portofolio' },
    x1d: { en: 'Walk the pixel village, talk to 8 villagers, earn coins.', id: 'Jelajahi desa pixel, ajak bicara 8 warga, kumpulkan koin.' },
    x2t: { en: '3D Design Room', id: 'Ruangan Desain 3D' },
    x2d: { en: 'Logofolio & design works in a walkable 3D room.', id: 'Logofolio & karya desain di ruangan 3D yang bisa dijelajahi.' },
    x3t: { en: 'Fishing Pond', id: 'Kolam Pancing' },
    x3d: { en: 'Mini game — catch the rare Golden Koi.', id: 'Mini game — tangkap Ikan Koi Emas yang langka.' },
    x4t: { en: 'Tower Defense', id: 'Tower Defense' },
    x4d: { en: 'Mini game — defend the village from slimes.', id: 'Mini game — pertahankan desa dari slime.' },
    hContact: { en: "✉️ Let's Talk", id: '✉️ Mari Terhubung' },
    pContact: { en: 'Open to opportunities in UI/UX, Mobile Development (Flutter), Visual Design, IT, and Data. The fastest way to reach me is email or LinkedIn.', id: 'Terbuka untuk peluang UI/UX, Mobile Development (Flutter), Desain Visual, IT, dan Data. Cara tercepat menghubungi saya: email atau LinkedIn.' },
    footer: { en: '© 2026 Rama Hadi Nugraha — rmhd.tech · Built by hand, works offline.', id: '© 2026 Rama Hadi Nugraha — rmhd.tech · Dibuat manual, jalan offline.' },
    fGame: { en: '🎮 Village Game', id: '🎮 Game Desa' },
    fDesign: { en: '🎨 Design 3D', id: '🎨 Desain 3D' },
    fTop: { en: '⬆ Projects', id: '⬆ Proyek' }
  };

  function getLang() {
    try { return (window.DesaSave ? DesaSave.load().lang : null) || 'en'; }
    catch (e) { return 'en'; }
  }
  function applyLang() {
    var l = getLang();
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = I18N[el.getAttribute('data-i18n')];
      if (v) el.textContent = v[l] || v.en;
    });
    var b = document.getElementById('btn-lang2');
    if (b) b.textContent = l === 'en' ? '🌐 EN' : '🌐 ID';
    document.documentElement.lang = l;
  }
  var langBtn = document.getElementById('btn-lang2');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var l = getLang() === 'en' ? 'id' : 'en';
      if (window.DesaSave) { var d = DesaSave.load(); d.lang = l; DesaSave.save(d); }
      applyLang();
    });
  }
  applyLang();

  /* mode gelap/terang, tersimpan lokal */
  var themeBtn = document.getElementById('btn-theme');
  function applyTheme(t) {
    document.body.classList.toggle('dark', t === 'dark');
    if (themeBtn) themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
  }
  var saved = null;
  try { saved = localStorage.getItem('desaTheme'); } catch (e) { /* abaikan */ }
  if (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) saved = 'dark';
  applyTheme(saved === 'dark' ? 'dark' : 'light');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var t = document.body.classList.contains('dark') ? 'light' : 'dark';
      try { localStorage.setItem('desaTheme', t); } catch (e) { /* abaikan */ }
      applyTheme(t);
    });
  }

  /* animasi muncul saat scroll */
  var els = document.querySelectorAll('.reveal:not(.in)');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }
})();
