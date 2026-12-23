# PROJECT.md — Nilai Desain Frontend Sentra

Dokumen ini mencatat nilai visual konkret yang dipakai dashboard Sentra agar
tampilan tetap konsisten lintas halaman dan komponen. Seluruh nilai berasal
dari token dan aturan aktual di `src/styles/index.css`.

## Arah Visual

- Tema: **Deep Space IoT** dengan palet navy gelap.
- Ciri utama: latar grid halus dan aurora biru/cyan, permukaan kaca (glass),
  border tipis kebiruan, glow cyan untuk aksen, dan glow hijau untuk status
  online/aktif.
- Semua animasi wajib menghormati `@media (prefers-reduced-motion: reduce)`.

## Warna

### Permukaan

| Peran             | Nilai                    |
| ----------------- | ------------------------ |
| Latar utama       | `#070d18`                |
| Latar lembut      | `#0b1424`                |
| Panel             | `#101c31`                |
| Panel sekunder    | `#15233c`                |
| Field input       | `#0a1526`                |
| Border dasar      | `#1e3050`                |
| Border kuat       | `#2a4066`                |
| Border kaca       | `rgba(56, 189, 248, 0.16)` |
| Garis grid latar  | `rgba(96, 165, 250, 0.045)` |

Latar body memakai lapisan berikut dari atas ke bawah: radial biru
`rgba(56, 189, 248, 0.17)`, radial cyan `rgba(34, 211, 238, 0.1)`, radial biru
`rgba(59, 130, 246, 0.07)`, grid vertikal/horizontal 44 px, lalu `#070d18`.

### Teks

| Peran             | Nilai     |
| ----------------- | --------- |
| Teks utama        | `#e8f0fb` |
| Judul halaman     | `#f3f8ff` |
| Teks redup        | `#8fa6c6` |
| Aksen cyan terang | `#67e8f9` |
| Teks sukses       | `#a7f3d0` |
| Teks peringatan   | `#fde68a` |
| Teks bahaya       | `#fecdd3` |

### Aksen & Semantik

| Peran             | Nilai     |
| ----------------- | --------- |
| Aksen utama       | `#38bdf8` |
| Aksen sekunder    | `#22d3ee` |
| Teks di atas aksen| `#04121d` |
| Sukses / online   | `#34d399` |
| Bahaya            | `#fb7185` |
| Peringatan        | `#fbbf24` |
| Info              | `#60a5fa` |

### Aksen Statistik (`--stat-rgb`)

| Kartu            | RGB             |
| ---------------- | --------------- |
| Total perangkat  | `56, 189, 248`  |
| Online           | `52, 211, 153`  |
| Offline          | `143, 166, 198` |
| Zona             | `96, 165, 250`  |

### Aksen Tile Channel (`--tile-rgb`)

| Jenis channel | RGB            |
| ------------- | -------------- |
| Sensor        | `56, 189, 248` |
| Aktuator      | `52, 211, 153` |
| Event         | `251, 191, 36` |
| Status        | `96, 165, 250` |

## Tipografi

- Font utama: `'Inter', 'Segoe UI Variable', 'Segoe UI', system-ui, -apple-system, sans-serif`.
- Font monospace: `'JetBrains Mono', 'Cascadia Code', ui-monospace, 'SFMono-Regular', monospace`.
- Ukuran body: `16px`, line-height `1.55`.
- Judul halaman: `clamp(1.6rem, 2.5vw, 2.1rem)`, line-height `1.2`, letter-spacing `-0.02em`.
- Judul section: `1.25rem`.
- Judul kartu: `1.02rem`.
- Nilai statistik: `2rem` (mobile `1.65rem`), weight `700`, tabular nums.
- Nilai channel: `1.8rem` (varian kecil `1.15rem`), weight `700`, tabular nums.
- Deskripsi halaman: `0.92rem`.
- Teks bantuan/catatan: `0.78rem`–`0.86rem`.
- Badge: `0.72rem`, weight `700`.
- Eyebrow: `0.72rem`, weight `700`, uppercase, letter-spacing `0.16em`.
- Bobot yang dipakai: `400`, `500`, `600`, `700`, `800`.

## Border, Outline, Radius, Bayangan

- Focus ring: `2px solid #38bdf8`, offset `2px`.
- Radius besar (`--radius`): `14px`.
- Radius kecil (`--radius-sm`): `10px`.
- Tile channel: `13px`.
- Modal: `16px`.
- Panel chat: `18px`.
- Shell autentikasi: `22px`.
- Badge/pill: `999px`.
- Bayangan kartu: `0 20px 46px rgba(2, 8, 20, 0.48)` ditambah highlight dalam `inset 0 1px 0 rgba(255, 255, 255, 0.035)`.
- Bayangan kartu statistik: `0 14px 34px rgba(2, 8, 20, 0.32)`.
- Glow aksen utama: `0 10px 26px rgba(56, 189, 248, 0.25)`.
- Glow sukses: `0 0 14px rgba(52, 211, 153, 0.16)`.

## Layout & Spacing

- Sidebar desktop: lebar `252px`, sticky, tinggi `100dvh`, padding `24px 18px`.
- Konten utama: `max-width: 1440px`, padding `32px clamp(20px, 4vw, 48px) 96px`.
- Jarak antar-blok halaman (`.page`): `24px`.
- Jarak grid statistik: `16px`.
- Jarak grid perangkat: `16px`.
- Jarak grid channel: `12px`.
- Padding kartu: header `20px 22px`, body `22px`; mobile `16px`.
- Padding kartu statistik: `18px 18px 17px`; mobile `15px`.
- Padding kartu perangkat: `18px 18px 18px 20px`.
- Padding tile channel: `15px 14px 14px`.
- Breakpoint:
  - `1100px`: detail grid menjadi 1 kolom, statistik 2 kolom, ringkasan grafik 2 kolom.
  - `900px`: sidebar menjadi header horizontal, konten padding `20px 16px 88px`, form 1 kolom.
  - `600px`: aksi halaman penuh, statistik tetap 2 kolom, channel 1 kolom, ringkasan grafik 1 kolom.

## Ukuran Elemen Penting

| Elemen                 | Ukuran                         |
| ---------------------- | ------------------------------ |
| Brand mark             | `36px` (besar `44px`)          |
| Avatar pengguna        | `34px`                         |
| Ikon statistik         | `34px` (mobile `30px`)         |
| Indikator Live         | tinggi minimum `38px`          |
| Tombol standar         | padding `10px 16px`            |
| Tombol kecil           | padding `6px 10px`             |
| Input / textarea       | padding `10px 12px`            |
| Switch                 | track `44px × 24px`, knob `18px` |
| Gauge                  | tinggi `8px`                   |
| Tombol asisten (FAB)   | `58px` (mobile `52px`)         |
| Panel asisten          | lebar maks `400px`, tinggi `min(620px, calc(100dvh - 126px))` |
| Dialog                 | lebar maks `480px`, tinggi maks `86dvh` |
| Daftar perintah        | tinggi maks `320px`            |

## Gerak & Animasi

- Transisi hover/tekan umum: `0.16s`–`0.18s` ease.
- Knob switch: `0.18s cubic-bezier(0.34, 1.56, 0.64, 1)`.
- Denyut indikator Live: `live-pulse 2.2s ease-out infinite`.
- Denyut titik online: `status-pulse 2.4s ease-in-out infinite`.
- Ring tombol asisten: `fab-ring 2.8s ease-out infinite`.
- Animasi indikator mengetik chat: `chat-blink 1.1s ease-in-out infinite`.
