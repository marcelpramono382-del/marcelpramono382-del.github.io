/* =============================================
   PORTFOLIO — script.js
   ============================================= */

'use strict';

// ── Load data dari JSON ──
async function loadData() {
  try {
    const res = await fetch('data.json');
    const data = await res.json();
    return data;
  } catch (e) {
    console.warn('Gagal memuat data.json, menggunakan data fallback.', e);
    return null;
  }
}

// ── Custom Cursor ──
function initCursor() {
  const cursor = document.querySelector('.cursor');
  if (!cursor || window.innerWidth < 768) return;

  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    curX += (mouseX - curX) * 0.15;
    curY += (mouseY - curY) * 0.15;
    cursor.style.left = curX + 'px';
    cursor.style.top = curY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll('a, button, .project-card, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });
}

// ── Loader ──
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 1200);
  });
}

// ── Nav scroll effect ──
function initNav() {
  const nav = document.querySelector('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  });

  // Mobile hamburger
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.style.display === 'flex';
      navLinks.style.display = isOpen ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(13,13,13,0.97)';
      navLinks.style.padding = '1.5rem';
      navLinks.style.borderBottom = '1px solid rgba(240,237,230,0.08)';
      navLinks.style.gap = '1.25rem';
    });
  }
}

// ── Reveal on scroll ──
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // stagger siblings
        const siblings = entry.target.parentElement?.querySelectorAll('.reveal');
        if (siblings) {
          siblings.forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 80);
          });
        }
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── Proyek grid ──
function renderProyek(proyek) {
  const grid = document.querySelector('.project-grid');
  if (!grid || !proyek) return;

  grid.innerHTML = '';
  proyek.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'project-card reveal';
    card.dataset.kategori = p.kategori;
    card.dataset.id = p.id;

    // Coba load gambar, fallback ke placeholder
    const imgHTML = `
      <img
        class="project-img"
        src="${p.gambar}"
        alt="${p.judul}"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
      />
      <div class="project-placeholder" style="display:none; position:absolute; inset:0;">
        [ ${p.kategori.toUpperCase()} ]
      </div>`;

    const tagsHTML = p.tags.map(t => `<span class="project-tag">${t}</span>`).join('');

    card.innerHTML = `
      ${imgHTML}
      <div class="project-overlay">
        <p class="project-kategori">${p.kategori}</p>
        <h3 class="project-judul">${p.judul}</h3>
        <div class="project-tags">${tagsHTML}</div>
      </div>`;

    card.addEventListener('click', () => openModal(p));
    grid.appendChild(card);
  });

  initReveal();
}

// ── Filter proyek ──
function initFilter(proyek) {
  const filterBar = document.querySelector('.filter-bar');
  if (!filterBar || !proyek) return;

  const kategoriSet = new Set(['Semua', ...proyek.map(p => p.kategori)]);
  filterBar.innerHTML = '';

  kategoriSet.forEach(k => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn' + (k === 'Semua' ? ' active' : '');
    btn.textContent = k;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProyek(k, proyek);
    });
    filterBar.appendChild(btn);
  });
}

function filterProyek(kategori, proyek) {
  const filtered = kategori === 'Semua'
    ? proyek
    : proyek.filter(p => p.kategori === kategori);
  renderProyek(filtered);
}

// ── Modal ──
function openModal(proyek) {
  const overlay = document.querySelector('.modal-overlay');
  if (!overlay) return;

  const tagsHTML = proyek.tags.map(t => `<span class="project-tag">${t}</span>`).join('');
  overlay.querySelector('.modal-body').innerHTML = `
    <p class="modal-kategori">${proyek.kategori} · ${proyek.tahun}</p>
    <h2 class="modal-judul">${proyek.judul}</h2>
    <p class="modal-desc">${proyek.deskripsi}</p>
    <div class="modal-tags">${tagsHTML}</div>`;

  const modalImg = overlay.querySelector('.modal-img');
  const modalImgPlaceholder = overlay.querySelector('.modal-img-placeholder');

  if (modalImg) {
    modalImg.src = proyek.gambar;
    modalImg.onerror = () => {
      modalImg.style.display = 'none';
      modalImgPlaceholder.style.display = 'flex';
      modalImgPlaceholder.textContent = `[ ${proyek.judul.toUpperCase()} ]`;
    };
    modalImg.style.display = 'block';
    modalImgPlaceholder.style.display = 'none';
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.querySelector('.modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function initModal() {
  const overlay = document.querySelector('.modal-overlay');
  const closeBtn = document.querySelector('.modal-close');
  if (!overlay) return;

  closeBtn?.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
}

// ── Profil dinamis ──
function renderProfil(profil) {
  if (!profil) return;

  const setEl = (sel, val) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = val;
  };
  const setAttr = (sel, attr, val) => {
    const el = document.querySelector(sel);
    if (el) el.setAttribute(attr, val);
  };

  setEl('.hero-name-text', profil.nama);
  setEl('.hero-tagline', profil.tagline);
  setEl('.hero-desc-text', profil.bio);
  setEl('.nav-logo', profil.nama.split(' ')[0].toUpperCase());
  setEl('.profil-lokasi', profil.lokasi);
  setEl('.about-bio-text', profil.bio);

  // Keahlian
  const skillsGrid = document.querySelector('.skills-grid');
  if (skillsGrid && profil.keahlian) {
    skillsGrid.innerHTML = profil.keahlian.map(k =>
      `<div class="skill-item">${k}</div>`).join('');
  }

  // Kontak link
  if (profil.email) {
    setAttr('.link-email', 'href', `mailto:${profil.email}`);
    const emailEl = document.querySelector('.link-email-text');
    if (emailEl) emailEl.textContent = profil.email;
  }
}

// ── Pengalaman ──
function renderPengalaman(pengalaman, pendidikan) {
  const list = document.querySelector('.exp-list');
  if (!list || !pengalaman) return;

  list.innerHTML = pengalaman.map(e => `
    <div class="exp-item reveal">
      <span class="exp-periode">${e.periode}</span>
      <div class="exp-content">
        <p class="exp-posisi">${e.posisi}</p>
        <p class="exp-tempat">${e.tempat}</p>
        <p class="exp-desc">${e.deskripsi}</p>
      </div>
    </div>`).join('');

  if (pendidikan && pendidikan.length > 0) {
    const edu = pendidikan[0];
    const eduBlock = document.querySelector('.edu-block');
    if (eduBlock) {
      eduBlock.innerHTML = `
        <p class="edu-label">Pendidikan</p>
        <p class="edu-gelar">${edu.gelar}</p>
        <p class="edu-institusi">${edu.institusi}</p>
        <p class="edu-tahun">${edu.tahun}</p>`;
    }
  }
}

// ── Count up animasi stat ──
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = Math.ceil(target / 40);
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + (el.dataset.suffix || '');
      if (current >= target) clearInterval(interval);
    }, 30);
  });
}

// ── Inisiasi semua ──
document.addEventListener('DOMContentLoaded', async () => {
  initLoader();
  initCursor();
  initNav();
  initModal();

  const data = await loadData();

  if (data) {
    renderProfil(data.profil);
    renderProyek(data.proyek);
    initFilter(data.proyek);
    renderPengalaman(data.pengalaman, data.pendidikan);
  }

  initReveal();

  // Counter setelah section tentang masuk viewport
  const tentang = document.getElementById('tentang');
  if (tentang) {
    const counterObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        counterObserver.disconnect();
      }
    }, { threshold: 0.3 });
    counterObserver.observe(tentang);
  }
});
