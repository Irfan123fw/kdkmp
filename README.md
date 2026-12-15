# Microsite KDKMP – Tepung Mocaf

Website microsite menggunakan Next.js App Router.

## 1. Persiapan
Pastikan Node.js versi 20.9 atau lebih baru sudah terpasang.

## 2. Jalankan di komputer
Buka terminal pada folder proyek, lalu jalankan:

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## 3. Ubah data koperasi, harga, berat, dan WhatsApp
Buka `app/page.tsx`, lalu ubah objek `site` di bagian paling atas:

- `cooperativeName`: nama resmi koperasi
- `village`: nama desa
- `whatsapp`: nomor WhatsApp admin dengan format internasional Indonesia, contoh `6281234567890` (tanpa +, spasi, atau tanda hubung)
- `products`: nama kemasan, berat, harga, dan keterangan

Harga dan berat yang disediakan saat ini hanya contoh/placeholder. Pastikan diganti dengan data resmi sebelum dipublikasikan.

## 4. Ganti logo
Letakkan logo resmi di `public/images/`, lalu edit bagian `Logo & Identitas KDKMP` di `app/page.tsx` untuk mengganti ikon daun sementara dengan komponen `Image`.

## 5. Ganti foto produk
Ganti file `public/images/tepung-mocaf-kdkmp.png` dengan foto produk asli (gunakan nama file yang sama), atau ubah path gambar di `app/page.tsx`.

## 6. Build untuk produksi
```bash
npm run build
npm run start
```

## 7. Deploy gratis ke Vercel
1. Buat akun di https://vercel.com
2. Unggah proyek ini ke repository GitHub.
3. Di Vercel pilih **Add New → Project**, lalu import repository.
4. Klik **Deploy**. Vercel akan memberikan URL publik, misalnya `nama-proyek.vercel.app`.

## 8. Tampilkan di Google Sites
1. Buka Google Sites dan edit situs Anda.
2. Pilih **Sisipkan (Insert) → Sematkan (Embed) → URL**.
3. Tempel URL publik dari Vercel.
4. Klik **Sisipkan**, atur ukuran area embed, lalu publikasikan Google Sites.

Catatan: Google Sites menampilkan website Next.js sebagai embed, bukan mengimpor source code menjadi elemen native Google Sites. Sebagian fitur navigasi atau tampilan dapat dipengaruhi oleh ukuran frame embed.
