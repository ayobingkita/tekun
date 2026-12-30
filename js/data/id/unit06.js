// Unit 6, sesi 21-24: Memakai AI dengan bertanggung jawab. Satu cerita: Eka, desainer junior di agensi kecil.
export default [
{
  t: 'Data pribadi', f: 'judgement',
  goal: 'Memutuskan apa yang boleh masuk ke alat AI.',
  cards: [
    { h: 'Screenshot yang nyaris terkirim', p: [
      'Eka, desainer junior, butuh bantuan membalas klien yang marah. Dia hampir menempel screenshot seluruh chat: nama, nomor telepon, rincian pembayaran.',
      'Jarinya berhenti. Ini boleh tidak, ya? Tidak pernah ada yang memberi tahu, dan dia agak takut bertanya.',
    ], next: 'Screenshot itu perginya ke mana?' },
    { h: 'Anggap keluar dari laptopmu', p: [
      'Yang kamu ketik diproses di server perusahaan. Pengaturan menentukan hal seperti apakah chatmu boleh dipakai melatih model berikutnya.',
      'Buka pengaturan itu sekali dan pilih dengan sadar. Cuma lima menit, seperti mengecek siapa yang bisa melihat folder bersama.',
    ], next: 'Apa yang tidak boleh masuk sama sekali?' },
    { h: 'Garis yang sederhana', p: [
      'Jangan masukkan password, API key (kode rahasia untuk software), nomor identitas seperti NIK, data bank, rekam kesehatan, dan pesan pribadi orang lain.',
      'Pekerjaan klien hanya boleh kalau agensimu mengizinkan alat itu. Info publik dan draf sendiri umumnya aman.',
    ], pic: true, next: 'Masih bisakah dia minta bantuan soal klien marah?' },
    { h: 'Samarkan dan pangkas', p: [
      'Bisa. Dia menulis “klien” menggantikan nama dan membuang nomor. Balasannya tidak bergantung pada siapa orangnya.',
      'UU Pelindungan Data Pribadi (UU 27/2022) juga menjadikan kecerobohan terhadap data orang lain sebagai urusan hukum. Menyamarkan cuma butuh satu menit.',
    ], next: 'Cara tercepat sering paling bocor.' },
  ],
  pic: ['vs', 'Boleh dibagikan', 'Info publik|Draf sendiri|Data contoh karangan', 'Jangan', 'Password dan key|Nomor identitas dan bank|Data pribadi orang'],
  slip: { p: [
    'Eka mengunggah seluruh spreadsheet pelanggan karena menyalin satu baris itu repot.',
    'Ratusan orang kini ada di chat yang tidak pernah mereka setujui. Kirim hanya yang dibutuhkan pertanyaannya.',
  ] },
  recap: [
    'Yang kamu ketik keluar dari perangkatmu.',
    'Jangan tempel rahasia, identitas, atau data orang.',
    'Samarkan nama dan kirim seperlunya.',
  ],
  example: {
    q: 'Kamu butuh balasan sopan soal pembayaran telat. Apa yang ditempel?',
    a: 'Keluhannya dengan nama, nomor, dan data rekening dibuang, plus nada yang kamu mau.',
  },
  q: [
    ['Untuk balasan keluhan, kirim', 'isinya tanpa nama dan nomor', 'screenshot yang jelas menampilkan nomor telepon kliennya', 'seluruh database pelanggan supaya konteksnya lengkap', 'Balasan tidak butuh identitas.', 3],
    ['Mana yang tidak boleh ditempel?', 'API key', 'siaran pers yang sudah dipublikasikan perusahaan', 'resep kue yang kamu temukan di buku masak lama', 'Key yang bocor bisa dipakai orang.', 2],
    ['Belum ada alat disetujui kantor. Kamu', 'tanya dulu sebelum pakai data', 'pakai akun pribadimu dan diam saja soal itu', 'anggap berkas kecil tidak apa dan tidak terhitung', 'Datanya milik kantor untuk diputuskan.', 2],
  ],
  real: {
    s: 'Rekan memintamu menempel slip gaji ke chatbot untuk cek pajak.',
    steps: ['Daftar yang benar-benar dibutuhkan.', 'Buat versi tersamar.', 'Tanya hanya pakai itu.'],
    prompt: 'Saya akan menempel teks yang sudah dianonimkan. Sebelum membantu, sebutkan kalau masih ada yang mengenali orang atau terlihat sensitif, dan cara menyamarkannya.\n\n[tempel]',
    free: 'Chat AI gratis mana saja; cek pengaturan privasinya.',
  },
  hw: {
    task: 'Buka pengaturan privasi alat AI-mu. Catat perlakuannya terhadap chat dan yang kamu ubah.',
    check: ['Satu alat dicek', 'Pengaturan training dijelaskan', 'Satu kebiasaan diubah'],
    model: 'Cek dua aplikasi, atur training sesuai mau, hapus chat lama berisi nama klien. Kebiasaan baru: samarkan dulu.',
  },
},
{
  t: 'Bias, hak cipta, dan kejujuran', f: 'judgement',
  goal: 'Memakai hasil AI dengan cara yang bisa dipertanggungjawabkan.',
  cards: [
    { h: 'Pelamar yang “kurang cocok”', p: [
      'Atasan Eka meminta AI mengurutkan pelamar magang. Satu portofolio kuat jatuh di bawah dengan catatan “mungkin kurang cocok dengan tim”.',
      'Tidak ada alasannya. Eka sadar pelamar itu dari kota kecil dan merasa tidak enak. Dia ingin tahu alasannya.',
    ], next: 'Mungkinkah AI tidak adil?' },
    { h: 'Ia belajar dari kita', p: [
      'Model belajar dari tulisan manusia, termasuk kebiasaan tidak adilnya.',
      'Waspada di tempat orang diperingkat: rekrutmen, penilaian, pinjaman. Hasilnya terdengar netral sehingga mudah dipercaya, seperti grafik rapi dari data yang miring. Termasuk kebiasaan yang tidak kita sadari.',
    ], next: 'Bagaimana dia bisa tahu?' },
    { h: 'Tukar satu detail', p: [
      'Dia menjalankan portofolio yang sama dua kali dan hanya mengubah nama serta kota asal.',
      'Kalau putusannya berubah, itu peringatan. Manusia harus melihat, memutuskan, dan bisa menjelaskan keputusannya. Tes kecil ini cuma butuh dua menit.',
    ], pic: true, next: 'Kalau memakai AI untuk desainnya sendiri?' },
    { h: 'Kredit dan kejujuran', p: [
      'Dia tidak meminta AI meniru karya ilustrator yang masih berkarya atau artwork sebuah brand.',
      'Dia mengikuti aturan agensi dan klien soal mengaku memakai AI, dan tidak pernah menyajikan foto atau kutipan buatan sebagai bukti asli.',
    ], next: 'Angka bisa terasa lebih adil daripada aslinya.' },
  ],
  pic: ['vs', 'Versi A', 'Portofolio sama|Nama dari satu daerah', 'Versi B', 'Portofolio sama|Nama dari daerah lain'],
  slip: { p: [
    'Atasan bilang, “AI yang menilai, jadi objektif.”',
    'Itu satu pendapat dari alat yang punya titik buta. Manusia tetap bertanggung jawab atas pilihannya.',
  ] },
  recap: [
    'Model bisa membawa bias.',
    'Tukar satu detail identitas untuk menguji.',
    'Hormati karya orang dan jujur soal AI.',
  ],
  example: {
    q: 'Klien melarang gambar AI. Idemu dibuat dengan AI. Bagaimana?',
    a: 'Jangan serahkan itu. Buat versimu sendiri lewat sketsa atau foto. Soal proses eksplorasi boleh diceritakan kalau aturan mereka mengizinkan.',
  },
  q: [
    ['Tes tukar mengecek apakah', 'identitas saja mengubah jawaban', 'model bisa menulis dalam dua gaya yang cukup berbeda', 'jawaban kedua yang diberikan lebih panjang dari pertama', 'Nama tidak boleh mengubah hasil.', 2],
    ['Klien melarang gambar AI. Kamu', 'buat sendiri saja', 'tetap pakai AI lalu edit sedikit hasilnya dengan tangan', 'pakai AI dan tidak usah menyebutnya sama sekali ke klien', 'Aturan mereka yang menentukan.', 3],
    ['Untuk peringkat pelamar, AI adalah', 'satu masukan yang dipegang manusia', 'keputusan akhir, supaya unsur emosi hilang dari situ', 'hal yang dirahasiakan dari anggota tim rekrutmen lain', 'Manusia tetap bertanggung jawab.', 2],
  ],
  real: {
    s: 'Kamu diminta menyaring pelamar dengan bantuan AI.',
    steps: ['Tulis kriteria sebelum melihat nama.', 'Jalankan dua profil identik beda nama.', 'Bandingkan juga pilihan katanya.'],
    prompt: 'Nilai profil ini 1 sampai 5 hanya terhadap kriteria ini: [kriteria]. Kutip baris yang mendukung tiap nilai.\n\n[profil]',
    free: 'Dua chat gratis terpisah.',
  },
  hw: {
    task: 'Jalankan satu tes tukar dan laporkan bedanya, walau tidak ada.',
    check: ['Satu detail diubah', 'Kedua hasil dibandingkan', 'Aturan yang akan ditambah'],
    model: 'Nilainya sama, tapi satu disebut “tegas” dan satunya “suportif”. Aturan: jelaskan hanya tindakan dan hasil.',
  },
},
{
  t: 'Claude, ChatGPT, Gemini, dan lainnya: uji sendiri', f: 'judgement',
  goal: 'Memilih alat berdasarkan tugasmu sendiri.',
  cards: [
    { h: '“Yang paling bagus yang mana?”', p: [
      'Agensi mau berlangganan satu alat AI. Seorang rekan membagikan peringkat dari video: “Alat X juara.”',
      'Eka curiga tugas di video itu tidak ada hubungannya dengan kerja mereka. Dia juga tidak mau terlihat asal tebak. Dia butuh cara yang bisa dijelaskan.',
    ], next: 'Kenapa tidak percaya peringkat saja?' },
    { h: 'Pemimpinnya gonta-ganti', p: [
      'Tiap beberapa bulan alat lain yang unggul di sesuatu. Peringkat tahun lalu kemungkinan sudah basi.',
      'Lagi pula “jago matematika” tidak banyak bicara soal menulis caption bahasa Indonesia. Seperti memilih font dari brief orang lain. Jadi ujilah dengan pekerjaanmu sendiri.',
    ], next: 'Lalu bagaimana mengujinya?' },
    { h: 'Tugasmu, nilai tanpa nama', p: [
      'Tiga tugas nyata, prompt yang sama di tiap alat, kriteria ditulis lebih dulu.',
      'Rekan menyembunyikan nama alatnya supaya favorit tidak memiringkan nilai. Blind review, seperti menilai karya desain tanpa nama pembuatnya. Nama baru dibuka setelah semua dinilai.',
    ], pic: true, next: 'Apakah hanya mutu yang dihitung?' },
    { h: 'Lihat lebih dari teksnya', p: [
      'Harga, batas gratis, mutu bahasa, ketentuan privasi, dan apakah bisa tersambung ke berkas tim.',
      'Penulis yang sedikit lebih lemah tapi bisa membuka drive-mu mungkin lebih menghemat waktu daripada yang brilian tapi tidak bisa. Tulis semuanya berdampingan di satu tabel.',
    ], next: 'Jawaban panjang bisa menipu penilai.' },
  ],
  pic: ['flow', '3 tugas nyata', 'Prompt sama', 'Nilai tanpa nama', 'Pilih'],
  slip: { p: [
    'Eka memilih alat yang jawabannya paling panjang dan paling sopan.',
    'Panjang bukan mutu. Nilai berdasarkan kriteria yang ditulis sebelum membaca.',
  ] },
  recap: [
    'Peringkat cepat basi.',
    'Uji dengan tugasmu dan nilai tanpa nama.',
    'Timbang harga, batas, privasi, dan sambungan.',
  ],
  example: {
    q: 'Bagaimana tes yang adil untuk menulis caption?',
    a: 'Beri semua alat fakta produk dan aturan yang sama. Hilangkan namanya, lalu nilai tiap caption berdasarkan aturan.',
  },
  q: [
    ['Perbandingan paling adil memakai', 'prompt yang sama untuk semua', 'prompt paling teliti untuk alat yang paling kamu suka', 'tugas yang benar-benar berbeda untuk tiap alat yang diuji', 'Bedanya jadi murni dari alat.', 2],
    ['Kenapa nama alat disembunyikan?', 'harapanmu tak memiringkan nilai', 'supaya semua alatnya menjawab jauh lebih cepat', 'karena nama alat-alat itu memang harus dirahasiakan', 'Nama yang akrab bisa diistimewakan.', 2],
    ['Alat lebih bagus tak bisa buka berkasmu', 'timbang itu sebagai bagian mutu', 'abaikan, karena yang penting hanya mutu teks hasilnya', 'pilih saja yang logonya terlihat paling bagus', 'Sambungan menghemat kerja harian.', 3],
  ],
  real: {
    s: 'Ada yang bertanya langganan mana yang layak dibayar.',
    steps: ['Pilih tiga tugas dengan syarat lolos.', 'Jalankan di paket gratis.', 'Nilai tanpa nama, lalu cek harga.'],
    prompt: 'Saya membandingkan alat AI. Tugas saya: [tugas dan konteks]. Jawaban yang baik harus: 1) [syarat] 2) [syarat] 3) [syarat].',
    free: 'Paket gratis Claude, ChatGPT, dan Gemini.',
  },
  hw: {
    task: 'Jalankan perbandingan tiga tugas dan sebut alat pilihan untuk tiap tugas.',
    check: ['Syarat ditulis dulu', 'Prompt sama', 'Alasan per tugas'],
    model: 'Dokumen panjang: A. Caption Indonesia: B. Sheets: seri. Belum berlangganan karena batas gratis cukup.',
  },
},
{
  t: 'Proyek: aturan AI pribadimu', f: 'judgement',
  goal: 'Menulis aturan yang akan kamu jalankan.',
  cards: [
    { h: '“Kamu pakai AI bagaimana?”', p: [
      'Klien baru menanyakan ini di rapat. Eka menggumam, “Hati-hati, kok.” Terdengar lemah, dan dia sadar itu.',
      'Dia sudah punya kebiasaan. Hanya belum pernah ditulis. Kliennya menunggu jawaban yang lebih jelas daripada itu. Kliennya diam menunggu.',
    ], next: 'Aturan yang berguna itu seperti apa?' },
    { h: 'Cukup spesifik untuk bisa dilanggar', p: [
      '“Saya buka setiap link sebelum mengutipnya” itu aturan. “Saya memakai AI dengan bijak” itu harapan.',
      'Kalau kamu tidak bisa tahu apakah sudah melanggarnya, ia tidak akan menuntunmu jam 11 malam menjelang tenggat. Tiap baris menyebut satu tindakan.',
    ], next: 'Aturannya mencakup apa?' },
    { h: 'Empat pertanyaan', p: [
      'Apa yang tidak pernah saya bagikan? Apa yang saya cek? Kapan saya bilang AI membantu? Apa yang tetap saya kerjakan sendiri?',
      'Maksimal sepuluh baris, cukup pendek untuk diingat tanpa membuka berkasnya. Satu baris per kebiasaan sudah cukup.',
    ], pic: true, next: 'Kenapa masih menyisakan kerjaan untuk diri sendiri?' },
    { h: 'Jaga matamu sendiri', p: [
      'Kalau semua ide pertama ditulis AI, penilaiannya tumpul, lalu dia tidak bisa membedakan hasil bagus dari yang biasa.',
      'Sketsa awal tetap dia buat dengan tangan. Lalu dia minta AI mencari situasi yang tidak dijawab aturannya. Aturannya dibaca ulang saat alat atau kerjaannya berubah.',
    ], next: 'Aturan kabur terlihat aman dan tidak melindungi siapa pun.' },
  ],
  pic: ['stack', 'Saya kerjakan sendiri', 'Saya sampaikan', 'Saya verifikasi', 'Tidak pernah saya bagikan'],
  slip: { p: [
    'Eka menulis aturan selunak itu sampai tidak mungkin dilanggar.',
    'Buat tiap aturan jadi sesuatu yang bisa dilihat temanmu saat kamu melakukannya.',
  ] },
  recap: [
    'Tulis aturan pendek yang bisa dicek.',
    'Cakup bagikan, cek, sampaikan, dan kerjakan sendiri.',
    'Tinjau saat alat atau kerjaan berubah.',
  ],
  example: {
    q: 'Ubah “hati-hati dengan data klien” jadi aturan.',
    a: '“Saya ganti nama klien dengan peran sebelum menempel apa pun.” Bisa dilihat dilakukan atau tidak.',
  },
  q: [
    ['Mana aturan yang bisa dipakai?', 'Buka link sebelum mengutip', 'Selalu berhati-hati dan bijaksana setiap memakai AI', 'Gunakan teknologi dengan cara yang arif dan bertanggung jawab', 'Bisa dicek dilakukan atau tidak.', 1],
    ['Kenapa sebagian tetap dikerjakan sendiri?', 'supaya masih bisa menilai', 'karena model sering sekali menolak mengerjakan yang mudah', 'supaya ada yang bisa mengisi waktu luangmu sehari-hari', 'Kamu mengecek yang kamu pahami.', 3],
    ['Aturan sebaiknya ditinjau', 'saat alat atau kerjaan berubah', 'tidak perlu lagi setelah ditulis dengan sangat teliti', 'hanya setelah ada yang mengeluhkan hasil kerjamu', 'Semuanya cepat berubah.', 3],
  ],
  real: {
    s: 'Sebuah tim bertanya cara kamu memakai AI.',
    steps: ['Buat draf sepuluh baris.', 'Minta model mencari celah.', 'Rapatkan dan simpan.'],
    prompt: 'Ini aturan pribadi saya memakai AI:\n\n[aturan]\n\nBeri dua situasi nyata di mana aturan ini tidak memberi tahu saya harus apa.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Terbitkan aturanmu tanpa data pribadi dan tambahkan link di Proyek. Ini menutup level Beginner.',
    check: ['Maksimal sepuluh baris', 'Mencakup empat hal', 'Tiap baris bisa dicek'],
    model: 'Saya tidak pernah menempel nomor identitas. Saya buka link sebelum mengutip. Saya sebut AI kalau ditanya. Sketsa awal saya sendiri.',
  },
},
];
