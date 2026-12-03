# DESIGN.md — Website Prodi IAT, IAI Persis Bandung

Dokumen ini adalah satu-satunya acuan desain. Baca penuh sebelum menulis kode. Jangan menambah gaya, warna, font, atau komponen di luar dokumen ini. Kalau ada yang belum diatur, pilih yang paling sederhana dan sesuai prinsip di bawah.

Stack: Laravel + Inertia.js + React (TypeScript) + Tailwind CSS. Sesuaikan path dengan struktur yang sudah ada.

---

## 1. Konsep

Gaya **Editorial**: seperti halaman majalah atau jurnal yang rapi. Tipografi jadi pusat desain, foto besar tanpa kotak, bagian dipisah garis tipis, bukan card.

Satu hal yang dibuat menonjol: **judul besar di hero dan foto lebar**. Semua elemen lain dibuat tenang.

Audiens: calon mahasiswa, orang tua, dan mitra. Tugas utama situs: menjelaskan prodi IAT dengan jelas dan mengarahkan orang untuk mendaftar atau menghubungi prodi.

## 2. Nama dan konten

- Nama prodi: **IAT**. Semua kemunculan "PIAUD" harus diganti: teks, judul tab, meta, alt logo, nama route, nama komponen, nama file.
- Buang semua konten khas PIAUD: APE, microteaching, parenting, RA/TK, PAUD, Jurnal PIAUDKU, "anak usia dini".
- **Dilarang mengarang data.** Nama pimpinan, dosen, NIDN, akreditasi, nomor telepon, alamat, mata kuliah, berita, visi misi harus datang dari satu file: `resources/js/data/site.ts`.
- Nilai yang belum ada diisi `null`. Bagian UI yang datanya `null` **tidak dirender** (jangan tampilkan placeholder, "Lorem ipsum", atau kotak "IMG").
- Satu sumber untuk data yang dipakai di banyak tempat: telepon, email, alamat, jam layanan, akreditasi, nama ketua prodi. Tidak boleh ditulis ulang di tiap halaman.
- Di akhir pekerjaan, tulis daftar data yang masih `null`.

## 3. Warna

Dasarnya tetap hijau emerald dan ivory seperti sebelumnya, dengan penyesuaian kecil: ivory lebih dingin (agak hijau), terracotta diganti kuningan (brass) yang lebih tenang.

| Token | Hex | Fungsi |
|---|---|---|
| `--paper` | `#F3F5EC` | latar utama |
| `--surface` | `#E6EBDF` | latar section selang-seling |
| `--ink` | `#13211B` | teks utama |
| `--muted` | `#4B5A52` | teks pendukung, caption |
| `--emerald` | `#0E4A3C` | tombol utama, judul, link |
| `--emerald-deep` | `#082F26` | footer, section gelap |
| `--brass` | `#B07D1F` | garis aksen, fokus, sorotan kecil |
| `--brass-text` | `#8A5F10` | teks aksen (kontras lebih aman) |
| `--line` | `#C9D1C2` | semua garis 1px |

Aturan:
- Tanpa gradient. Tanpa shadow. Tanpa glass.
- Brass dipakai hemat: garis pendek di bawah judul halaman, focus ring, hover link. Bukan untuk tombol besar.
- Tombol utama hanya satu warna: emerald. Jangan ada tombol utama dengan warna lain.
- Cek kontras teks minimal WCAG AA.

## 4. Tipografi

| Peran | Font | Catatan |
|---|---|---|
| Judul | **Newsreader** 500 dan 600 | selalu roman, tidak pernah italic |
| Isi | **Hanken Grotesk** 400, 500, 600 | |
| Arab | **Amiri** 400 | hanya untuk teks Arab (ayat, istilah), jika ada di data |

Muat dari Google Fonts dengan `display=swap`, hanya weight yang dipakai.

Skala:

| Elemen | Ukuran | Line-height |
|---|---|---|
| H1 hero | `clamp(2.75rem, 6vw, 5rem)` | 1.05 |
| H1 halaman dalam | `clamp(2.25rem, 4.5vw, 3.5rem)` | 1.1 |
| H2 | `clamp(1.75rem, 3vw, 2.5rem)` | 1.15 |
| H3 | `1.375rem` | 1.3 |
| Isi | `1.0625rem` (17px) | 1.7 |
| Caption, tanggal | `0.875rem` | 1.5 |

Aturan:
- Teks isi minimal 16px, tidak ada teks lebih kecil dari 14px.
- Lebar baris isi maksimal `68ch`.
- Rata kiri di semua tempat. Jangan center-align paragraf.
- Sentence case. **Tidak ada teks huruf kapital semua**, tidak ada tracking lebar.
- Jangan menyorot satu kata di judul dengan warna atau italic.

## 5. Layout dan bentuk

- Container maksimal `1200px`, padding samping `24px` (mobile) dan `48px` (desktop).
- Grid 12 kolom. Susunan **asimetris**: teks di 5 kolom, foto di 7 kolom, atau sebaliknya. Hindari semua baris berisi kolom sama besar.
- Jarak vertikal section: `96px` desktop, `64px` mobile. Skala spacing: 4, 8, 16, 24, 40, 64, 96, 128.
- Section dipisah dengan **garis 1px `--line`** dan selang-seling `--paper` / `--surface`. Bukan dengan card.
- **Tidak ada card di dalam card.** Maksimal satu level pembungkus, dan hanya jika benar-benar perlu (contoh: form).
- Radius: `2px` untuk tombol dan input, `0` untuk foto. Border `1px solid var(--line)`.
- Foto besar, tanpa bingkai, dengan caption satu baris di bawahnya (`--muted`).
- Ikon: satu set saja (Lucide), garis tipis, hanya kalau menggantikan kata (telepon, lokasi, WhatsApp). Dilarang emoji sebagai ikon.

## 6. Bahasa dan teks (penting)

Teks adalah bagian desain. Setiap kalimat harus jelas dibaca oleh calon mahasiswa.

**Dilarang:**
- Label kecil di atas judul (eyebrow) seperti "TENTANG KAMI", "KABAR KAMPUS".
- Label huruf kapital, label bertitik tengah (`A · B · C`), label berformat `KATA — pecahan`.
- Slogan kabur: "Mendidik Generasi, Menumbuhkan Peradaban", "Layanan Unggulan", "Akses Cepat Portal", "Ekosistem Akademik", "Generasi Emas".
- Tanda panah di akhir teks link atau tombol (`→`).
- Badge, tag, dan chip dekoratif.
- Teks yang diulang di banyak halaman (blok ajakan yang sama muncul di tiap halaman).

**Wajib:**
- H1 beranda menyebut apa ini: "Program Studi IAT" dan nama institusi. Kalimat di bawahnya menjelaskan apa yang dipelajari, konkret dan satu kalimat.
- Tombol berisi kata kerja yang jelas: "Daftar sekarang", "Lihat kurikulum", "Tanya lewat WhatsApp", "Baca selengkapnya", "Kirim pesan".
- Menu: Beranda, Profil, Kurikulum, Dosen, Berita, Kontak. Tombol di navbar: "Daftar".
- Judul section menyebut isinya: "Dosen", "Berita terbaru", "Mata kuliah", "Hubungi kami". Bukan kiasan.
- Tanggal ditulis `2 Desember 2026`.
- Satu halaman, satu ajakan utama. Halaman Kontak tidak punya blok ajakan tambahan.

## 7. Komponen

**Navbar**
- Tinggi 72px, latar `--paper`, garis bawah 1px. Logo + "IAT" dan nama institusi di kiri, menu di tengah-kanan, tombol "Daftar" di kanan.
- Tidak ada top bar. Telepon dan email ada di footer dan halaman Kontak.
- Menu aktif ditandai garis brass 2px di bawah teks.
- Mobile: menu tertutup dalam panel penuh layar.

**Tombol**
- Utama: latar emerald, teks putih, radius 2px, padding `14px 24px`.
- Sekunder: teks emerald dengan garis bawah 1px, tanpa kotak.

**Judul section**: H2 + satu kalimat penjelas (opsional). Rata kiri. Tidak ada label di atasnya.

**Figure**: foto + caption. Rasio konsisten per kelompok (hero 16:10, dosen 4:5, berita 3:2).

**Tabel mata kuliah**: tabel polos, garis horizontal tipis, tanpa zebra, tanpa badge kategori. Kolom: Kode, Mata kuliah, SKS. Penomoran semester (1 sampai 8) boleh karena memang berurutan.

**Dosen**: grid foto potret 4:5 tanpa card. Di bawahnya nama (H3), jabatan, bidang keahlian dalam teks biasa.

**Berita**: item pertama besar (foto 7 kolom + judul + ringkasan), sisanya daftar baris (tanggal, judul, ringkasan satu baris) dipisah garis.

**Form**: label di atas input, input dengan garis bawah atau border 1px, error ditulis jelas ("Nomor WhatsApp harus berisi angka").

**Footer**: latar `--emerald-deep`, teks `--paper`. Tiga kolom: identitas + alamat, navigasi, kontak. Tidak ada blok ajakan besar di footer.

**Tombol WhatsApp melayang**: satu saja, kecil, pojok kanan bawah. Tombol scroll-ke-atas dihapus.

## 8. Halaman

Wireframe kasar (rata kiri, asimetris).

**Beranda**
```
[navbar]
H1 besar (7 kol)                     | foto lebar (5 kol)
kalimat penjelas + [Daftar sekarang] [Lihat kurikulum]
-----------------------------------------------------
Tentang prodi: foto (6) | paragraf pendek + link ke Profil (5)
-----------------------------------------------------
Mata kuliah / kurikulum ringkas: daftar baris dengan link
-----------------------------------------------------
Berita terbaru: 1 besar + 3 baris
-----------------------------------------------------
Dosen: 4 potret + link "Lihat semua dosen"
-----------------------------------------------------
Satu ajakan penutup (judul + tombol)
[footer]
```

**Profil**: judul halaman, sambutan ketua prodi (foto + kutipan + teks), visi, misi (daftar bernomor hanya jika misi memang berurutan), legalitas dan akreditasi sebagai tabel dua kolom polos.

**Kurikulum**: judul halaman, ringkasan angka dalam satu baris teks (total SKS, lama studi, gelar), tab semester atau tingkat dengan tabel mata kuliah, profil lulusan sebagai daftar teks.

**Dosen**: judul halaman, grid dosen. Halaman detail hanya jika data tersedia.

**Berita**: daftar berita + halaman detail (judul, tanggal, foto, isi dengan lebar baris 68ch).

**Kontak**: judul halaman, alamat/telepon/WhatsApp/jam layanan sebagai daftar teks, form, peta. FAQ (jika ada) full width di bawah, berbentuk accordion. Tanpa blok ajakan tambahan.

## 9. Micro animation

Tujuan: memberi umpan balik dan satu momen pembuka. Bukan hiasan di mana-mana.

Easing: `cubic-bezier(0.2, 0.7, 0.2, 1)`. Durasi UI: `150ms` sampai `250ms`. Momen pembuka: `600ms` sampai `900ms`.

| Di mana | Animasi |
|---|---|
| Hero (sekali saat halaman dimuat) | Judul muncul per baris (naik 12px + fade, jeda 80ms antar baris), foto terbuka dengan `clip-path` dari bawah ke atas |
| Link teks | garis bawah tergambar dari kiri ke kanan saat hover |
| Menu navbar | garis brass bergeser ke menu aktif atau yang di-hover |
| Navbar saat scroll | tinggi mengecil dari 72px ke 60px, muncul garis bawah |
| Tombol utama | latar menggelap sedikit saat hover, menekan `scale(0.98)` saat diklik |
| Tab semester | indikator garis bergeser, isi tabel berganti dengan fade 150ms |
| Accordion FAQ | tinggi membuka halus, ikon plus berputar jadi minus |
| Input form | garis bawah berubah ke brass dan label menaik saat fokus |
| Foto di Berita dan Dosen | hanya saat hover: foto zoom `scale(1.03)` dalam wadah yang di-`overflow: hidden` |
| Foto yang masuk layar | maksimal sekali per foto, reveal `clip-path` tipis; tidak ada fade-slide di setiap section |
| Menu mobile | panel turun dari atas, item menu muncul berurutan |
| Tombol WhatsApp | muncul setelah scroll 300px dengan fade + naik 8px |

Aturan wajib:
- Gunakan hanya `transform` dan `opacity` (dan `clip-path`) agar halus.
- Hormati `prefers-reduced-motion: reduce`: matikan semua animasi non-esensial.
- Tanpa library animasi berat. Cukup CSS dan `IntersectionObserver`.
- Tidak ada animasi yang berulang terus-menerus.
- Jangan menambah animasi di luar tabel ini.

## 10. Token CSS (taruh di `resources/css/app.css`)

```css
:root {
  --paper: #F3F5EC;
  --surface: #E6EBDF;
  --ink: #13211B;
  --muted: #4B5A52;
  --emerald: #0E4A3C;
  --emerald-deep: #082F26;
  --brass: #B07D1F;
  --brass-text: #8A5F10;
  --line: #C9D1C2;

  --font-heading: 'Newsreader', Georgia, serif;
  --font-body: 'Hanken Grotesk', system-ui, sans-serif;
  --font-arabic: 'Amiri', serif;

  --radius: 2px;
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --container: 1200px;
}

html { scroll-behavior: smooth; }
body {
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 1.0625rem;
  line-height: 1.7;
}
h1, h2, h3 {
  font-family: var(--font-heading);
  font-style: normal;
  font-weight: 600;
  color: var(--emerald);
  letter-spacing: -0.01em;
}
:focus-visible { outline: 2px solid var(--brass); outline-offset: 3px; }

/* link: garis bawah tergambar */
.link {
  color: var(--emerald);
  background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
  transition: background-size 250ms var(--ease);
}
.link:hover { background-size: 100% 1px; }

/* tombol */
.btn-primary {
  background: var(--emerald);
  color: #fff;
  padding: 14px 24px;
  border-radius: var(--radius);
  font-weight: 600;
  transition: background-color 200ms var(--ease), transform 150ms var(--ease);
}
.btn-primary:hover { background: var(--emerald-deep); }
.btn-primary:active { transform: scale(0.98); }

/* animasi pembuka hero */
@keyframes rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes open-up { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0 0 0 0); } }
.hero-line { opacity: 0; animation: rise 700ms var(--ease) forwards; }
.hero-line:nth-child(2) { animation-delay: 80ms; }
.hero-line:nth-child(3) { animation-delay: 160ms; }
.hero-photo { animation: open-up 900ms var(--ease) 200ms both; }

/* zoom foto saat hover */
.photo-wrap { overflow: hidden; }
.photo-wrap img { transition: transform 500ms var(--ease); }
.photo-wrap:hover img { transform: scale(1.03); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .hero-line { opacity: 1; }
}
```

## 11. Standar kualitas

- Responsif dari 360px sampai desktop. Cek 390px, 768px, 1280px.
- Fokus keyboard terlihat di semua elemen interaktif.
- Semua gambar punya `alt` yang bermakna. Foto memakai `loading="lazy"` kecuali foto hero.
- Tidak ada scroll horizontal. Tabel lebar discroll di dalam wadahnya sendiri.
- Judul tab dan meta description memakai nama IAT.

## 12. Daftar periksa sebelum selesai

- [ ] Tidak ada kata "PIAUD", "APE", "microteaching", "parenting", "PAUD" tersisa.
- [ ] Tidak ada eyebrow, label huruf kapital, titik tengah, atau panah di teks.
- [ ] Tidak ada card di dalam card, tidak ada shadow, tidak ada gradient.
- [ ] Tidak ada placeholder terlihat ("IMG", "probe", "Lorem").
- [ ] Telepon, email, alamat, akreditasi, ketua prodi hanya ditulis di `site.ts`.
- [ ] Setiap halaman punya satu ajakan utama saja.
- [ ] Animasi hanya yang ada di bagian 9, dan `prefers-reduced-motion` bekerja.
- [ ] Daftar data yang masih `null` sudah dilaporkan.
