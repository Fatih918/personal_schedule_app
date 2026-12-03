# Search Console dan monitoring SEO

Dokumen ini menjelaskan setup Google Search Console untuk domain produksi Personal Schedule. Integrasi ini tidak mengirim data pengguna ke Google; Search Console membaca halaman publik yang dapat di-crawl.

## Properti yang digunakan

- URL produksi: https://personalscheduleapp.vercel.app/
- Properti yang disarankan untuk verifikasi HTML tag: URL-prefix `https://personalscheduleapp.vercel.app/`
- Sitemap: https://personalscheduleapp.vercel.app/sitemap.xml
- Robots: https://personalscheduleapp.vercel.app/robots.txt

Pilih properti URL-prefix jika menggunakan meta-tag verification. Properti Domain memerlukan verifikasi DNS TXT dan tidak menggunakan meta tag ini.

## Verifikasi Search Console

1. Buka [Google Search Console](https://search.google.com/search-console/) dan tambahkan properti URL-prefix `https://personalscheduleapp.vercel.app/`.
2. Pilih metode **HTML tag**. Dari tag yang diberikan Google, salin hanya nilai atribut `content`, bukan seluruh tag HTML.
3. Tambahkan nilai tersebut sebagai environment variable `GOOGLE_SITE_VERIFICATION` di Vercel untuk environment Production. Jangan commit token ke repository atau menaruhnya di kode client.
4. Redeploy production agar metadata terbaru dirender.
5. Kembali ke Search Console dan klik **Verify**. Metadata Next.js akan menghasilkan meta tag verification pada halaman publik.
6. Setelah properti terverifikasi, buka **Sitemaps** dan submit `sitemap.xml`.

Jika verifikasi gagal, periksa bahwa token hanya berisi nilai content, environment variable dipasang pada project/domain yang benar, dan deployment production terbaru sudah selesai.

## Kebijakan indexing

- Halaman publik `/` adalah halaman yang diizinkan untuk diindeks.
- Sitemap saat ini hanya memuat homepage karena halaman itu satu-satunya halaman publik yang ditujukan untuk pencarian.
- `/app` dan `/login` harus tetap memakai metadata noindex.
- `/api/` tidak ditujukan untuk crawler dan diblokir melalui robots.txt.
- Jangan menambahkan dashboard, data aktivitas, atau URL yang membutuhkan autentikasi ke sitemap.

Robots.txt dan noindex memiliki fungsi berbeda. Jangan memblokir `/app` atau `/login` di robots.txt jika crawler masih perlu membaca directive noindex pada halaman tersebut.

## Pemeriksaan setelah deployment

1. Buka URL produksi dan periksa source HTML: canonical harus menunjuk ke homepage produksi.
2. Periksa `/robots.txt` dan pastikan sitemap URL benar.
3. Periksa `/sitemap.xml`: hanya URL publik yang memang ingin diindeks.
4. Periksa source `/app` dan `/login` untuk directive noindex.
5. Di Search Console, gunakan **URL Inspection** untuk homepage. Pastikan Google dapat mengambil halaman; setelah itu minta indexing jika tersedia. Permintaan indexing bukan jaminan halaman akan langsung atau pasti masuk hasil pencarian.
6. Setelah sitemap diproses, tinjau laporan **Page indexing** untuk error, warning, dan halaman yang dikecualikan.

## Monitoring performa

Tinjau laporan **Performance → Search results** secara berkala. Catat:

- Impressions: seberapa sering halaman tampil di hasil pencarian.
- Clicks dan CTR: klik organik dan rasio klik terhadap impressions.
- Average position: indikator posisi rata-rata, bukan peringkat tetap untuk semua pengguna.
- Queries: istilah pencarian yang benar-benar memunculkan halaman.
- Pages dan countries: distribusi performa berdasarkan halaman dan negara.

Gunakan rentang tanggal yang sebanding dan bandingkan periode sebelumnya. Pada situs baru, data dapat membutuhkan waktu untuk terkumpul; jangan mengambil kesimpulan dari volume yang masih sangat kecil.

## Batasan dan privasi

- Search Console adalah alat monitoring eksternal, bukan jaminan ranking atau indexing.
- Tidak ada API key atau service account yang diperlukan untuk alur verifikasi HTML tag ini.
- Jangan memasukkan token verifikasi, OAuth secret, database URL, maupun data aktivitas pengguna ke issue, commit, atau laporan publik.
- Perubahan `GOOGLE_SITE_VERIFICATION` bersifat opsional. Tanpa token, metadata verification tidak dirender dan aplikasi tetap berjalan normal.
