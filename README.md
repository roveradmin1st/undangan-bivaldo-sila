# Undangan Pernikahan Online — Bivaldo & Sila

Website undangan pernikahan digital **100% statis** (tanpa backend maupun database) untuk **Bivaldo Aprian Munthe & Sila Ariska** (Rabu, 03 Februari 2027 · Desa Ledong Barat, Kec. Aek Ledong, Kab. Asahan), siap di-host gratis melalui **GitHub + Vercel**.

## Fitur Utama
- **Transisi Pembukaan *Split Curtain* & Audio Fade-In:** Sampul pintu amplop terbelah kiri-kanan seirama *fade-in* musik pengiring dan *staggered reveal* halaman pembuka.
- **Personalisasi Nama Tamu via URL:** Tambahkan `?to=Nama+Tamu` pada tautan undangan (contoh: `https://domain-anda.vercel.app/?to=Muda-Mudi+Dusun+5`).
- **Kisah Perjalanan (*Love Story*) & Hitung Mundur:** 3 babak cerita perjalanan, hitung mundur real-time, serta kalender mini Februari 2027.
- **Jadwal, Peta Lokasi, & Simpan Kalender (`.ics`):** Detail Akad & Resepsi lengkap dengan tautan Google Maps dan unduhan pengingat kalender langsung di ponsel.
- **Kolase Galeri Majalah & Lightbox *Swipe*:** 8 potret pre-wedding dalam tata letak asimetris dengan dukungan geser jari (*touch swipe*) di ponsel.
- **Amplop Digital & Ucapan WhatsApp:** 5 rekening/dompet digital dengan tombol salin sekali klik, serta form kirim ucapan yang langsung mengarah ke WhatsApp Sila Ariska.

## Mengubah Konten & Domain OpenGraph
- Seluruh konten teks, jadwal, nomor rekening, dan tujuan WhatsApp tersimpan terpusat di [`src/data/invitation.ts`](src/data/invitation.ts).
- Setelah mendapatkan URL produksi dari Vercel, perbarui properti `site` di [`astro.config.mjs`](astro.config.mjs) agar gambar preview tautan WhatsApp (`og:image`) tampil tepat.

## Perintah Lokal
```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run check
npm.cmd run build
```

## Deploy Gratis ke GitHub & Vercel
1. Hubungkan remote GitHub Anda dan push branch `main`:
   ```powershell
   git remote add origin https://github.com/lostwar21/<nama-repo>.git
   git push -u origin main
   ```
2. Masuk ke [Vercel](https://vercel.com) → **Add New Project** → impor repository GitHub tersebut → klik **Deploy** (konfigurasi [`vercel.json`](vercel.json) sudah siap otomatis).
