# 🎨 Portfolio — Graphic Designer
> Web portofolio personal dengan dark mode, animasi halus, dan konten dinamis dari JSON.

---

## 📁 Struktur File

```
portfolio/
├── index.html              ← Halaman utama portofolio
├── data.json               ← Semua konten (nama, proyek, pengalaman)
│
├── css/
│   └── style.css           ← Semua styling
│
├── js/
│   └── script.js           ← Interaksi, animasi, fetch data
│
├── docs/
│   └── cv.html             ← CV yang bisa diprint jadi PDF
│
└── assets/
    └── images/
        ├── foto-profil.jpg     ← Foto kamu (ganti ini!)
        ├── project-1.jpg       ← Gambar proyek 1
        ├── project-2.jpg       ← Gambar proyek 2
        ├── project-3.jpg       ← Gambar proyek 3
        ├── project-4.jpg       ← Gambar proyek 4
        ├── project-5.jpg       ← Gambar proyek 5
        └── project-6.jpg       ← Gambar proyek 6
```

---

## 🚀 Cara Mulai

### 1. Jalankan lokal (wajib untuk fetch JSON)
Karena `data.json` di-fetch dengan JavaScript, kamu butuh server lokal.
Browser memblokir fetch dari `file://`.

**Cara termudah:**
```bash
# Jika ada Python:
python -m http.server 8080

# Jika ada Node.js:
npx serve .

# Lalu buka: http://localhost:8080
```

Atau gunakan ekstensi **Live Server** di VS Code.

---

## ✏️ Cara Kustomisasi

### Edit konten → `data.json`
Semua teks (nama, bio, proyek, pengalaman) ada di satu file ini.
Tidak perlu menyentuh HTML atau JS untuk mengubah konten.

```json
{
  "profil": {
    "nama": "Nama Kamu",           ← Ganti namamu
    "tagline": "...",
    "email": "kamu@email.com",
    "bio": "...",
    "keahlian": ["Brand Identity", "Editorial Design", ...]
  },
  "proyek": [
    {
      "id": 1,
      "judul": "Nama Proyek",
      "kategori": "Brand Identity",
      "tahun": "2024",
      "deskripsi": "Deskripsi singkat proyek.",
      "gambar": "assets/images/project-1.jpg",   ← Path gambar
      "tags": ["Branding", "Logo"]
    }
    // ... tambah proyek baru di sini
  ]
}
```

### Tambah proyek baru
1. Tambah objek baru di array `"proyek"` di `data.json`
2. Simpan gambar ke `assets/images/project-X.jpg`
3. Done! Grid akan otomatis terupdate.

---

## 🖼️ Gambar

### Spesifikasi yang direkomendasikan:
| File | Ukuran | Rasio |
|------|--------|-------|
| `foto-profil.jpg` | min. 600×800px | 3:4 portrait |
| `project-1.jpg` | min. 1200×675px | 16:9 landscape |
| `project-2.jpg` s/d `project-5.jpg` | min. 600×800px | 3:4 portrait |
| `project-6.jpg` | min. 1400×400px | 21:6 wide |

### Format yang didukung:
`.jpg`, `.jpeg`, `.png`, `.webp`

> Jika gambar tidak ditemukan, akan tampil placeholder otomatis — tidak ada error.

---

## 📄 CV

File CV ada di `docs/cv.html`.

### Cara buat PDF:
1. Buka `docs/cv.html` di browser
2. `Ctrl+P` (atau `Cmd+P` di Mac)
3. Pilih **"Save as PDF"**
4. Pastikan ukuran kertas: **A4**, margin: **None**
5. Simpan sebagai `cv.pdf` di folder `docs/`

Setelah itu tombol "Unduh CV" di portofolio akan langsung berfungsi.

---

## 🎨 Ubah Warna / Font

Edit variabel CSS di awal `css/style.css`:

```css
:root {
  --bg-primary: #0D0D0D;       /* Background utama */
  --text-primary: #F0EDE6;     /* Warna teks */
  --accent: #E8C547;           /* Warna aksen (kuning emas) */
  --font-display: 'Space Grotesk', sans-serif;
  --font-mono: 'Space Mono', monospace;
}
```

---

## 🌐 Deploy (Go Live)

### Gratis dengan GitHub Pages:
1. Upload semua file ke repository GitHub
2. Masuk ke **Settings → Pages**
3. Source: `main branch / root`
4. URL kamu: `https://username.github.io/portfolio`

### Alternatif hosting gratis:
- [Netlify](https://netlify.com) — drag & drop folder
- [Vercel](https://vercel.com)
- [Cloudflare Pages](https://pages.cloudflare.com)

---

## ✅ Checklist Sebelum Launch

- [ ] Ganti nama dan info di `data.json`
- [ ] Upload foto profil ke `assets/images/foto-profil.jpg`
- [ ] Upload gambar semua proyek
- [ ] Edit dan print CV jadi PDF
- [ ] Test di mobile (buka di HP)
- [ ] Cek semua link (email, Instagram, Behance)
- [ ] Deploy ke hosting

---

*Dibuat dengan HTML, CSS, JS murni — tanpa framework, tanpa dependensi npm.*
