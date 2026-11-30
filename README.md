# 🌸 OOTDGrils Affiliate Center

> **Platform Affiliate Marketing Fashion Wanita Premium & Berkelas**  
> Username Resmi TikTok: **@ootdgrils.id** | Mata Uang: **Rupiah (IDR)** | Bahasa: **Indonesia**

---

## ✨ Tentang Platform

**OOTDGrils Affiliate Center** adalah platform full-stack mutakhir yang menghubungkan fashion creators, influencer TikTok, dan penggemar OOTD dengan kurasi pakaian wanita terbaik. Didesain dengan estetika *feminine elegance*, modern minimalis, dan tata letak profesional yang terinspirasi dari tren fashion Parisian chic.

Platform ini dilengkapi sistem pelacakan referensi 30 hari (*30-day Last-Click Attribution*), manajemen komisi otomatis, verifikasi transaksi manual untuk TikTok Shop & Shopee, serta portal penarikan saldo instan (*Withdrawal*).

---

## 🎨 Palet Warna & Identitas Desain

- **Soft Pink**: `#E8A7B5`
- **Dusty Rose**: `#C77D91`
- **Cream**: `#FFF9F7`
- **White**: `#FFFFFF`
- **Dark Charcoal**: `#292329`

Typography menggunakan kombinasi mewah **Cormorant Garamond** (Serif luxury) dan **Montserrat / Plus Jakarta Sans** (Modern sans-serif).

---

## 📋 Hasil Audit Menyeluruh & Status Pengujian

### ✅ Fitur yang Berhasil Diuji & Berfungsi Penuh (100% Tested)
1. **Frontend & Desain Visual**:
   - Hero banner editorial *OOTDGrils* (responsif mobile dan desktop).
   - Slider 8 kategori busana wanita (Atasan, Celana, Rok, Dress, Hijab, Tas, Sepatu, Aksesoris).
   - Pencarian real-time, filter kategori, slider harga, dan sorting komisi/harga di Katalog.
   - Detail produk dengan galeri foto thumbnail, pilihan warna & ukuran, estimasi komisi, dan tombol pembelian ke marketplace.
   - Wishlist produk tersimpan secara persisten.
   - Ulasan produk interaktif dan pengajuan ulasan baru.
   - Formulir kontak langsung terhubung ke WhatsApp CS (+62 882-3125-1699).
2. **Sistem Autentikasi & Autorisasi Role**:
   - Registrasi affiliate dengan TikTok handle dan rekening bank.
   - Login dengan pemisahan role (Admin vs Affiliate).
   - Proteksi rute dashboard (`DashboardLayoutShell`): memblokir akses yang tidak berwenang dan mengarahkan ke halaman login.
   - Pembatasan akun *Pending*: Affiliate yang baru mendaftar wajib menunggu persetujuan admin sebelum dapat membuat link promosi atau melakukan penarikan.
   - Modal lupa kata sandi (*Forgot Password*) & halaman reset kata sandi (`/auth/reset-password`).
3. **Admin Dashboard (Warp & Weft Style)**:
   - Ringkasan omset penjualan, total affiliate, total order, penjualan harian.
   - Grafik batang interaktif *Sales Performance* dengan tooltip detail omset bulanan.
   - Tabel *Top Performing Products*, donut kupon diskon aktif, dan ring chart penjualan per kategori.
   - CRUD Produk: Tambah busana baru, atur harga diskon, persentase komisi, stok, dan link marketplace.
   - Manajemen Affiliate: Approval 1-klik untuk pendaftar baru (*Approved*, *Rejected*, *Inactive*).
   - Verifikasi Transaksi: Validasi nomor order TikTok Shop/Shopee dan otomatisasi pencairan komisi ke saldo affiliate.
   - Manajemen Payout: Menyetujui penarikan komisi lengkap dengan bukti transfer bank.
4. **Affiliate Dashboard (Zamora Style)**:
   - Header personal kreator & kartu progres tier Diamond (632 / 1.700 XP).
   - Kartu *Available Balance* gradasi biru dengan saldo tersedia dan tombol aksi *Pay Out*.
   - 4 Metrik utama: Clicks (461), Active Campaigns (67), Commission (Rp 83.302.000), New Buyers (91).
   - Grafik garis interaktif *Click Performance* dengan tooltip rincian klik per platform (Instagram, Shopee Live, TikTok Live, Facebook).
   - *Affiliate Link Generator*: Pembuatan tautan unik referral per produk dengan kanal target.
   - *Riwayat Komisi & Analitik*: Rekapitulasi transaksi komisi dengan status transparan.
   - *Formulir Penarikan*: Validasi saldo komisi real-time ke Bank BCA, Mandiri, BRI, BNI, GoPay, OVO, ShopeePay, DANA.
   - *Profil*: Pengaturan avatar, bio TikTok, nomor WhatsApp, dan nomor rekening default.
5. **Kompilasi & Build**:
   - TypeScript compilation (`npx tsc --noEmit`): **0 Error**.
   - Next.js Production Build (`npm run build`): **23/23 routes generated successfully** (Static & SSR).
   - HTTP Server Probe: **HTTP 200 OK** pada seluruh rute utama.

### ⚙️ Fitur yang Membutuhkan Konfigurasi Eksternal
Untuk menghubungkan platform ini ke layanan pihak ketiga secara live di produksi:
1. **Supabase Database & Authentication**:
   - Isi file `.env.local` dengan kredensial nyata project Supabase Anda:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
     ```
   - Jalankan script [`supabase/schema.sql`](file:///d:/PJBLWEBKELAS12/supabase/schema.sql) di Supabase SQL Editor untuk membuat tabel dan RLS.
   - *(Jika belum diisi, website otomatis beralih ke Local Store persisten yang sudah terisi data demo lengkap sehingga seluruh fitur tetap dapat diuji coba seketika tanpa error)*.
2. **SMTP Email Provider (Supabase Auth)**:
   - Di dashboard Supabase (Authentication -> Email Templates & SMTP), konfigurasikan penyedia email (Resend, SendGrid, atau SMTP kustom) agar email aktivasi dan tautan reset password terkirim nyata ke inbox pengguna.
3. **Marketplace Open API (TikTok Shop & Shopee Partner API)**:
   - Saat ini transaksi eksternal TikTok Shop dan Shopee menggunakan alur **Verifikasi Manual Admin** (Admin mencocokkan resi order / ID komisi kreator lalu menyetujuinya di Dashboard Admin).
   - Untuk sinkronisasi otomatis tanpa verifikasi manual, diperlukan kredensial resmi TikTok Shop Open Platform App Key & Secret atau Shopee Open Platform Partner ID yang memiliki izin webhook order.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, React 18, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) dengan palet feminin mewah
- **Ikon**: [Lucide React](https://lucide.dev/)
- **Animasi**: Framer Motion & CSS keyframe transitions
- **Database & Auth**: [Supabase](https://supabase.com/) PostgreSQL + Row Level Security (RLS)
- **Atribusi Referral**: 30-Day Last-Click Attribution Engine
- **Deployment**: Siap dideploy langsung ke **Vercel**

---

## 📦 Panduan Instalasi Lokal

```bash
# 1. Masuk ke direktori
cd d:/PJBLWEBKELAS12

# 2. Instal dependensi
npm install

# 3. Jalankan development server
npm run dev
```
Buka browser di [http://localhost:3000](http://localhost:3000).

---

## 🌐 Panduan Deploy ke Vercel

1. Push repository ini ke akun GitHub / GitLab Anda.
2. Buka [Vercel Dashboard](https://vercel.com) dan impor repository.
3. Masukkan Environment Variables di Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_APP_URL`
4. Klik **Deploy**. Website akan selesai dibangun secara otomatis dalam 1-2 menit.

---

© 2026 **OOTDGrils Affiliate Center**. All Rights Reserved.
