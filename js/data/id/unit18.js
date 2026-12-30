// Unit 18, sesi 69-72: Capstone. Satu cerita: Tio, desainer, membuat sesuatu untuk usaha katering tantenya.
export default [
{
  t: 'Capstone: pilih pengguna dan masalah nyata', f: 'judgement',
  goal: 'Memilih masalah yang benar-benar dialami seseorang.',
  cards: [
    { h: '“Bikin sesuatu pakai AI”', p: [
      'Ini unit terakhir. Tio ingin membuat sesuatu yang keren. Semalaman dia mendaftar ide: robot koki, pembuat gaya otomatis, menu yang bisa bicara.',
      'Tengah malam dia punya dua belas ide dan tidak punya pengguna. Kalau kanvas kosong pernah membuatmu beku, kamu tahu rasanya.',
    ], next: 'Kalau bukan di kepalanya, dia harus mencari di mana?' },
    { h: 'Mulai dari orang', p: [
      'Tantenya punya usaha katering kecil. Setiap Minggu dia menyalin pesanan dari chat ke daftar dapur, dan kadang lupa catatan “tanpa kacang”.',
      'Itu orang nyata dengan kekesalan nyata yang berulang, dan dia mau mencoba apa pun buatan Tio.',
    ], next: 'Apakah Tio langsung mulai membangun?' },
    { h: 'Amati sebelum merancang', p: [
      'Dia duduk di samping tantenya saat mengerjakannya. Ternyata tantenya juga menelepon pelanggan untuk menanyakan jam antar, langkah yang tidak pernah disebut.',
      'Orang tidak lagi sadar dengan akal-akalannya sendiri. Kamu tahu ini dari riset pengguna: lihat yang dilakukan, bukan hanya yang dikatakan.',
    ], pic: true, next: 'Bagaimana supaya proyeknya tidak membengkak terus?' },
    { h: 'Satu halaman, plus daftar “nanti dulu”', p: [
      'Dia menulis masalahnya, penggunanya, cara sekarang, perubahan yang diusulkan, cara mengukurnya, dan apa yang tidak akan dibuat.',
      'Tanpa toko online. Tanpa pembayaran. Daftar “nanti dulu” adalah cara proyek bisa selesai. Kalau ada ide baru, masukkan ke daftar itu.',
    ], next: 'Awal keliru yang menggoda adalah ini.' },
  ],
  pic: ['flow', 'Amati', 'Masalah', 'Ukuran', 'Cakupan'],
  slip: { p: [
    'Tio baru belajar subagent dan ingin proyek yang memakainya.',
    'Mulai dari alat lalu mencari kegunaan biasanya berakhir jadi sesuatu yang tidak pernah dibuka. Mulai dari hari Minggu tantenya.',
  ] },
  recap: [
    'Pilih orang nyata dengan masalah berulang.',
    'Amati cara mereka mengerjakannya sekarang.',
    'Tulis satu halaman, termasuk yang tidak dibuat.',
  ],
  example: {
    q: 'Penggunamu bilang, “Aku mau aplikasi.” Apa pertanyaanmu berikutnya?',
    a: 'Minta dia tunjukkan kejadian terakhir masalah itu. Lalu ukur, misalnya menit yang habis atau kesalahan per minggu. Jawabannya bisa saja sebuah template, bukan aplikasi.',
  },
  q: [
    ['Titik mulai terbaik adalah', 'kekesalan yang berulang', 'alat paling baru', 'ide yang tak diminta siapa pun', 'Sudah pasti ada yang butuh.', 1],
    ['Daftar “tidak akan dibuat”', 'membuat proyek bisa selesai', 'menunjukkan kurang ambisi', 'hanya untuk perusahaan besar', 'Membantu menyelesaikan.', 3],
    ['Ukuran sukses yang baik', 'menit yang dihemat per pesanan', 'pengguna akan suka', 'memakai tiga model', 'Bisa dihitung.', 3],
  ],
  real: {
    s: 'Orang yang kamu kenal kehilangan berjam-jam tiap minggu untuk satu tugas.',
    steps: ['Minta AI membuat pertanyaan terbuka.', 'Amati orangnya mengerjakan sekali.', 'Tempel catatanmu dan susun satu halaman.'],
    prompt: 'Saya akan mengamati [siapa] mengerjakan [tugas]. Beri 8 pertanyaan terbuka tentang apa yang sebenarnya mereka lakukan, bukan tentang AI. Setelah saya tempel catatan, sebutkan masalahnya, dan apa yang saya anggap benar tanpa bukti.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Tulis satu halamanmu dan minta penggunamu membenarkannya.',
    check: ['Ada pengguna yang jelas', 'Ukuran yang bisa dihitung', 'Ada daftar “nanti dulu”'],
    model: 'Pengguna: tante saya. Masalah: menyalin pesanan hari Minggu, 90 menit, ada salah. Ukuran: menit dan catatan terlewat. Nanti: pembayaran.',
  },
},
{
  t: 'Capstone: buat versi terkecil', f: 'building',
  goal: 'Membuat satu hal jalan dari awal sampai akhir.',
  cards: [
    { h: 'Terus membesar', p: [
      'Hari kedua, rencana Tio sudah punya login, kalender, dasbor, dan mode gelap. Satu hal yang dibutuhkan tantenya malah belum jalan.',
      'Mendekorasi sebelum strukturnya beres adalah jebakan yang dikenal semua desainer. Rasanya produktif, padahal intinya belum tersentuh.',
    ], next: 'Apa yang harus dibuat lebih dulu?' },
    { h: 'Satu irisan tipis', p: [
      'Pesan masuk, daftar dapur keluar, dengan alergi ditandai jelas. Itu saja.',
      'Kalau sudah jalan dari ujung ke ujung, yang lain bisa ditambah, atau dengan senang hati ditinggalkan. Irisan kecil yang bisa dipakai lebih berguna daripada rencana besar.',
    ], next: 'Bagaimana dia tahu itu sudah benar?' },
    { h: 'Tulis tes sebelum membangun', p: [
      'Dia mengumpulkan sepuluh pesan asli, nama-namanya dihapus, lalu menulis apa yang wajib muncul di daftar untuk masing-masing.',
      'Sekarang tiap perubahan punya nilai. Ini eval dari Unit 13, disiapkan sebelum ada yang bisa dinilai. Jadi nanti tidak ada tebak-tebakan.',
    ], next: 'Lalu dibangun pakai apa?' },
    { h: 'Pilih yang paling sederhana dan lulus', p: [
      'Prompt tersimpan di chat mungkin sudah cukup. Kalau tidak, otomatisasi, dan baru setelah itu aplikasi kecil.',
      'Kalau sebuah prompt lulus sepuluh kasus, rilis prompt itu. Makin sedikit dibangun, makin sedikit yang rusak, dan tantenya bisa pakai besok.',
    ], pic: true, next: 'Kesalahan klasik bersembunyi di tambahan.' },
  ],
  pic: ['flow', 'Contoh', 'Tes', 'Buat sesederhana mungkin', 'Lulus?'],
  slip: { p: [
    'Tio menghabiskan akhir pekan untuk akun dan pengaturan sebelum satu pesanan pun diproses.',
    'Semua itu tidak berarti kalau daftarnya salah. Buat tugas intinya jalan dulu.',
  ] },
  recap: [
    'Buat satu tugas untuk satu pengguna.',
    'Tulis test case lebih dulu.',
    'Pakai rancangan paling sederhana yang lulus.',
  ],
  example: {
    q: 'Prompt tersimpan lulus 9 dari 10, dan yang gagal adalah “tanpa kacang”. Dirilis?',
    a: 'Belum: melewatkan alergi itu serius. Perbaiki dulu, jalankan lagi kesepuluhnya, dan tantenya tetap mengecek daftar. Nilai saja tidak menunjukkan seberapa parah kesalahannya.',
  },
  q: [
    ['Buat lebih dulu', 'satu tugas inti sampai selesai', 'halaman login', 'layar pengaturan', 'Tambahan percuma kalau intinya belum jalan.', 1],
    ['Test case ditulis', 'sebelum membangun', 'hanya setelah rilis', 'tidak perlu untuk alat kecil', 'Ia memberi tahu kapan selesai.', 2],
    ['Kalau prompt tersimpan sudah cukup', 'rilis prompt itu', 'tetap bangun platform', 'batalkan proyek', 'Lebih sedikit dibuat, lebih sedikit rusak.', 3],
  ],
  real: {
    s: 'Penggunamu punya waktu hari Sabtu untuk mencobanya.',
    steps: ['Kumpulkan sepuluh contoh nyata tanpa data pribadi.', 'Minta tiga rancangan, dari yang paling sederhana.', 'Buat yang disarankan lalu nilai.'],
    prompt: 'Saya desainer. Ini satu halaman saya dan 10 contoh nyata: [tempel]. Usulkan tiga cara paling sederhana, dari tanpa kode sampai pakai kode, sebutkan yang tidak bisa dilakukan masing-masing, dan sarankan satu. Lalu tuntun saya langkah demi langkah.',
    free: 'Chat gratis dengan prompt tersimpan bisa jadi seluruh produknya.',
    paid: 'Claude Code atau alat otomatisasi.',
  },
  hw: {
    task: 'Selesaikan versi pertama yang jalan dan catat nilainya.',
    check: ['Tugas inti jalan sampai selesai', 'Sepuluh kasus dinilai', 'Yang gagal dicatat'],
    model: 'Prompt tersimpan. Nilai pertama 7 dari 10. Ditambah aturan alergi dan bentuk daftar tetap: 10 dari 10. Tetap dicek sebelum dicetak.',
  },
},
{
  t: 'Capstone: uji dengan orang sungguhan', f: 'judgement',
  goal: 'Mengetahui di mana ia gagal di tangan nyata.',
  cards: [
    { h: 'Gatal ingin membantu', p: [
      'Tante Tio membuka alatnya dan kursornya berhenti di tombol yang salah. Tio sudah condong ke depan mau menunjuk.',
      'Tahan tanganmu. Tidak enak memang, seperti melihat orang melewatkan judul di postermu. Padahal di rumah nanti, tidak ada Tio yang bisa menunjuk.',
    ], next: 'Jadi dia harus bagaimana?' },
    { h: 'Beri tugas, lalu diam', p: [
      'Dia berkata, “Buat daftar dapur minggu depan,” lalu mencatat setiap jeda, helaan napas, dan salah klik.',
      'Momen-momen itu temuannya. Kalau dia menjelaskan layarnya, yang ia pelajari hanya bahwa penjelasannya berhasil. Biarkan dia mencari sendiri dulu.',
    ], next: 'Sekarang catatannya penuh. Mulai dari mana?' },
    { h: 'Urutkan dari yang paling menyakitkan', p: [
      'Tiga tumpukan: menghalangi tugas, memperlambat, atau cuma tampak aneh. Alergi terlewat itu menghalangi. Kolom sempit memperlambat. Judul pucat bisa menunggu.',
      'Perbaiki sesuai urutan itu, walau sebagai desainer judulnya paling mengganggunya. Selera desain boleh menunggu sampai yang penting beres.',
    ], pic: true, next: 'Perbaikannya benar-benar membantu?' },
    { h: 'Ukur lagi', p: [
      'Dia menjalankan lagi sepuluh kasus dan mengukur waktu tugas hari Minggu sekali lagi. Sebelum: 90 menit. Sesudah: apa pun kata jam.',
      'Angka jujur, sekalipun kecil, lebih berharga daripada “tante suka kok”. Catat angkanya di halaman yang sama.',
    ], next: 'Ada jenis masukan yang bisa mengecoh.' },
  ],
  pic: ['cycle', 'Amati', 'Urutkan', 'Perbaiki', 'Ukur'],
  slip: { p: [
    'Tantenya bilang, “Bagus banget!” lalu tidak pernah membukanya lagi.',
    'Pujian itu gratis. Dipakai di hari Minggu biasa, tanpa Tio di sana, itulah buktinya.',
  ] },
  recap: [
    'Amati dengan diam saat mereka mencoba.',
    'Perbaiki dulu yang menghalangi tugas.',
    'Ukur lagi setelah memperbaiki.',
  ],
  example: {
    q: 'Dia tidak menemukan tempat menempel pesan, dan juga tidak suka font-nya. Mana dulu?',
    a: 'Kotak tempelnya. Kalau tidak bisa mulai, yang lain tidak berarti. Catat soal font dan perbaiki setelah tugasnya jalan.',
  },
  q: [
    ['Saat mereka mencoba, kamu', 'diam dan mengamati', 'menuntun setiap klik', 'mengambil mouse', 'Kamu tahu di mana gagalnya.', 1],
    ['Perbaiki dulu', 'yang menghentikan tugas', 'warna judul', 'animasi yang cantik', 'Percuma kalau tidak bisa selesai.', 2],
    ['Pujian tanpa pemakaian adalah', 'bukti yang lemah', 'bukti bahwa berhasil', 'pengganti pengujian', 'Orang memuji yang tak pernah dipakai.', 3],
  ],
  real: {
    s: 'Penggunamu duduk mencobanya untuk pertama kali.',
    steps: ['Beri satu tugas tanpa instruksi.', 'Catat setiap keraguan.', 'Urutkan dan perbaiki penghalangnya.'],
    prompt: 'Ini catatan saya saat mengamati orang memakai alat saya: [tempel]. Kelompokkan jadi menghalangi, memperlambat, dan kosmetik. Untuk tiap penghalang, sarankan perbaikan terkecil. Jangan tambah fitur baru.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Jalankan dua sesi uji dan laporkan sebelum dan sesudah.',
    check: ['Dua sesi diamati', 'Temuan sudah diurutkan', 'Satu angka diukur ulang'],
    model: 'Sesi 1: macet saat menempel, satu catatan terlewat. Keduanya diperbaiki. Sesi 2: selesai sendiri 25 menit, bukan 90.',
  },
},
{
  t: 'Capstone: rilis dan ceritakan', f: 'judgement',
  goal: 'Menyerahkan dengan baik dan menunjukkan yang kamu pelajari.',
  cards: [
    { h: 'Lima persen terakhir', p: [
      'Sudah jalan. Tio tetap memoles, karena menyerahkannya terasa seperti saat karyanya bakal dinilai.',
      'Deg-degan itu wajar. Alat yang dipakai dengan batas yang diketahui lebih membantu daripada yang sempurna tapi tersimpan di folder. Menunda terus tidak membuatnya lebih aman.',
    ], next: 'Apa yang tantenya butuhkan di hari itu?' },
    { h: 'Serahkan dengan ramah', p: [
      'Panduan pendek dengan screenshot, apa yang tidak bisa dilakukan alat, dan cara menghubunginya.',
      '“Selalu cek alergi sendiri” ditaruh paling atas. Tantenya harus tahu kapan tidak boleh percaya. Temani dia saat pertama kali memakainya, lalu biarkan sendiri.',
    ], next: 'Lalu untuk portofolionya sendiri?' },
    { h: 'Ceritakan', p: [
      'Dia menulis masalahnya, apa yang dicoba, apa yang diukur, dan apa yang mengejutkan, dengan satu gambar.',
      'Sertakan yang gagal. Itu menunjukkan pertimbangan, dan bagian itulah yang diingat orang. Pakai bahasa biasa saja, dan pendek.',
    ], pic: true, next: 'AI berubah tiap bulan. Lalu bagaimana?' },
    { h: 'Terus belajar tanpa panik', p: [
      'Saat model baru muncul, dia menjalankan dulu sepuluh kasusnya sebelum pindah. Fakta seperti nama dan harga dicek di dokumentasi resmi.',
      'Kamu tidak perlu mengikuti semua pengumuman. Simpan test case-mu, tetap penasaran, dan terus membuat untuk orang nyata.',
    ], next: 'Satu kebiasaan terakhir bisa membuat semuanya macet.' },
  ],
  pic: ['flow', 'Serahkan', 'Tulis', 'Bagikan', 'Masalah berikutnya'],
  slip: { p: [
    'Tio menunggu sempurna dulu sebelum menunjukkan ke siapa pun.',
    'Tidak akan pernah sempurna. Rilis versi yang jujur, tulis batasnya, dan perbaiki lewat pemakaian nyata.',
  ] },
  recap: [
    'Beri panduan pendek dengan batas yang jelas.',
    'Tulis masalah, percobaan, ukuran, dan pelajarannya.',
    'Uji ulang sebelum ganti model, dan cek fakta di sumber resmi.',
  ],
  example: {
    q: 'Ada model lebih baru dan teman bilang, “Ganti hari ini.” Apa yang kamu lakukan?',
    a: 'Jalankan sepuluh kasusmu di model itu, terutama yang soal alergi. Ganti hanya kalau hasilnya minimal sama baiknya dan biayanya masih masuk akal.',
  },
  q: [
    ['Catatan rilis harus memuat', 'apa yang tidak bisa dilakukan', 'janji tanpa kesalahan', 'jam belajarmu', 'Orang perlu tahu kapan tak boleh bergantung.', 1],
    ['Saat model baru muncul', 'uji ulang sebelum pindah', 'langsung ganti di mana-mana', 'abaikan pembaruan selamanya', 'Bisa jadi lebih buruk di kasusmu.', 3],
    ['Untuk fakta produk terkini, pakai', 'dokumentasi resmi', 'blog lama', 'ingatan model', 'Itu yang terus diperbarui.', 3],
  ],
  real: {
    s: 'Kamu menuntaskan 72 sesi dan punya karya untuk ditunjukkan.',
    steps: ['Tulis catatan kasar, termasuk yang gagal.', 'Biarkan AI menanyaimu.', 'Tulis sendiri di bawah 400 kata lalu publikasikan.'],
    prompt: 'Ini catatan kasar proyek akhir saya: [catatan]. Tanyai saya sampai masalah, bukti, dan hasilnya jelas. Lalu sarankan kerangka di bawah 400 kata. Saya yang akan menulisnya.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Publikasikan studi kasusmu dan tambahkan di Proyek.',
    check: ['Masalah dan pengguna jelas', 'Satu hasil yang diukur', 'Ada batas dan pelajaran'],
    model: 'Asisten daftar dapur: 90 menit jadi 25. Alergi tetap dicek orang. Pelajaran: mengamati menemukan langkah yang tidak pernah disebut.',
  },
},
];
