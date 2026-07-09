const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ===============================
// 1. DATABASE DUMMY MAHASISWA
// ===============================
const registeredStudents = [
  { name: "Nadia Sasti", nim: "230741095" },
  { name: "Tulus Prasetyo", nim: "230741094" },
  { name: "Hendri", nim: "230741102" },
  { name: "imelda kafitri", nim: "230741117" },
  { name: "Oktaris pratama", nim: "230741121" },
  { name: "Artha Akbarrullah Sawiran", nim: "230741109" },
  { name: "Agung maulana", nim: "230741107" },
  { name: "Muhammad Fadil", nim: "230741105" },
  { name: "Febrien Siemensa Putra", nim: "230741091" },
  { name: "Rosdan", nim: "230741099" },
  { name: "Muhammad Qodrat Har", nim: "230741110" },
  { name: "dwi nopita", nim: "230741113" },
  { name: "Spora Della Rosa", nim: "230741114" },
  { name: "Yilita Oktavia", nim: "230741106" },
  { name: "Agung suryanto", nim: "230741108" },
  { name: "Dianda prasetya", nim: "230741115" },
  { name: "SERLY MULANTY", nim: "230741090" },
  { name: "Alfan Asa Ramadhoni", nim: "230741096" },
  { name: "Aditiya", nim: "230741104" },
  { name: "Kristian Danuarta", nim: "230741100" },
  { name: "Diwa Mulki", nim: "230741112" },
  { name: "Anggun", nim: "230741118" },
  { name: "Efriza Anggie", nim: "230741116" },
  { name: "Amanda Puspita", nim: "230741098" },
  { name: "Arya", nim: "230741092" }
];

// ===============================
// 2. DATABASE SOAL & KUNCI JAWABAN
// (Aman di backend, tidak bisa di-inspect element oleh peserta)
// ===============================
const questionsDB = [
  {
    question: "Apa yang dimaksud dengan komputasi pervasif?",
    options: [
      "Komputer yang hanya berjalan secara offline",
      "Teknologi yang menyatu dengan aktivitas sehari-hari dan sadar konteks",
      "Sistem yang hanya dipakai untuk bermain game",
      "Aplikasi yang tidak membutuhkan internet"
    ],
    answer: 1
  },
  {
    question: "API JavaScript apa yang digunakan untuk mendeteksi pengguna pindah tab?",
    options: [
      "Canvas API",
      "Page Visibility API",
      "Payment API",
      "Audio API"
    ],
    answer: 1
  },
  {
    question: "Apa arti AFK dalam konteks aplikasi ujian?",
    options: [
      "Away From Keyboard",
      "Automatic File Keeper",
      "Advanced Form Key",
      "Active Fast Keyboard"
    ],
    answer: 0
  },
  {
    question: "Contoh aktivitas yang bisa digunakan untuk mendeteksi pengguna aktif adalah...",
    options: [
      "Warna background berubah",
      "Gerakan mouse dan tekanan tombol keyboard",
      "Ukuran monitor",
      "Merek laptop"
    ],
    answer: 1
  },
  {
    question: "Apa aksi pervasif yang cocok saat peserta meninggalkan tab ujian?",
    options: [
      "Memberi peringatan dan mencatat log pelanggaran",
      "Menghapus semua soal",
      "Mematikan komputer",
      "Mengganti nama peserta"
    ],
    answer: 0
  }
];

// ===============================
// 3. ENDPOINT API UNTUK FRONTEND
// ===============================

// Endpoint Login (Validasi Data)
app.post('/api/login', (req, res) => {
  const { name, nim } = req.body;
  
  // Mencari user yang cocok (case-insensitive untuk nama)
  const isValidUser = registeredStudents.some(student => 
    student.nim === nim && student.name.toLowerCase() === name.toLowerCase()
  );

  if (isValidUser) {
    console.log(`[LOGIN] Peserta berhasil masuk: ${name} (${nim})`);
    res.json({ success: true, message: "Login Berhasil" });
  } else {
    console.log(`[LOGIN GAGAL] Percobaan masuk ditolak untuk NIM: ${nim}`);
    res.json({ success: false, message: "Akses Ditolak: Nama atau NIM tidak terdaftar!" });
  }
});

// Endpoint Ambil Soal (Membuang kunci jawaban sebelum dikirim ke frontend)
app.get('/api/questions', (req, res) => {
  const safeQuestions = questionsDB.map(q => ({
    question: q.question,
    options: q.options
    // Perhatikan: "answer" tidak diikutsertakan di sini!
  }));
  res.json(safeQuestions);
});

// Endpoint Submit Jawaban & Kalkulasi Skor
app.post('/api/submit', (req, res) => {
  const { nim, name, answers, tabViolations, idleTime } = req.body;
  
  // Hitung skor murni di backend
  let score = 0;
  answers.forEach((ans, index) => {
    // ans bisa bernilai null jika peserta tidak menjawab soal tersebut
    if (ans !== null && ans === questionsDB[index].answer) {
      score++;
    }
  });

  // Log hasil ujian ke console (sebagai pengganti simpan ke Database)
  console.log(`\n=================================`);
  console.log(`UJIAN SELESAI`);
  console.log(`=================================`);
  console.log(`Nama        : ${name}`);
  console.log(`NIM         : ${nim}`);
  console.log(`Skor        : ${score} dari ${questionsDB.length}`);
  console.log(`Pindah Tab  : ${tabViolations} kali`);
  console.log(`Total AFK   : ${idleTime} detik`);
  console.log(`=================================\n`);
  
  // Kirim hasil akhir (skor) kembali ke frontend
  res.json({ 
    success: true, 
    score: score, 
    totalQuestions: questionsDB.length 
  });
});

// ===============================
// 4. JALANKAN SERVER
// ===============================
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`=================================`);
  console.log(`Server Ujian Pervasif Aktif!`);
  console.log(`Berjalan di http://localhost:${PORT}`);
  console.log(`Menunggu peserta ujian...`);
  console.log(`=================================`);
});