# Context-Aware Smart Exam 📝🛡️

Aplikasi **Context-Aware Smart Exam** adalah platform simulasi E-Ujian cerdas yang dirancang untuk memenuhi tugas mata kuliah **Komputasi Pervasif (Pervasive Computing)**. Sistem ini memanfaatkan sensor software (Web API) untuk mengenali konteks lingkungan dan perilaku peserta ujian secara *real-time* guna meminimalkan tindakan kecurangan.

---

## 📌 Anggota Tim / Pembuat
* **Nama:** Artha Akbarrullah Sawiran  
* **NIM:** 230741109  
* **Mata Kuliah:** Komputasi Pervasif  

---

## 🌟 Fitur Utama (Pervasive & Context-Aware Features)

Aplikasi ini menerapkan konsep *context-awareness* (kesadaran konteks) melalui beberapa fitur berikut:

1. **Tab Visibility Monitor (Context: User Focus)**
   * Sistem mendeteksi kapan pengguna meninggalkan halaman ujian (membuka tab baru, meminimalkan browser, atau membuka aplikasi lain) menggunakan *Page Visibility API*.
   * **Toleransi:** Maksimal 3 kali perpindahan tab. Jika melanggar, ujian akan otomatis dikunci dan jawaban langsung dikirim ke server.

2. **Idle & AFK Detector (Context: User Presence)**
   * Menggunakan sensor event (`mousemove`, `keydown`, `scroll`, `touchstart`) untuk mendeteksi keberadaan fisik peserta.
   * Jika tidak ada aktivitas selama **20 detik**, status pengguna berubah menjadi **AFK (Away From Keyboard)**.
   * **Kelebihan:** Waktu ujian otomatis di-*pause* saat AFK (berguna jika terjadi kendala teknis/jaringan terputus) dan berjalan kembali saat mendeteksi aktivitas baru.

3. **Secure Server-Side Scoring**
   * Soal dikirim dari server tanpa kunci jawaban. Proses koreksi dan perhitungan skor dilakukan murni di sisi *backend* (`server.js`) untuk mencegah kecurangan via *Inspect Element* / manipulasi *local storage*.

4. **Comprehensive Behavior Log**
   * Mencatat jejak waktu (timestamp) setiap kali peserta melakukan pelanggaran pindah tab atau terdeteksi AFK, yang akan ditampilkan pada halaman hasil akhir.

---

## 🏗️ Arsitektur Sistem & Database

Aplikasi ini menggunakan arsitektur **Client-Server (Decoupled)**:
* **Frontend:** HTML5, CSS3, dan Vanilla JavaScript (berjalan di browser).
* **Backend:** Node.js dengan framework Express.js.
* **Database:** **In-Memory Data Structure (Mock DB)**. Data mahasiswa (`registeredStudents`) dan soal (`questionsDB`) disimpan langsung di dalam memori RAM server dalam bentuk *Array of Objects* (Struktur data mirip NoSQL/JSON).

---

## 📂 Struktur Direktori

```text
├── backend/
│   ├── server.js            # Server Express, Database In-Memory, & Logika Skor
│   ├── package.json         # Dependensi project (Express, Cors)
├── frontend/
│   ├── index.html           # Halaman Login
│   ├── exam.html            # Halaman Ujian (Context Monitoring)
│   ├── result.html          # Halaman Hasil & Log Perilaku
│   ├── css/
│   │   └── style.css        # Desain Antarmuka (Responsive UI)
│   └── js/
│       ├── auth.js          # Logika Login & Session
│       ├── exam.js          # Logika Ujian, Timer, AFK & Tab Tracker
│       └── result.js        # Menampilkan Skor & Log dari Server
└── README.md                # Dokumentasi Proyek

Panduan Instalasi dan Penggunaan
Prasyarat (Prerequisites)
Pastikan perangkat Anda sudah terinstal Node.js (Versi 16 ke atas direkomendasikan).

Langkah 1: Setup dan Jalankan Backend
Buka terminal atau Command Prompt, lalu masuk ke direktori proyek (folder backend).

Instal semua dependensi yang diperlukan:

Bash
npm install
Jalankan server Node.js:

Bash
node server.js
Jika berhasil, akan muncul pesan: Server running on http://localhost:3000. Jangan tutup terminal ini selama ujian berlangsung.

Langkah 2: Jalankan Frontend
Buka folder proyek menggunakan Editor Kode seperti Visual Studio Code.

Pastikan Anda sudah menginstal ekstensi Live Server di VS Code.

Klik kanan pada file index.html, lalu pilih Open with Live Server.

Aplikasi akan terbuka di browser Anda (biasanya di http://127.0.0.1:5500).

Panduan Instalasi dan Penggunaan
Prasyarat (Prerequisites)
Pastikan perangkat Anda sudah terinstal Node.js (Versi 16 ke atas direkomendasikan).

Langkah 1: Setup dan Jalankan Backend
Buka terminal atau Command Prompt, lalu masuk ke direktori proyek (folder backend).

Instal semua dependensi yang diperlukan:

Bash
npm install
Jalankan server Node.js:

Bash
node server.js
Jika berhasil, akan muncul pesan: Server running on http://localhost:3000. Jangan tutup terminal ini selama ujian berlangsung.

Langkah 2: Jalankan Frontend
Buka folder proyek menggunakan Editor Kode seperti Visual Studio Code.

Pastikan Anda sudah menginstal ekstensi Live Server di VS Code.

Klik kanan pada file index.html, lalu pilih Open with Live Server.

Aplikasi akan terbuka di browser Anda (biasanya di http://127.0.0.1:5500).


Skenario Demo Ujian (Durasi 3 Menit)
Untuk keperluan presentasi/demo tugas, ikuti alur pengujian berikut:

Tahap Login: Masukkan Nama dan NIM yang terdaftar di server (Contoh: Nama: Artha Akbarrullah Sawiran, NIM: 230741109).

Tahap Pengerjaan: Masuk ke halaman ujian, jawab 1 atau 2 soal.

Demo Tab Visibility: Pindahlah ke tab browser lain selama beberapa detik, lalu kembali. Tunjukkan bahwa counter "Tab Switch" bertambah dan muncul peringatan alert.

Demo Idle/AFK: Lepaskan mouse dan keyboard, diamkan layar selama 20 detik. Tunjukkan bahwa status berubah menjadi AFK dan waktu ujian (timer) berhenti berdetak. Gerakkan mouse kembali untuk melanjutkan.

Tahap Akhir: Klik tombol Selesai. Di halaman hasil, tunjukkan hasil nilai akhir beserta Log Aktivitas yang mencatat kapan Anda curang/AFK secara presisi.