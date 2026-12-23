<p align="center">
  <img src="docs/banner.png" alt="ChildCare Arunika" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-Android-3E7C59" alt="Android">
  <img src="https://img.shields.io/badge/versi-v1.6.7-E8A33D" alt="Versi v1.6.7">
  <img src="https://img.shields.io/badge/lisensi-MIT-3E7C59" alt="Lisensi MIT">
  <img src="https://img.shields.io/badge/data-100%25%20lokal-E8A33D" alt="Data 100% lokal">
</p>

# ChildCare Arunika

**Pendamping tumbuh kembang anak usia 0–5 tahun, berbahasa Indonesia, berbasis bukti, dan 100% lokal.**

ChildCare Arunika membantu orang tua memantau pertumbuhan dan perkembangan anak dari bayi baru lahir sampai usia 5 tahun. Isinya disusun dari pedoman resmi dan penelitian, bukan sekadar "katanya": standar pertumbuhan WHO, Buku KIA dan SDIDTK/KPSP Kemenkes, jadwal imunisasi Kemenkes dan IDAI, pedoman MPASI WHO 2023, serta milestone CDC. Setiap tips dan mitos dilengkapi label sumbernya.

Aplikasi ini ringan (APK sekitar 222 KB), tanpa akun, tanpa iklan, dan **tanpa izin internet**. Semua data anak hanya tersimpan di perangkat.

## Unduh

APK resmi tersedia di halaman [Releases](https://github.com/hanjayas/childcare-arunika/releases/latest). Unduh berkas `ChildCare-Arunika-v1.6.7.apk`, lalu pasang di Android (aktifkan "izinkan dari sumber ini" bila diminta). Memasang versi baru menimpa versi lama dan data tetap utuh.

## Cuplikan layar

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/beranda.png" width="300" alt="Beranda"><br><b>Beranda</b></td>
    <td align="center" width="50%"><img src="docs/screenshots/tumbuh.png" width="300" alt="Tumbuh"><br><b>Tumbuh (kurva WHO)</b></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/mpasi.png" width="300" alt="MPASI"><br><b>MPASI</b></td>
    <td align="center" width="50%"><img src="docs/screenshots/imunisasi.png" width="300" alt="Imunisasi"><br><b>Imunisasi</b></td>
  </tr>
</table>

## Fitur

- **Beranda** — ringkasan usia anak (termasuk usia koreksi untuk bayi prematur), berat dan tinggi terakhir beserta z-score BB/U, imunisasi berikutnya, progres milestone, ide stimulasi harian, dan catatan hari ini.
- **Tumbuh** — kurva pertumbuhan WHO dengan garis median, −2 SD, dan +2 SD; z-score dan klasifikasi BB/U, TB/U, BB/TB, lingkar kepala, dan IMT menurut umur; kecepatan kenaikan berat; panduan cara mengukur yang benar.
- **Kembang** — milestone usia 2–60 bulan dalam empat domain (motorik kasar, motorik halus, bicara/bahasa, sosial/kemandirian), pra-skrining ala KPSP, ide stimulasi harian, dan daftar tanda bahaya (red flags).
- **MPASI** — tahapan 6–8, 9–11, dan 12–23 bulan menurut WHO 2023 dan IDAI; 24 bahan makanan lokal dengan panduan penyajian, penanda zat besi dan alergen; catatan makanan yang sudah dicoba dan reaksi alergi; resep padat gizi.
- **Imunisasi** — 28 jadwal vaksin usia 0–5 tahun, membedakan vaksin program Kemenkes dan vaksin tambahan rekomendasi IDAI; centang dan tanggal pemberian, penanda terlambat/kejar, dan pengingat 3 hari sebelum jadwal berikutnya.
- **Catat** — catatan cepat ASI, susu formula, pompa, popok, tidur, makan, obat/vitamin, dan suhu; statistik harian, mingguan, bulanan, dan tahunan yang menyesuaikan usia anak, dengan grafik garis dan riwayat per tanggal.
- **Mitos vs Fakta** — 12 mitos pengasuhan yang umum di Indonesia, dibahas dengan penjelasan dan label sumber.
- **Menu** — profil banyak anak, laporan untuk dokter yang bisa dibagikan, ekspor/impor cadangan JSON, kunci PIN opsional, dan daftar sumber.

## Privasi

- Tidak ada izin `INTERNET`; aplikasi tidak bisa mengirim data ke mana pun.
- Tidak ada akun, analitik, iklan, atau penjualan suplemen.
- Izin yang dipakai hanya notifikasi, mulai ulang pengingat setelah perangkat menyala, dan getar.
- Data tersimpan lokal di perangkat; cadangan dibuat manual lewat ekspor JSON.

## Catatan medis

ChildCare Arunika adalah alat bantu pencatatan dan edukasi, **bukan pengganti** dokter anak, posyandu, Buku KIA, atau skrining resmi KPSP. Aplikasi ini tidak mendiagnosis. Bila ada tanda bahaya atau keraguan soal tumbuh kembang anak, segera konsultasikan ke fasilitas kesehatan. Jadwal imunisasi di dalam aplikasi mengikuti program Kemenkes dan rekomendasi IDAI saat versi ini dibuat; konfirmasikan jadwal terbaru ke fasilitas kesehatan atau dokter anak.

## Teknologi

- Android native (Java) dengan WebView; antarmuka HTML/CSS/JavaScript satu berkas yang tertanam di dalam APK.
- Font Playfair Display dan Plus Jakarta Sans tertanam offline (SIL Open Font License).
- Data LMS standar pertumbuhan WHO tertanam di `src/who-lms.json`.
- Ikon SVG buatan sendiri; ikon launcher anime line-art tunas ditadah dua tangan di atas pastel sage.
- Splash screen animasi native (matahari terbit dan tunas tumbuh) yang selesai sebelum masuk menu.
- Tanpa Gradle: build manual memakai `aapt2`, `javac`, `d8`, `zipalign`, dan `apksigner`.

## Struktur proyek

```text
app/src/main/
  AndroidManifest.xml
  java/id/my/arunikagroup/childcare/   kode Android (aktivitas, splash, pengingat)
  res/                                  ikon launcher dan tema
src/
  app.html                              kerangka dan gaya antarmuka
  app.js                                logika aplikasi dan konten
  fonts.css                             font tertanam
  who-lms.json                          data LMS WHO
tools/
  build_html.py                         merakit HTML satu berkas
  make_icon.py                          membuat ikon launcher dari icon-source.png
  make_fonts.py                         membuat fonts.css dari paket Fontsource
  extract_who.mjs                       mengekstrak data LMS WHO
docs/                                   banner, ikon, dan cuplikan layar
build.sh                                skrip build APK
```

## Build sendiri

Prasyarat: JDK 17, Android SDK build-tools 35.0.0 dan platform android-35, Python 3 dengan Pillow.

1. Buat keystore sendiri, misalnya `childcare.keystore` dengan alias `childcare`, dan simpan kata sandinya di berkas `KEYSTORE.txt` (jangan pernah di-commit).
2. Sesuaikan jalur JDK dan Android SDK di `build.sh` bila perlu (atau set `JAVA_HOME` dan `ANDROID_HOME`).
3. Jalankan `./build.sh`. APK hasil build ada di `ChildCare-Arunika-v1.6.7.apk` pada folder proyek.

Catatan: `src/fonts.css` sudah disertakan, jadi langkah font tidak wajib. `tools/make_fonts.py` hanya diperlukan bila ingin membuat ulang font dari paket Fontsource.

## Sumber

- WHO Child Growth Standards 2006 (0–5 tahun).
- Kemenkes RI: Buku KIA, SDIDTK/KPSP, dan program imunisasi nasional.
- IDAI: jadwal imunisasi anak 0–18 tahun dan panduan MPASI.
- WHO Guideline for Complementary Feeding of Infants and Young Children 2023.
- CDC Developmental Milestones.
- AAP: panduan tidur, layar, dan keamanan anak.

## Lisensi

Kode sumber berlisensi [MIT](LICENSE), Copyright (c) 2026 Arunika Group. Nama "Arunika", nama aplikasi, dan logo/ikon tidak ikut dilisensikan. Font Playfair Display dan Plus Jakarta Sans berlisensi SIL Open Font License. Data pertumbuhan adalah standar WHO.

Dibuat oleh **Arunika Group**. Dukung pengembangan lewat [Saweria](https://saweria.co/jelipopo).
