// Unit 2, sesi 5-8: Prompting. Satu cerita: Raka, desainer freelance, belajar memberi brief ke AI.
export default [
{
  t: 'Bilang maumu: tugas, konteks, format', f: 'prompting', lab: 'prompt',
  goal: 'Menulis permintaan yang langsung dapat jawaban terpakai.',
  cards: [
    { h: 'Email sopan yang tidak berguna', p: [
      'Raka, desainer freelance, mengetik “buatkan email untuk klien saya”. Yang keluar surat kaku dan umum, tidak membahas apa pun.',
      'Dia menghela napas lalu menulis sendiri. Kalau kamu pernah berpikir “AI ternyata tidak sepintar itu”, mungkin momennya begini.',
    ], next: 'Apa yang tidak diketahui AI?' },
    { h: 'Beri brief seperti ke rekan baru', p: [
      'AI itu pintar tapi orang baru. Ia tidak pernah bertemu klien Raka. Ia tidak tahu logonya telat, atau bahwa kliennya ramah dan benci email panjang.',
      'Kamu tidak akan bilang ke desainer baru “buat poster” lalu pergi begitu saja.',
    ], next: 'Isi brief-nya apa?' },
    { h: 'Tugas, konteks, format', p: [
      'Tugas: apa yang dikerjakan. Konteks: fakta yang tidak bisa ditebak. Format: panjang, bahasa, dan bentuk.',
      'Permintaan yang lemah biasanya kurang konteks. Nyalakan dan matikan bagiannya di bawah, lalu lihat apa yang jadi tebakan. Tiga baris pendek sudah jauh lebih jelas.',
    ], pic: true, lab: 'Matikan Context dan baca apa yang terpaksa ditebak model.', next: 'Ada satu hal lagi yang membantu?' },
    { h: 'Sebut alasannya', p: [
      '“Buat pendek, karena dia bacanya di ponsel” lebih ampuh daripada “buat pendek”.',
      'Dengan alasan itu, AI juga membuang salam panjang dan menaruh tanggal di atas. Ia bisa memilih dengan baik hal yang tidak kamu daftar.',
    ], next: 'Apa yang sama sekali tidak membantu?' },
  ],
  pic: ['flow', 'Tugas', 'Konteks', 'Format', 'Jawaban terpakai'],
  slip: { p: [
    'Raka menambah “yang keren, profesional, kelas dunia” dan tidak ada yang berubah.',
    'Kata pujian tidak membawa fakta. Tambahkan detail situasinya.',
  ] },
  recap: [
    'Sebut tugas, konteks, dan format.',
    'Masukkan hal yang hanya kamu tahu.',
    'Jelaskan kenapa sebuah aturan penting.',
  ],
  example: {
    q: 'Perbaiki “Buatkan caption untuk tokoku.”',
    a: '“Tulis caption Instagram untuk toko sabun buatan tangan saya. Sabun lavender baru, Rp 25.000, pembelinya perempuan muda. Di bawah 30 kata, akhiri dengan cara pesan.”',
  },
  q: [
    ['“Buatkan email” paling butuh', 'untuk siapa dan tujuannya', 'kata mohon dan terima kasih supaya terasa sopan sekali', 'pernyataan tegas bahwa kamu sedang sangat terburu-buru', 'Tanpa pembaca dan tujuan, ia menebak.', 1],
    ['Mana yang konteks?', 'Klien saya belum membalas dua minggu', 'Tulis dalam tiga paragraf yang pendek dan sangat jelas', 'Tolong buatkan pesan yang bisa saya kirim sore ini juga', 'Itu fakta tentang situasimu.', 2],
    ['Kenapa sertakan alasan sebuah aturan?', 'ia bisa menangani kasus lain', 'supaya model bekerja lebih pelan dan jauh lebih teliti', 'karena model akan menolak aturan yang tanpa alasan', 'Dengan alasan, aturannya diterapkan bijak.', 3],
  ],
  real: {
    s: 'Kamu perlu minta tambahan waktu ke klien atau atasan.',
    steps: ['Kirim versi satu baris dan simpan balasannya.', 'Kirim versi lengkap dengan detailmu.', 'Catat dua hal yang lebih tepat di versi kedua.'],
    prompt: 'Tugas: buat draf pesan minta perpanjangan 3 hari.\nKonteks: untuk [siapa]. Pekerjaannya [apa], tenggat [kapan]. Butuh waktu karena [alasan jujur]. Sejauh ini sudah selesai [apa].\nFormat: di bawah 90 kata, sopan dan langsung, dalam [bahasa].',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Pilih tugas nyata minggu ini. Tulis tugas, konteks, dan format, jalankan, lalu tempel prompt akhirnya.',
    check: ['Satu tugas yang jelas', 'Minimal tiga fakta konteks', 'Panjang dan bentuk disebut'],
    model: 'Tugas: rencana lima makan malam. Konteks: dua orang, tanpa sapi, satu kompor, Rp 300.000, pulang jam 7. Format: tabel plus satu daftar belanja.',
  },
},
{
  t: 'Beri contoh dan tentukan standarnya', f: 'prompting',
  goal: 'Memakai contoh dan syarat jelas supaya gayanya pas.',
  cards: [
    { h: '“Bikin lebih ramah”', p: [
      'Raka minta caption bernada “ramah tapi profesional”. Yang keluar tanda seru di mana-mana. Itu bukan ramah versinya.',
      'Kata tentang gaya berarti beda bagi tiap orang. Klien yang bilang “bikin lebih nendang” sudah mengajarimu soal ini.',
    ], next: 'Apa yang bisa diberikan selain kata sifat?' },
    { h: 'Tunjukkan yang kamu suka', p: [
      'Dia menempel caption buatannya yang dia sukai, dan menyebut alasannya: pendek, satu kata jenaka, tidak teriak-teriak.',
      'Contoh itu seperti gambar referensi untuk teks. Ia menunjukkan yang tidak bisa dikatakan. Satu contoh bagus sudah cukup untuk memulai.',
    ], next: 'Kalau disalin terlalu mirip?' },
    { h: 'Sebut yang dipertahankan dan diubah', p: [
      'Model mengikuti contoh dengan ketat, kadang terlalu ketat. “Pertahankan nada dan panjangnya, ganti isinya, jangan pakai ulang frasanya.”',
      'Dua contoh berbeda lebih membantu daripada satu, karena AI bisa melihat persamaannya. Jadi polanya terbaca tanpa disalin mentah.',
    ], next: 'Bagaimana tahu hasilnya sudah cukup?' },
    { h: 'Tentukan arti “selesai”', p: [
      'Beri syarat yang bisa dilihat sekilas: di bawah 30 kata, mencantumkan harga, diakhiri satu ajakan.',
      'Sekarang dia bisa menilai dalam hitungan detik, dan bilang “syarat 2 gagal” alih-alih “hmm, kurang pas”. Tidak perlu debat soal selera.',
    ], pic: true, next: 'Kecelakaan umum datang dari satu contoh.' },
  ],
  pic: ['vs', 'Kabur', 'Bikin bagus|Terdengar profesional|Jangan kepanjangan', 'Bisa dicek', 'Di bawah 30 kata|Ada harga|Satu ajakan di akhir'],
  slip: { p: [
    'Raka menempel satu contoh dan mendapat sepuluh yang nyaris sama persis.',
    'Sebutkan bagian mana yang cuma isian, atau beri contoh kedua yang berbeda.',
  ] },
  recap: [
    'Contoh menunjukkan gayamu.',
    'Sebut yang dipertahankan dan yang divariasikan.',
    'Buat syarat yang bisa dicek.',
  ],
  example: {
    q: 'Ubah “bikin menarik” jadi syarat yang bisa dicek.',
    a: '“Diawali pertanyaan, menyebut satu manfaat, di bawah 25 kata.” Tiap bagian bisa dilihat.',
  },
  q: [
    ['Hasilnya menyalin contohmu kata per kata. Kamu', 'sebut yang tetap dan diubah', 'hapus semua instruksi dan sisakan hanya contoh itu', 'minta dengan sangat sopan supaya ia lebih kreatif', 'Beri tahu ciri mana yang penting.', 2],
    ['Mana syarat yang bisa dicek?', 'Memuat tanggal dan link', 'Terasa hangat, hidup, dan sangat menarik dibaca', 'Sebagus mungkin yang bisa dibuat kali ini', 'Bisa diverifikasi sekilas.', 3],
    ['Dua contoh berbeda membantu karena', 'terlihat apa persamaannya', 'model menghitung rata-rata jumlah kata keduanya', 'contoh kedua langsung menggantikan yang pertama', 'Persamaannya adalah polanya.', 2],
  ],
  real: {
    s: 'Kamu atau orang yang kamu bantu berjualan dan butuh caption bersuara seragam.',
    steps: ['Cari dua caption yang kamu suka.', 'Jalankan prompt untuk tiga produk.', 'Cek pakai syarat, perbaiki berdasarkan nomornya.'],
    prompt: 'Dua caption dengan suara yang saya mau, hanya contoh nada dan panjang; jangan pakai ulang frasanya.\n\n<example>\n[1]\n</example>\n<example>\n[2]\n</example>\n\nTulis caption untuk [3 produk]. Masing-masing: di bawah 40 kata, menyebut harga, diakhiri satu ajakan.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Buat prompt dengan dua contoh dan tiga syarat. Catat syarat mana yang lolos di jawaban pertama.',
    check: ['Dua contoh berbeda', 'Tiga syarat yang bisa dilihat', 'Lolos atau gagal tiap syarat'],
    model: 'Dua laporan mingguan sebagai contoh. Jawaban pertama lupa kendala. Syaratnya saya ubah jadi “satu baris diawali Kendala:” lalu lolos.',
  },
},
{
  t: 'Kerja bertahap: draf, kritik, revisi', f: 'prompting',
  goal: 'Memperbaiki jawaban selangkah demi selangkah.',
  cards: [
    { h: 'Sepuluh kali coba, tidak maju', p: [
      'Raka mengetik “coba lagi” berulang-ulang untuk bionya. Tiap versi beda, tidak ada yang lebih baik. Rasanya seperti menarik tuas mesin.',
      'Bayangkan klien yang cuma bilang “bukan itu” di setiap draf. Buang waktu dan bikin kesal.',
    ], next: 'Klien yang baik akan bilang apa?' },
    { h: 'Sebut apa dan kenapa', p: [
      '“Baris pertamanya lambat. Mulai dari apa yang saya kerjakan.”',
      'Jawaban pertama itu draf. Sebut yang sudah bagus, yang belum, dan alasannya, lalu versi berikutnya bergerak ke arah yang benar. Cukup satu atau dua hal dulu.',
    ], next: 'Bisakah AI menemukan titik lemahnya sendiri?' },
    { h: 'Minta kritik dulu', p: [
      'Sebelum ditulis ulang, dia minta tiga kelemahan terbesar dari sudut pembacanya. Dia yang memilih mana yang diperbaiki.',
      'Bagian bagus tetap hidup, karena tidak dibuang semua. Seperti sesi crit desain sebelum revisi. Kamu tetap yang memegang kendali.',
    ], pic: true, next: 'Bagaimana kalau kesalahannya muncul terus?' },
    { h: 'Pindahkan perbaikan ke awal', p: [
      'Dia terus menghapus kata “passionate”. Jadi dia menambah “Jangan pakai kata passionate; tunjukkan karya” di pesan pertama.',
      'Lain kali sudah benar sejak awal. Begitulah prompt tumbuh jadi alat. Daftar aturannya bertambah sedikit demi sedikit, dan ronde perbaikannya makin sedikit.',
    ], next: 'Satu kalimat ini membuang setiap ronde.' },
  ],
  pic: ['cycle', 'Draf', 'Kritik', 'Pilih perbaikan', 'Revisi'],
  slip: { p: [
    '“Bikin lebih bagus.”',
    'Bagus yang bagaimana? Sebut satu kualitas setiap kali: lebih pendek, lebih hangat, lebih konkret.',
  ] },
  recap: [
    'Anggap jawaban pertama sebagai draf.',
    'Beri masukan spesifik atau minta kritik.',
    'Taruh perbaikan berulang di pesan pertama.',
  ],
  example: {
    q: 'Sebuah bio terbaca seperti iklan. Masukan apa yang kamu beri?',
    a: '“Buang kata jualannya. Ganti ‘desainer kreatif’ dengan satu hal yang saya buat dan siapa yang memakainya. Di bawah 50 kata.”',
  },
  q: [
    ['Masukan paling berguna', 'Pembukanya lambat; mulai dari keputusannya', 'Ini kurang seperti yang saya bayangkan, tolong coba lagi', 'Bikin semuanya jauh lebih bagus daripada yang sekarang', 'Menyebut tempat dan perbaikannya.', 1],
    ['Minta kritik dulu membuatmu bisa', 'memilih yang diubah', 'tidak perlu membaca drafnya sendiri dan hemat waktu', 'menjamin draf berikutnya pasti sepenuhnya benar', 'Kendali revisi tetap di kamu.', 2],
    ['Masalah yang sama muncul terus. Sebaiknya', 'masukkan ke prompt pertama', 'terus betulkan dengan tangan di setiap chat yang baru', 'pindah ke aplikasi lain dan mulai lagi dari nol saja', 'Perbaikan bagus milik prompt.', 3],
  ],
  real: {
    s: 'Kamu harus memperkenalkan diri untuk kerja, klub, atau halaman klien.',
    steps: ['Tulis lima baris kasar sendiri.', 'Jalankan prompt kritik.', 'Pilih dua perbaikan, lalu edit dengan katamu sendiri.'],
    prompt: 'Ini draf perkenalan saya untuk [tujuan dan pembaca]:\n\n[draf]\n\nJangan tulis ulang dulu. Sebutkan tiga kelemahan terbesar bagi pembaca itu dan, untuk tiap kelemahan, satu pertanyaan yang harus saya jawab untuk memperbaikinya.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Bawa satu teks lewat dua ronde. Tempel versi awal dan akhir, plus satu baris soal yang berubah.',
    check: ['Draf buatanmu lebih dulu', 'Masukan menyebut masalah', 'Hasil akhir tetap terdengar kamu'],
    model: 'Awal: “Saya mahasiswa pekerja keras.” Akhir: “Saya membuat pelacak antrean yang masih dipakai klinik kampus.” Klaim diganti fakta.',
  },
},
{
  t: 'Proyek: kit prompt pribadimu', f: 'prompting',
  goal: 'Menyimpan tiga prompt yang benar-benar akan dipakai lagi.',
  cards: [
    { h: 'Mengetik ulang semuanya', p: [
      'Tiap minggu Raka mengetik latar yang sama: siapa dia, gaya tulisnya, klien-kliennya. Kadang dia lewati, dan hasilnya hambar.',
      'Kamu tidak akan membangun ulang grid layout dari nol setiap kali. Ada cara yang lebih hemat. Padahal latar itu hampir tidak pernah berubah.',
    ], next: 'Apa yang layak dijadikan template?' },
    { h: 'Pilih tugas mingguan', p: [
      'Tiga hal yang dia kerjakan berulang: membalas pertanyaan calon klien, meringkas catatan rapat, menyusun rencana minggu.',
      'Prompt untuk hal yang setahun sekali tidak perlu disimpan. Yang sering muncul itulah yang paling terasa hematnya. Jadi mulai dari situ saja.',
    ], next: 'Template itu bentuknya bagaimana?' },
    { h: 'Titik-titik untuk yang berubah', p: [
      'Bagian tetap ditulis utuh. Bagian yang berubah ditaruh di dalam [kurung], misalnya [nama klien] atau [tenggat].',
      'Masukkan fakta yang jarang berubah, seperti peranmu. Jangan pernah password. Mengisi dua kurung hanya butuh beberapa detik saja. Sisanya tinggal dipakai lagi apa adanya.',
    ], pic: true, next: 'Bagaimana tahu itu benar-benar jalan?' },
    { h: 'Uji dua kali sebelum disimpan', p: [
      'Dia menjalankan tiap template pada dua kasus berbeda. Sekali berhasil bisa jadi kebetulan.',
      'Kalau yang kedua gagal, yang diperbaiki templatenya, bukan jawaban yang itu saja. Lalu disimpan di catatan yang bisa dibuka di ponsel. Judul catatannya menyebut tugasnya.',
    ], next: 'Prompt pinjaman bisa mengecewakan.' },
  ],
  pic: ['flow', 'Tugas berulang', 'Template', 'Dua uji', 'Simpan atau perbaiki'],
  slip: { p: [
    'Raka menyimpan lima puluh “prompt ajaib” dari media sosial dan tidak menguji satu pun.',
    'Prompt itu tidak kenal kliennya. Tiga buatan sendiri yang teruji mengalahkan lima puluh pinjaman.',
  ] },
  recap: [
    'Jadikan template untuk tugas yang berulang.',
    'Tandai bagian yang berubah dengan kurung.',
    'Uji di dua kasus sebelum disimpan.',
  ],
  example: {
    q: 'Di template balasan, apa yang masuk kurung?',
    a: '[nama pelanggan], [pertanyaannya], [harga atau tanggal]. Gaya dan aturanmu ditulis tetap, karena tidak berubah.',
  },
  q: [
    ['Prompt layak disimpan kalau', 'berhasil di dua kasus nyata', 'disalin dari unggahan media sosial yang sangat ramai', 'jauh lebih panjang daripada prompt tersimpan lainnya', 'Akan dipakai lagi, jadi harus jalan lagi.', 3],
    ['[Kurung] di template menandai', 'yang berubah tiap kali', 'bagian yang bebas diabaikan sepenuhnya oleh model', 'instruksi rahasia yang hanya bisa dilihat oleh model', 'Isian membuatnya cepat diisi.', 2],
    ['Konteks tetap yang layak dimasukkan', 'peranmu dan pembaca biasanya', 'cuaca pada hari tertentu saat kamu menulis promptnya', 'password akun-akun yang sehari-hari kamu kerjakan', 'Itu jarang berubah.', 2],
  ],
  real: {
    s: 'Di hari sibuk kamu ingin tempel, isi dua titik, selesai.',
    steps: ['Daftar lima tugas berulang, pilih tiga.', 'Jadikan template.', 'Uji masing-masing dua kali.'],
    prompt: 'Bantu saya mengubah tugas berulang jadi prompt yang bisa dipakai ulang.\nTugasnya: [jelaskan]. Terakhir kali: [contoh].\nTanya saya maksimal 4 hal soal yang berubah dan yang tetap. Lalu beri templatenya dengan [isian].',
    free: 'Chat gratis dan aplikasi catatan.',
  },
  hw: {
    task: 'Taruh tiga template di satu dokumen dan tambahkan link-nya di Proyek.',
    check: ['Tiga template dengan isian', 'Tiap template menyebut kapan dipakai', 'Tiap template diuji dua kali'],
    model: '1. Ringkasan rapat: keputusan, penanggung jawab, tanggal. 2. Teman belajar: kuis satu soal setiap kali. 3. Balasan pelanggan: minta maaf sekali, solusi, langkah berikut.',
  },
},
];
