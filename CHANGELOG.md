# Changelog

Semua perubahan penting pada proyek ini dicatat di berkas ini. Format mengikuti
[Keep a Changelog](https://keepachangelog.com/id/1.1.0/), dan versi mengikuti
[Semantic Versioning](https://semver.org/lang/id/).

## [1.0.0] - 2026-12-23

### Ditambahkan

- Dashboard IoT Sentra berbasis React 19, TypeScript, Vite, dan React Router
  untuk memantau telemetri serta mengendalikan perangkat dari satu antarmuka,
  mencakup halaman autentikasi, ringkasan perangkat, kontrol dan pemantauan
  perangkat, serta pengaturan zona, perangkat, channel, dan akun.
- Widget **Asisten Suara** global dengan input suara Web Speech API (cadangan
  input teks), riwayat percakapan yang dapat dihapus satu per satu atau seluruhnya,
  dan kartu konfirmasi aksi aktuator sebelum command dikirim ke perangkat.
- Tombol override untuk channel berjenis status dengan label enum yang dapat
  dikustomisasi per channel lewat form **Pengaturan → Perangkat → Kelola**.
- Tampilan dashboard bertema navy **Deep Space IoT** dengan panel kaca, indikator
  live, kartu statistik, gauge, dan switch yang responsif.
- Ikon merek dan favicon memakai `public/favicon.svg` pada sidebar, halaman
  autentikasi, dan tab browser.

### Diubah

- Header, isi tabel, badge, dan tombol aksi pada halaman **Zona** serta
  **Perangkat** dirata-tengahkan.
- Judul panel asisten di kanan bawah menjadi **Agen Asisten**.

### Diperbaiki

- Rute SPA seperti `/pengaturan/zona` tidak lagi menghasilkan 404 saat di-refresh
  di Vercel berkat rewrite di `vercel.json` ke `/index.html`.
