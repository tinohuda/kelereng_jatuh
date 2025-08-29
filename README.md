# Simulasi Kelereng Jatuh

Proyek ini adalah aplikasi web sederhana untuk mensimulasikan dan memvisualisasikan kelereng yang jatuh berdasarkan hukum fisika dasar. Pengguna dapat mengatur berbagai parameter untuk melihat bagaimana mereka memengaruhi perilaku kelereng.

## Fitur

-   **Animasi Real-time:** Menggunakan `requestAnimationFrame` untuk animasi yang mulus dan efisien.
-   **Parameter yang Dapat Disesuaikan:**
    -   **Ketinggian:** Mengatur titik awal jatuh kelereng dalam satuan meter.
    -   **Gravitasi:** Mengubah percepatan gravitasi untuk mensimulasikan lingkungan yang berbeda (misalnya, Bumi, Bulan).
    -   **Daya Pantul (Koefisien Restitusi):** Mengontrol seberapa tinggi kelereng akan memantul setelah menyentuh tanah.
-   **Antarmuka Pengguna Sederhana:** Kontrol yang jelas dan mudah digunakan untuk memulai dan mengatur ulang simulasi.

## Cara Menjalankan

1.  Unduh semua file (`index.html`, `style.css`, `script.js`) ke dalam satu direktori.
2.  Buka file `index.html` di browser web modern apa pun (seperti Chrome, Firefox, atau Edge).
3.  Ubah parameter di panel kontrol sesuai keinginan.
4.  Klik tombol **"Mulai Simulasi"** untuk melihat kelereng jatuh.
5.  Klik **"Reset"** untuk mengembalikan kelereng ke posisi awal.

## Struktur File

-   `index.html`: Berisi struktur dasar halaman, termasuk area simulasi dan panel kontrol.
-   `style.css`: Mengatur semua gaya visual, tata letak, dan tampilan kelereng.
-   `script.js`: Mengandung semua logika untuk fisika, animasi, dan interaksi pengguna.
-   `README.md`: File ini (dokumentasi).

## Konsep Fisika

Simulasi ini didasarkan pada rumus gerak lurus berubah beraturan (GLBB) untuk benda jatuh:

1.  **Percepatan:** Satu-satunya gaya yang bekerja pada kelereng adalah gravitasi (diabaikan gesekan udara). Kecepatan kelereng bertambah seiring waktu karena percepatan ini.
    -   `kecepatan_baru = kecepatan_lama + gravitasi * delta_waktu`

2.  **Posisi:** Posisi vertikal kelereng dihitung berdasarkan kecepatannya.
    -   `posisi_baru = posisi_lama - kecepatan * delta_waktu`

3.  **Pantulan (Restitusi):** Ketika kelereng menyentuh tanah, kecepatannya dibalik dan dikalikan dengan *koefisien restitusi*.
    -   `kecepatan_setelah_pantulan = -kecepatan_sebelum_pantulan * koefisien_restitusi`
    -   Nilai `1` berarti pantulan elastis sempurna (tidak ada energi yang hilang).
    -   Nilai `0` berarti pantulan tidak elastis sempurna (kelereng berhenti total).
