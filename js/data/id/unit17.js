// Unit 17, sesi 65-68: Karier. Satu cerita: Maya, desainer yang mencari pekerjaan yang memakai AI.
export default [
{
  t: 'Peran dan isi lowongan', f: 'judgement',
  goal: 'Tahu apa yang benar-benar dicari pemberi kerja di dekatmu.',
  cards: [
    { h: '“Kerjaan mana yang cocok untukku?”', p: [
      'Maya desainer yang sekarang sudah lancar memakai AI. Dia buka situs lowongan dan melihat “AI engineer”, “AI specialist”, “automation lead”. Hatinya agak ciut.',
      'Judulnya terdengar besar dan kabur. Kamu tidak sendirian kalau jadi ingin menutup tab.',
    ], next: 'Pekerjaan macam apa sebenarnya yang ada?' },
    { h: 'Kerja AI lebih dari satu jenis', p: [
      'Engineer membangun fitur AI. Ada juga yang mengotomatisasi kerja kantor, memimpin tim support dengan AI, memeriksa jawaban AI, atau mengambil proyek freelance.',
      'Desainer yang bisa mengarahkan AI dan menilai mutunya punya tempat nyata di sini. Pilih yang dekat dengan hal yang sudah kamu suka.',
    ], next: 'Lowongan engineer sebenarnya minta apa?' },
    { h: 'Potret satu pasar', p: [
      'Dari sekitar 900 lowongan engineer di Berlin, Amsterdam, London, Los Angeles, dan New York pada Maret 2026, Python muncul di 82 persen, cloud AWS 40, pencarian dokumen sendiri 36, Docker 31, dan menulis prompt 29.',
      'Ini peran engineer di kota besar. Kotamu bisa berbeda.',
    ], next: 'Lalu bagaimana Maya tahu pasarnya sendiri?' },
    { h: 'Baca dua puluh lowongan lokal', p: [
      'Dia salin dua puluh lowongan dari tempat yang benar-benar mau dia lamar, hitung skill yang berulang, lalu bandingkan dengan yang dia punya.',
      'Baca tugasnya, bukan judulnya. Lowongan di Indonesia khususnya sangat beragam soal gaji dan penamaan.',
    ], pic: true, next: 'Ada satu kebiasaan yang menyesatkan.' },
  ],
  pic: ['flow', '20 lowongan', 'Hitung skill', 'Daftar kekurangan', 'Rencana'],
  slip: { p: [
    'Maya mengejar judul “AI engineer” karena terdengar keren.',
    'Judul yang sama berarti kerja berbeda di perusahaan berbeda. Pilih berdasarkan apa yang akan kamu kerjakan seharian.',
  ] },
  recap: [
    'Kerja AI banyak bentuknya, tidak hanya ngoding.',
    'Hitung skill dari lowongan lokal nyata.',
    'Nilai pekerjaan dari tugasnya.',
  ],
  example: {
    q: 'Lowongan berjudul “AI Specialist” tapi tugasnya mengetik data produk dan membalas chat. Itu sebenarnya apa?',
    a: 'Pekerjaan input data dan support yang memakai alat AI. Bisa jadi awal yang bagus, tapi nilai dari apa yang akan kamu kerjakan dan pelajari.',
  },
  q: [
    ['Cara terbaik tahu apa yang perlu dipelajari', 'hitung skill di lowongan lokal', 'ikuti satu video viral', 'tebak dari judulnya', 'Menunjukkan yang dicari di dekatmu.', 3],
    ['Di sampel Maret 2026, skill terbanyak diminta adalah', 'Python', 'fine-tuning', 'desain grafis', 'Ada di sekitar 82 persen lowongan.', 2],
    ['Judulnya AI tapi tugasnya input data. Kamu', 'menilai dari tugasnya', 'terima karena judulnya', 'berharap akan berubah', 'Tugas menunjukkan yang akan dikerjakan.', 3],
  ],
  real: {
    s: 'Jam belajarmu terbatas dan harus memilih kekurangan mana dulu.',
    steps: ['Salin 10 sampai 20 lowongan yang akan kamu lamar.', 'Minta AI menghitung skill-nya.', 'Pilih tiga kekurangan yang penting.'],
    prompt: 'Ini lowongan untuk [peran] di [tempat]. Buat tabel skill dan alat beserta berapa lowongan menyebutnya. Bandingkan dengan kemampuan saya: [daftar]. Sebutkan tiga kekurangan terpenting dan kutip lowongannya. Pakai kata sederhana.\n\n[lowongan]',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Buat tabel skill dan rencana empat minggu untuk menutup satu kekurangan.',
    check: ['Minimal 10 lowongan nyata', 'Skill sudah dihitung', 'Satu kekurangan dengan langkah mingguan'],
    model: '15 lowongan. Teratas: Canva, menulis prompt, spreadsheet. Kekurangan: otomatisasi. Empat minggu: satu alur kecil per minggu.',
  },
},
{
  t: 'Portofolio dan CV', f: 'judgement',
  goal: 'Menunjukkan kemampuanmu dengan bukti.',
  cards: [
    { h: 'Halaman kosong menatap balik', p: [
      'Maya membuka CV dan mengetik “Antusias dengan AI”. Dihapus. Diketik lagi.',
      'Menulis tentang diri sendiri itu susah, bahkan untuk orang yang mendesain hal indah untuk orang lain. Kata “antusias” juga tidak memberi perekrut apa pun untuk dicek.',
    ], next: 'Apa yang bisa ditunjukkan selain kata sifat?' },
    { h: 'Tiga proyek, diceritakan baik', p: [
      'Dia memilih tiga terbaik. Untuk tiap proyek: masalahnya, siapa yang mengalami, apa yang dibuat, bagaimana tahu itu berhasil, dan apa yang akan diperbaiki.',
      'Ini studi kasus desain, bahannya saja yang AI. Tiga yang jelas lebih baik daripada sepuluh screenshot.',
    ], pic: true, next: 'Lalu versi satu baris untuk CV?' },
    { h: 'Aksi, benda, hasil', p: [
      'Baris yang kuat menyebut apa yang kamu lakukan, pada apa, dan apa yang berubah: “Membuat asisten buku panduan yang menjawab 27 dari 30 pertanyaan uji lengkap dengan sumber.”',
      'Tidak pernah mengukur? Sebutkan fungsinya, jangan mengarang angka.',
    ], next: 'Haruskah dia menyembunyikan bantuan AI?' },
    { h: 'Jujur dan siap menjelaskan', p: [
      'Pemberi kerja sudah mengira kamu memakai AI. Yang mereka cek adalah apakah kamu memahaminya.',
      'Sebelum memasukkan proyek, jelaskan dengan suara keras sambil laptop tertutup. Kalau belum bisa, luangkan satu malam dulu. Tidak perlu tahu semua detail teknisnya.',
    ], next: 'Ada satu jebakan yang perlu dihindari.' },
  ],
  pic: ['stack', 'Yang akan diperbaiki', 'Cara mengecek', 'Yang dibuat', 'Masalahnya'],
  slip: { p: [
    'Maya mencantumkan proyek yang tidak bisa dijelaskannya tanpa membuka chat.',
    'Pertanyaan lanjutan pertama langsung membongkarnya. Simpan hanya yang bisa kamu bicarakan dengan tenang.',
  ] },
  recap: [
    'Tunjukkan tiga proyek sebagai studi kasus singkat.',
    'Tulis aksi, benda, hasil, dengan angka asli saja.',
    'Pastikan kamu bisa menjelaskan semuanya sendiri.',
  ],
  example: {
    q: 'Kamu membuat alat pengelompok foto produk tapi tidak pernah mengukur waktunya. Bagaimana menulisnya?',
    a: '“Membuat alat yang mengelompokkan foto produk berdasarkan warna untuk toko kecil.” Kalau mau angka, ukur minggu ini dengan lima puluh foto, baru tambahkan.',
  },
  q: [
    ['Baris CV paling kuat adalah', 'Mengurangi ketik ulang 30 jadi 6 menit', 'Sangat antusias dengan AI', 'Familier dengan banyak alat', 'Ada hasil yang bisa dijelaskan.', 2],
    ['Hasilnya tidak pernah diukur. Kamu', 'jelaskan fungsinya, tanpa angka', 'karang persentase besar', 'salin angka dari internet', 'Bisa ditanya cara mengukurnya.', 2],
    ['Tulisan proyek dibuka dengan', 'masalah yang diselesaikan', 'teks lisensi', 'cerita hidupmu', 'Pembaca ingin tahu gunanya dulu.', 1],
  ],
  real: {
    s: 'Perekrut hanya meluangkan kurang dari semenit.',
    steps: ['Tulis catatan kasar satu proyek.', 'Minta dua baris CV hanya dari fakta itu.', 'Latih lima pertanyaan yang mungkin muncul.'],
    prompt: 'Ini catatan proyek saya: [catatan]. Tulis dua baris CV hanya dari fakta di catatan. Lalu ajukan lima pertanyaan yang dipakai pewawancara untuk mengecek kebenarannya.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Perbarui website satu halamanmu dengan tiga proyek dan tulis baris CV-mu.',
    check: ['Tiga proyek dengan masalah dan hasil', 'Tidak ada angka karangan', 'Bisa menjelaskan tiap proyek secara lisan'],
    model: 'Proyek 1: asisten balasan, 18 dari 20 test case. Proyek 2: alat stok, hanya baca, dipakai seminggu. Proyek 3: catatan keamanan.',
  },
},
{
  t: 'Wawancara', f: 'judgement',
  goal: 'Menjawab dengan tenang dengan menunjukkan cara berpikirmu.',
  cards: [
    { h: 'Telapak tangan berkeringat', p: [
      'Maya ada wawancara. Dia membayangkan ditanya sesuatu yang tidak bisa dijawab lalu blank.',
      'Pewawancara biasanya lebih peduli cara kamu berpikir daripada apakah kamu hafal semua nama. Tidak ada orang yang tahu segalanya, dan mereka juga paham itu.',
    ], next: 'Lalu apa yang mereka uji?' },
    { h: 'Yang diuji', p: [
      'Dasar-dasar, sebuah tugas kecil, dan pertimbanganmu: bagaimana tahu itu berhasil, apa yang bisa salah, dan berapa biayanya.',
      'Itu persis kebiasaan yang kamu latih lewat eval dan keamanan. Bahanmu lebih banyak dari yang kamu kira. Siapkan satu contoh untuk tiap hal.',
    ], next: 'Bagaimana dia menceritakan proyeknya?' },
    { h: 'Ceritakan sebagai keputusan', p: [
      'Tujuannya, pilihannya, kenapa memilih itu, apa yang terjadi, apa yang akan diubah.',
      'Seperti presentasi desain: kamu tidak hanya menunjukkan poster akhir, kamu menjelaskan pilihanmu. Pakai satu proyek yang benar-benar sudah kamu kuasai. Cerita seperti itu enak diikuti.',
    ], pic: true, next: 'Bagaimana dengan pertanyaan yang tidak bisa dijawab?' },
    { h: '“Saya belum tahu, ini cara saya mencari tahu”', p: [
      'Mengatakannya terus terang itu kuat. Lalu sebutkan cara mengecek: baca dokumentasi, buat tes kecil, tanya yang paham.',
      'Menebak dengan percaya diri justru yang membuat pewawancara khawatir, sama seperti kamu khawatir pada AI.',
    ], next: 'Satu tersandung yang umum terjadi di awal sekali.' },
  ],
  pic: ['flow', 'Tanya dulu', 'Pilihan', 'Pilih dan alasan', 'Cara mengecek'],
  slip: { p: [
    'Diminta merancang bot support, Maya langsung menyebut nama alat.',
    'Tanya dulu siapa yang dilayani dan bagaimana keberhasilan diukur. Jawaban itu menentukan sisanya.',
  ] },
  recap: [
    'Yang diuji: dasar, tugas, dan pertimbangan.',
    'Ceritakan proyek sebagai keputusan.',
    'Akui yang belum tahu, dan cara mencari tahunya.',
  ],
  example: {
    q: '“Bagaimana kamu tahu asistenmu bekerja?” Apa jawabmu?',
    a: 'Saya punya kumpulan pesan nyata dengan syarat balasan yang baik, dijalankan setiap habis mengubah sesuatu, sambil memantau kegagalan dan biaya. Lalu berikan contoh dan angkamu sendiri.',
  },
  q: [
    ['“Rancang bot support.” Pertama kamu', 'tanya siapa pengguna dan ukuran sukses', 'sebut nama database', 'hafalkan harga model', 'Jawabannya membentuk rancangan.', 1],
    ['Kamu tidak tahu jawabannya. Kamu', 'jujur dan sebut cara mengeceknya', 'mengarang dengan yakin', 'mengalihkan topik', 'Menunjukkan kejujuran dan cara kerja.', 3],
    ['Cerita proyek yang kuat memuat', 'pertukaran yang kamu putuskan', 'semua baris kode', 'kemenangan saja', 'Menunjukkan cara menimbang pilihan.', 2],
  ],
  real: {
    s: 'Wawancaranya tiga hari lagi.',
    steps: ['Tempel prompt dan jawab dengan suara.', 'Catat dua jawaban terlemah.', 'Tulis ulang satu dan latih lagi.'],
    prompt: 'Wawancarai saya untuk posisi [peran]. Satu pertanyaan setiap kali, kejar kalau jawaban saya kabur, dan sertakan satu pertanyaan merancang fitur AI. Setelah enam pertanyaan, sebutkan dua jawaban terlemah saya dan alasannya, dengan ramah.',
    free: 'Chat AI gratis mana saja, pakai mode suara kalau ada.',
  },
  hw: {
    task: 'Lakukan dua wawancara latihan dan tulis jawaban lebih baik untuk pertanyaan tersulit.',
    check: ['Dua putaran selesai', 'Pertanyaan tersulit ditulis', 'Jawaban baru pakai kata-katamu sendiri'],
    model: 'Tersulit: “Apa yang gagal?” Jawaban baru: balasan mengarang tanggal; saya tambah aturan dan test case, lalu lulus 5 dari 5.',
  },
},
{
  t: 'Proyek: lima lamaran atau klien pertamamu', f: 'judgement',
  goal: 'Mengirim lamaran atau penawaran nyata, lalu belajar dari balasannya.',
  cards: [
    { h: 'Mengirim itu bagian yang menakutkan', p: [
      'Portofolio siap. Tombolnya bertuliskan “kirim”. Maya mendadak punya sepuluh urusan lain.',
      'Semua orang merasakan itu. Target kecil membantu: lima, minggu ini, masing-masing sedikit berbeda. Mengirim adalah keterampilan, dan lama-lama jadi terasa lebih ringan. Versi pertama boleh sederhana.',
    ], next: 'Apa yang membuat satu pesan menonjol?' },
    { h: 'Sesuaikan tiap pesan', p: [
      'Dia mengubah baris pembuka sesuai masalah mereka dan menautkan proyek yang paling dekat.',
      'Pesan yang terasa dikirim ke semua orang dibaca seperti tidak untuk siapa-siapa. Sepuluh menit per orang cukup. Sebut satu hal yang kamu perhatikan tentang mereka.',
    ], next: 'Kalau dia memilih freelance?' },
    { h: 'Satu penawaran yang jelas', p: [
      'Toko dekat rumah bisa terbantu balasan otomatis. Dia menawarkan satu tugas, harga tetap, dan tanggal selesai.',
      'Sepakati tertulis data apa yang boleh disentuh. Klien mempercayakan data pelanggannya, dan hukum perlindungan data bisa berlaku. Mulai kecil, supaya gampang ditepati.',
    ], next: 'Kalau tidak ada yang membalas?' },
    { h: 'Buat tabel mungil', p: [
      'Siapa, kapan, apa yang dikirim, dan balasannya. Setelah lima, dia cari polanya lalu menyesuaikan.',
      'Satu diam tidak berarti banyak. Lima menunjukkan sesuatu, dan begitulah kamu belajar tanpa merasa ditolak secara pribadi. Satu spreadsheet sederhana sudah cukup.',
    ], pic: true, next: 'Kesalahan tersering membuang usaha.' },
  ],
  pic: ['flow', 'Cari', 'Sesuaikan', 'Kirim', 'Tindak lanjut'],
  slip: { p: [
    'Maya mengirim pesan generik yang sama ke lima puluh tempat.',
    'Sedikit yang membalas, dan dia tidak tahu kenapa. Lebih sedikit tapi lebih baik mengajarimu lebih banyak.',
  ] },
  recap: [
    'Sesuaikan tiap pesan dengan masalah mereka.',
    'Tawarkan satu layanan jelas dengan harga dan tanggal.',
    'Catat lima, lalu sesuaikan.',
  ],
  example: {
    q: 'Pemilik kafe suka idemu dan berkata, “Sambungkan saja ke daftar pelanggan kami.” Apa yang kamu lakukan?',
    a: 'Sepakati tertulis data apa yang dipakai, untuk apa, dan berapa lama. Pakai hanya yang dibutuhkan, dan jangan tempel data pelanggan ke alat yang belum mereka setujui.',
  },
  q: [
    ['Penawaran freelance pertama yang baik', 'satu tugas, harga, dan tanggal', 'apa saja pakai AI, harga nanti', 'bantuan tanpa batas sebulan', 'Kedua pihak tahu cakupannya.', 2],
    ['Sebelum menyentuh data klien', 'sepakati tertulis apa yang dipakai', 'unggah ke alat mana saja', 'simpan salinan untuk nanti', 'Mereka percaya, dan ada hukumnya.', 2],
    ['Satu lamaran tidak dibalas. Kamu', 'catat dan lanjutkan', 'menyerah dari bidang ini', 'kirim sepuluh kali lagi', 'Satu diam tidak banyak artinya.', 3],
  ],
  real: {
    s: 'Toko dekat rumah bisa memakai yang kamu buat.',
    steps: ['Tulis yang kamu tahu tentang mereka.', 'Buat draf di bawah 100 kata.', 'Tanya klaim mana yang akan mereka ragukan.'],
    prompt: 'Ini draf pesan saya dan yang saya tahu tentang mereka: [draf, fakta]. Pangkas jadi di bawah 100 kata, pertahankan gaya saya, dan sebutkan klaim mana yang akan mereka ragukan.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Kirim lima lamaran atau penawaran yang disesuaikan dan catat.',
    check: ['Lima terkirim', 'Masing-masing disesuaikan', 'Ada tabel tanggal dan balasan'],
    model: 'Terkirim 5: 3 lamaran, 2 penawaran toko. Satu balasan sejauh ini, minta studi kasus. Tindak lanjut Selasa depan.',
  },
},
];
