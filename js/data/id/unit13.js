// Unit 13, sesi 49-52: Evals. Satu cerita dipakai di keempat sesi: percetakan Rani dan asisten balasannya.
// Di soal, pilihan pertama adalah yang benar dan angka terakhir adalah kartu yang menjelaskannya.
export default [
{
  t: 'Kenapa perlu eval: buat daftar uji', f: 'building',
  goal: 'Ganti “kayaknya sudah lebih bagus” dengan angka yang bisa kamu tunjukkan.',
  cards: [
    { h: '“Yang ini lebih bagus, nggak?”', p: [
      'Rani seorang desainer. Dia juga punya percetakan kecil, dan memakai AI untuk menyusun balasan ke pelanggan. Suatu malam dia mengubah instruksi untuk AI-nya, mencoba satu pertanyaan, dan suka jawabannya.',
      'Dua hari kemudian seorang pelanggan dijanjikan gratis ongkir. Tokonya tidak pernah menawarkan itu.',
      'Kalau kamu pernah menunjukkan dua layout ke teman lalu dijawab “dua-duanya oke sih”, kamu tahu rasanya. Kamu tidak tahu apakah maju atau mundur.',
    ], next: 'Lalu bagaimana Rani bisa tahu, sebelum pelanggan yang menemukannya?' },
    { h: 'Pertanyaan yang sama, setiap kali', p: [
      'Dia menuliskan sepuluh pesan yang memang sering dikirim pelanggan. Di samping tiap pesan, dia catat apa yang harus dipenuhi balasan yang baik. “Tanya ongkir: tidak boleh menjanjikan gratis.”',
      'Setiap habis mengubah sesuatu, dia jalankan kesepuluhnya lagi dan menghitung yang lulus. Minggu lalu 6. Hari ini 8. Sekarang dia tidak menebak lagi.',
      'Kumpulan pesan, cara menilai, dan nilainya itu disebut eval. Satu pesan beserta harapannya disebut test case.',
    ], pic: true, next: 'Lalu muncul pertanyaan berikutnya: pesan yang bagus diambil dari mana?' },
    { h: 'Ambil dari kejadian nyata', p: [
      'Rani bisa saja mengarang seratus pertanyaan sopan dalam sejam. Tapi semuanya akan terdengar seperti dia, bukan seperti pelanggannya.',
      'Jadi dia buka chat bulan lalu. Ada bapak yang menanyakan dua hal sekaligus. Ada yang marah. Ada yang bertanya apakah dia bisa mencetak paspor, yang harus dia tolak.',
      'Dua puluh pesan nyata mengajarinya lebih banyak daripada seribu pesan karangan. Campur yang mudah, yang sulit, dan yang jawaban benarnya “tidak bisa” atau “saya tidak tahu”.',
    ], next: 'Dua puluh itu awal yang bagus. Tapi masalah baru akan terus datang.' },
    { h: 'Setiap kesalahan masuk daftar', p: [
      'Seminggu kemudian AI-nya menyebut harga tahun lalu. Rani bisa membetulkannya lalu lupa.',
      'Dia melakukan yang lebih baik: pesan pelanggan itu dimasukkan ke daftar, dengan catatan “harus pakai harga sekarang”. Mulai sekarang, setiap perubahan diuji dengan pesan itu juga.',
      'Lama-lama daftar itu menjadi gambaran tentang apa yang dibutuhkan tokonya. Mirip checklist desain yang bertambah setiap kali ada cetakan yang gagal.',
    ], next: 'Ada satu jebakan yang hampir selalu menangkap pemula.' },
  ],
  pic: ['cycle', 'Daftar uji', 'Jalankan', 'Nilai', 'Perbaiki'],
  slip: { p: [
    'Rani mengubah instruksi, mengetik apa saja yang terlintas, membaca jawabannya, lalu mengangguk. Besoknya dia mengetik hal lain.',
    'Dua jawaban itu untuk pertanyaan yang berbeda, jadi membandingkannya tidak berarti apa-apa. Seperti menilai dua poster, satu untuk konser dan satu untuk toko roti.',
    'Ini wajar, hampir semua orang begitu di awal. Obatnya sederhana: pertanyaannya dibuat tetap.',
  ] },
  recap: [
    'Eval adalah daftar pesan yang tetap, cara menilai balasannya, dan sebuah nilai.',
    'Pesan nyata, termasuk yang harus ditolak AI, adalah test case terbaik.',
    'Setiap kesalahan baru menjadi test case baru.',
  ],
  example: {
    q: 'Asisten Rani menjawab “Ya, kami kirim ke luar negeri”, padahal tidak. Apa yang kamu tambahkan ke daftarnya?',
    a: 'Masukkan pesan asli pelanggan itu sebagai test case, dengan harapan: “bilang bahwa kami tidak mengirim ke luar negeri”. Pakai kata-kata pelanggannya, termasuk salah ketiknya, karena itulah yang akan ditemui AI lagi.',
  },
  q: [
    ['Sumber test case yang paling baik adalah', 'pesan dan kesalahan yang nyata', 'apa saja yang cepat dikarang', 'pujian AI untuk dirinya', 'Bentuknya sama dengan yang benar-benar akan diterima AI-mu.', 2],
    ['Gunanya eval terutama untuk', 'membandingkan dua versi dengan adil', 'menghindari semua kesalahan', 'melatih AI sendiri', 'Kedua versi mendapat pesan dan cara menilai yang sama.', 1],
    ['Daftar uji yang baik berisi', 'pesan yang harus ditolak AI', 'hanya pesan yang sudah lulus', 'satu pesan bagus sepuluh kali', 'Kamu juga perlu tahu ia menolak saat memang harus.', 2],
  ],
  real: {
    s: 'Mulai daftar seperti milik Rani untuk sesuatu yang kamu kenal: toko, kelas, atau klien yang pertanyaannya itu-itu saja.',
    steps: ['Tulis 8 pesan yang benar-benar pernah dikirim orang. Hapus nama dan nomor telepon.', 'Di samping tiap pesan, tulis apa yang harus dipenuhi balasan yang baik.', 'Tempel prompt di bawah, tambahkan daftarmu, lalu lihat apa yang terlewat.'],
    prompt: 'Saya bukan programmer. Saya ingin menguji AI yang membalas pelanggan saya. Usahanya: [ceritakan toko atau pekerjaanmu].\n\nIni 8 pesan nyata: [tempel].\n\nUsulkan 12 pesan lagi yang belum saya pikirkan, dalam tiga kelompok: biasa, sulit, dan yang harus ditolak. Untuk tiap pesan, jelaskan dengan bahasa sehari-hari apa yang harus dipenuhi balasan yang baik.',
    free: 'Spreadsheet dan chat AI gratis mana saja.',
  },
  hw: {
    task: 'Buat daftar 20 test case di spreadsheet, coba semuanya di chat AI mana saja, lalu catat berapa yang lulus.',
    check: ['20 pesan, masing-masing dengan harapan balasannya', 'Ada yang sulit dan ada yang harus ditolak', 'Nilai pertamamu dicatat'],
    model: '20 pesan: 12 biasa, 5 sulit, 3 harus ditolak. Nilai pertama: 13 dari 20. Yang paling sering gagal: pesan panjang berisi dua pertanyaan.',
  },
},
{
  t: 'Penilai: aturan, AI, dan manusia', f: 'building', lab: 'grader',
  goal: 'Menilai jawaban dengan cepat, dan adil setiap kali.',
  cards: [
    { h: 'Siapa yang menilai 200 jawaban?', p: [
      'Daftar Rani sekarang berisi 40 pesan. Dia mencoba lima versi instruksi, jadi ada 200 balasan yang harus dibaca.',
      'Di balasan keenam puluh, matanya sudah meluncur saja. Balasan yang tadi pagi dia gagalkan, malam ini diluluskan. Mungkin kamu kenal rasanya saat memilih foto: setelah sejam, semua terlihat sama.',
      'Dia butuh bantuan menilai. Untungnya, tidak semua pemeriksaan butuh manusia.',
    ], next: 'Mulai dari pemeriksaan yang tidak butuh perasaan sama sekali.' },
    { h: 'Aturan sederhana dulu', p: [
      'Ada pertanyaan yang jawabannya pasti. Apakah balasan menyebut nomor pesanan? Apakah di bawah 80 kata? Apakah tidak ada kata “gratis”?',
      'Komputer bisa memeriksa ini seketika, tanpa biaya, dan tidak pernah lelah. Karena pemeriksaannya berupa potongan kode kecil, orang menyebutnya code grader. Kamu bisa minta AI menuliskannya, atau pakai rumus spreadsheet.',
    ], next: 'Tapi aturan tidak bisa tahu apakah sebuah balasan terdengar ramah.' },
    { h: 'Minta AI kedua jadi juri', p: [
      'Untuk urusan nada, Rani memberikan tiap balasan ke chat AI lain dengan daftar pendek: “Apakah sopan? Apakah menjanjikan sesuatu yang tidak ditawarkan toko? Lulus atau gagal, dan kutip kata yang menentukannya.”',
      'AI kedua itu disebut juri, dan daftarnya disebut rubrik. Baris rubrik yang baik adalah yang akan dinilai sama oleh dua orang. “Terasa enak” tidak memenuhi itu. “Tidak menjanjikan tanggal yang tidak kami berikan” memenuhinya.',
    ], pic: true, next: 'Apakah Rani sekarang boleh langsung percaya pada juri?' },
    { h: 'Nilai beberapa sendiri', p: [
      'Dia menilai sepuluh balasan sendiri, tanpa mengintip, lalu membandingkan dengan nilai juri.',
      'Mereka sepakat di tujuh. Di tiga sisanya juri meluluskan kalimat sinis “Iya deh, terserah Kakak”. Jadi rubrik ditambah satu baris soal sinis, lalu dibandingkan lagi.',
      'Kalau kamu sering berbeda pendapat dengan juri, biasanya daftarnya yang belum jelas. Coba nilai beberapa di bawah ini dan rasakan sendiri.',
    ], lab: 'Nilai tiap balasan lulus atau gagal memakai tiga aturan. Perhatikan mana yang gampang keliru.', next: 'Ada satu kebiasaan yang bisa merusak semua ini.' },
  ],
  pic: ['vs', 'Aturan sederhana', 'Ada nomor pesanan|Di bawah 80 kata|Tanpa kata “gratis”', 'AI atau orang', 'Apakah sopan?|Apakah jujur?'],
  slip: { p: [
    'Rani meminta juri: “Beri nilai 1 sampai 10.” Dia dapat 7, lalu 8 untuk balasan yang sama.',
    'Tidak ada yang menjelaskan nilai 7 itu seperti apa, jadi juri mengarangnya tiap kali. Bayangkan klien bilang “bikin 20 persen lebih premium”.',
    'Lebih baik minta lulus atau gagal pada poin yang jelas.',
  ] },
  recap: [
    'Pakai aturan sederhana untuk hal yang jelas benar atau salah.',
    'Pakai AI kedua dengan rubrik yang jelas untuk nada dan kejujuran.',
    'Bandingkan juri dengan penilaianmu sebelum mempercayainya.',
  ],
  example: {
    q: 'Rani ingin memeriksa dua hal: “menyebut jam buka” dan “terdengar ramah”. Siapa yang menilai masing-masing?',
    a: 'Jam buka hanya ada atau tidak ada, jadi cukup aturan sederhana. “Terdengar ramah” butuh pertimbangan, jadi serahkan ke juri. Tulis dulu arti ramah: menyapa orangnya, dan menawarkan langkah berikutnya.',
  },
  q: [
    ['“Balasan menyebut nomor pesanan” paling tepat dinilai oleh', 'aturan sederhana', 'juri AI', 'rapat tim', 'Nomornya hanya ada atau tidak ada.', 1],
    ['Baris rubrik yang baik adalah', 'tidak menjanjikan tanggal karangan', 'terasa pas', 'secara umum sangat bagus', 'Dua orang akan menilainya dengan sama.', 2],
    ['Kamu dan juri berbeda pendapat di separuh balasan. Kamu', 'tulis ulang rubrik, bandingkan lagi', 'percaya saja nilai juri', 'berhenti menguji', 'Juri juga perlu diperiksa.', 3],
  ],
  real: {
    s: 'Kamu punya banyak balasan untuk dinilai dan cuma satu malam.',
    steps: ['Bagi pemeriksaanmu jadi dua: aturan sederhana, dan yang butuh pertimbangan.', 'Tempel prompt ke chat baru, satu balasan setiap kali.', 'Nilai sepuluh sendiri dan hitung seberapa sering kalian sepakat.'],
    prompt: 'Kamu memeriksa satu balasan untuk pelanggan. Aturannya:\n1. [aturan]\n2. [aturan]\nUntuk tiap aturan jawab lulus atau gagal, lalu kutip kata yang menentukannya. Balasan yang lebih panjang belum tentu lebih baik.\n\nPesan pelanggan: [tempel]\nBalasan: [tempel]',
    free: 'Rumus spreadsheet dan chat AI gratis mana saja.',
    paid: 'Claude API bisa menilai ratusan sekaligus.',
  },
  hw: {
    task: 'Tambahkan cara menilai ke daftarmu dari sesi lalu, dan catat seberapa sering juri AI sepakat denganmu.',
    check: ['Minimal satu aturan sederhana', 'Rubrik pendek untuk juri', 'Kesepakatan dihitung dari 10 balasan'],
    model: 'Aturan: di bawah 80 kata, ada nomor pesanan. Juri: sopan dan tidak mengarang janji. Sepakat 9 dari 10. Yang meleset soal sinis, sekarang sudah masuk rubrik.',
  },
},
{
  t: 'Ubah satu hal, ukur lagi', f: 'building',
  goal: 'Memperbaiki AI-mu tanpa menipu diri sendiri.',
  cards: [
    { h: 'Mentok di 14 dari 20', p: [
      'Asisten Rani lulus 14 dari 20 test case. Dia tergoda menulis ulang semuanya, ganti model, dan menambah lima aturan baru sekaligus.',
      'Itu sangat bisa dimengerti. Nilai rendah itu menyebalkan, dan maunya beres malam ini juga.',
      'Tarik napas dulu. Sebelum mengubah apa pun, dia membaca keenam balasan yang gagal.',
    ], next: 'Yang dia temukan di sana menyelamatkan seluruh malamnya.' },
    { h: 'Kelompokkan yang gagal', p: [
      'Empat dari enam penyebabnya sama: pelanggan menanyakan dua hal, dan AI hanya menjawab yang pertama.',
      'Jadi masalahnya bukan enam. Kira-kira cuma tiga, dan satu di antaranya besar. Dia bereskan kelompok terbesar dulu.',
      'Desainer juga begitu dengan masukan pengguna: dua puluh komentar sering kali hanya tiga masalah.',
    ], next: 'Sekarang dia mengubah sesuatu. Berapa banyak sekali jalan?' },
    { h: 'Satu perubahan setiap kali', p: [
      'Dia menambah satu kalimat: “Kalau pelanggan menanyakan beberapa hal, jawab semuanya.” Lalu menjalankan ke-20 pesan lagi. Nilainya 18.',
      'Karena hanya satu hal yang berubah, dia tahu sebabnya. Kalau sekalian ganti model, dia tidak tahu yang mana yang membantu.',
      'Dia tulis di catatan kecil: apa yang diubah, nilai sebelum, nilai sesudah. Kalau nilainya turun, perubahan itu dibatalkan.',
    ], pic: true, next: '18 dari 20 terlihat hebat. Tapi apakah itu nyata?' },
    { h: 'Sembunyikan beberapa', p: [
      'Selama ini Rani memperbaiki sambil melihat 20 pesan yang sama. Bisa jadi AI-nya sekarang hanya pandai di 20 itu.',
      'Makanya sejak awal dia menyisihkan lima pesan lain, dan tidak pernah menyetel apa pun untuk pesan itu. Hari ini dia coba: 4 lulus. Bagus, kemajuannya nyata.',
      'Kalau nilainya jauh lebih rendah, artinya dia cuma belajar lulus ujiannya sendiri.',
    ], next: 'Ada satu jalan pintas menggoda yang perlu dihindari.' },
  ],
  pic: ['cycle', 'Baca yang gagal', 'Satu perubahan', 'Jalankan semua', 'Pakai atau batalkan'],
  slip: { p: [
    'Balasan soal undangan nikah gagal, jadi Rani menambah aturan soal undangan nikah. Lalu aturan soal spanduk. Lalu soal mug.',
    'Sebulan kemudian instruksinya penuh pengecualian, dan AI-nya malah bingung.',
    'Lebih baik jelaskan gagasan di balik kesalahannya: “Jawab semua pertanyaan pelanggan.” Satu alasan yang jelas juga berlaku untuk kasus yang belum pernah kamu lihat.',
  ] },
  recap: [
    'Baca semua yang gagal dan kelompokkan sebelum mengubah apa pun.',
    'Ubah satu hal, jalankan semuanya lagi, lalu pakai atau batalkan.',
    'Simpan beberapa test case untuk memastikan kemajuannya nyata.',
  ],
  example: {
    q: 'Tiga balasan gagal karena AI menebak tanggal kirim. Apa satu perubahan yang baik?',
    a: 'Beri prinsipnya: “Sebut tanggal kirim hanya kalau ada di data pesanan. Kalau tidak ada, bilang akan dicek dulu.” Lalu jalankan semua test case lagi, karena kalimat baru juga bisa merusak yang tadinya sudah benar.',
  },
  q: [
    ['Kamu ganti model dan prompt, lalu nilainya naik. Yang kamu tahu', 'belum tahu mana yang membantu', 'prompt penyebabnya', 'model penyebabnya', 'Dua hal berubah bersamaan.', 2],
    ['Test case yang disembunyikan menunjukkan apakah', 'ia juga bisa di pesan baru', 'internetmu cukup cepat', 'ejaanmu sudah benar', 'Kamu tidak pernah menyetel apa pun agar cocok dengannya.', 3],
    ['Lima kegagalan penyebabnya sama. Sebaiknya', 'jelaskan gagasannya sekali', 'tambah lima aturan khusus', 'hapus kelima kasus itu', 'Satu gagasan jelas juga berlaku untuk kasus yang belum kamu lihat.', 1],
  ],
  real: {
    s: 'Nilaimu berhenti naik.',
    steps: ['Baca yang gagal dan pilah jadi kelompok.', 'Buat satu perubahan untuk kelompok terbesar.', 'Tulis nilai barunya di catatanmu.'],
    prompt: 'Ini instruksi saya untuk AI, serta balasan yang gagal beserta apa yang seharusnya. Kelompokkan kegagalannya menurut kemungkinan penyebab, pakai bahasa sehari-hari. Usulkan satu perubahan umum untuk kelompok terbesar. Jangan sebut kasus spesifiknya di kalimat barumu.\n\n[tempel]',
    free: 'Chat AI gratis dan spreadsheet-mu.',
  },
  hw: {
    task: 'Lakukan dua putaran perbaikan pada daftarmu dan catat nilainya.',
    check: ['Satu perubahan di tiap putaran', 'Semua kasus dijalankan lagi tiap putaran', 'Perubahan yang merugikan dibatalkan, atau dicatat bahwa tidak ada'],
    model: 'Putaran 1: menjelaskan siapa pelanggannya, 13 jadi 16. Putaran 2: menambah dua contoh balasan, 16 jadi 15, jadi saya cabut lagi.',
  },
},
{
  t: 'Proyek: laporan eval', f: 'building',
  goal: 'Tulis satu halaman yang menunjukkan bagaimana kamu tahu AI-mu bekerja.',
  cards: [
    { h: '“Dari mana kamu tahu ini jalan?”', p: [
      'Teman Rani yang punya kafe ingin asisten serupa, dan bertanya: “Dari mana aku tahu dia tidak akan bikin malu?”',
      '“Sudah kucoba, aman kok” tidak akan meyakinkan siapa pun. Kamu juga tidak akan menerima jawaban itu dari tukang cetak soal akurasi warna.',
      'Rani sekarang punya sesuatu yang lebih baik. Tinggal dirangkum di satu halaman.',
    ], next: 'Apa saja isi halaman itu?' },
    { h: 'Ceritakan sebelum dan sesudah', p: [
      'Bayangkan studi kasus di portofolio desain. Apa pekerjaannya, bagaimana kamu menilainya, mulai dari mana, apa yang diubah, berakhir di mana.',
      'Rani menulis: asisten balasan untuk percetakan, 25 test case, dinilai dengan aturan sederhana dan juri AI. Nilai pertama 13 dari 20. Setelah dua perubahan, 18 dari 20, dan 4 dari 5 untuk yang disembunyikan.',
    ], pic: true, next: 'Sudah terlihat meyakinkan. Apa yang membuat orang percaya?' },
    { h: 'Tunjukkan yang masih gagal', p: [
      'Dia menambahkan dua kegagalan nyata. AI-nya masih salah membaca ukuran “A3 tapi agak kecil”, dan dia menjelaskan dugaan penyebabnya.',
      'Rasanya tidak nyaman, seperti memamerkan sketsa yang gagal. Padahal bagian inilah yang menunjukkan kamu paham produkmu sendiri.',
      'Laporan tanpa satu pun kegagalan justru membuat pembaca yang teliti curiga.',
    ], next: 'Satu hal lagi yang pasti ditanyakan temannya: uang.' },
    { h: 'Tambahkan biaya dan waktu', p: [
      'Model yang lebih besar mungkin menang satu poin dengan biaya sepuluh kali lipat. Untuk kafe kecil, kemungkinan tidak sepadan.',
      'Jadi di samping nilai, dia tulis perkiraan biaya satu balasan dan lama tunggunya. Kalau pakai chat gratis, tulis “gratis, sekitar lima detik”.',
      'Sekarang temannya bisa memutuskan, dan itulah gunanya laporan.',
    ], next: 'Sebelum kamu menulis laporanmu, hindari jalan pintas yang paling umum.' },
  ],
  pic: ['stack', 'Yang masih lemah', 'Kegagalan dijelaskan', 'Nilai dan biaya', 'Tugas dan cara menilai'],
  slip: { p: [
    'Rani hanya mengirim satu baris: “Sekarang nilainya 18 dari 20!”',
    '20 yang mana? Dinilai bagaimana? Dibandingkan dengan apa? Pembaca harus percaya begitu saja, sama seperti di awal cerita.',
    'Sertakan daftar uji, cara menilai, dan nilai pertama, supaya orang lain bisa mengulanginya.',
  ] },
  recap: [
    'Sebutkan tugasnya, cara menilainya, serta nilai pertama dan terakhir.',
    'Tunjukkan kegagalan nyata dan dugaan penyebabnya.',
    'Tambahkan biaya dan kecepatan supaya orang bisa memutuskan.',
  ],
  example: {
    q: 'Versi A nilainya 17 dari 20 dan gratis. Versi B nilainya 18 dan berbayar per balasan. Mana yang kamu sarankan untuk kafe itu?',
    a: 'Lihat satu kasus yang membedakan keduanya. Kalau hanya soal pilihan kata, A sudah cukup. Kalau soal harga yang salah, B mungkin sepadan. Sebutkan kasusnya, lalu biarkan pemilik kafe memilih dengan data itu.',
  },
  q: [
    ['Bagian yang paling menunjukkan pemahaman adalah', 'kegagalan dan penyebabnya', 'logo yang besar', 'jumlah jam kerjamu', 'Itu menunjukkan kamu tahu di mana ia bisa salah.', 2],
    ['Di samping nilai, laporkan juga', 'biaya dan kecepatan', 'ukuran layarmu', 'cuaca hari itu', 'Nilai yang lebih tinggi bisa lebih mahal atau lebih lambat.', 3],
    ['Sebuah nilai kurang berarti tanpa', 'daftar uji dan cara menilainya', 'grafik warna-warni', 'judul yang panjang', 'Tanpa itu tidak ada yang bisa memeriksanya.', 1],
  ],
  real: {
    s: 'Ada yang bertanya dari mana kamu tahu asisten AI-mu bekerja.',
    steps: ['Kumpulkan daftar uji, cara menilai, dan catatan perubahan.', 'Tulis satu halaman: tugas, cara menilai, sebelum dan sesudah, dua kegagalan, biaya.', 'Minta AI menyerang caramu menguji, lalu perbaiki titik terlemahnya.'],
    prompt: 'Ini laporan satu halaman tentang cara saya menguji asisten AI. Jadilah pembaca yang ramah tapi ragu. Dengan bahasa sehari-hari, sebutkan tiga titik terlemah dari cara saya menguji, bukan dari cara menulisnya, dan cara memperbaiki masing-masing.\n\n[tempel]',
    free: 'Chat AI gratis dan editor dokumen mana saja.',
  },
  hw: {
    task: 'Tulis laporan satu halamanmu sebagai studi kasus portofolio dan simpan tautannya di Proyek.',
    check: ['Ada nilai pertama dan nilai terakhir', 'Minimal dua kegagalan ditunjukkan', 'Orang lain bisa mengulangi ujianmu'],
    model: '“Asisten balasan untuk percetakan. 25 kasus, aturan sederhana plus juri AI. Awal 13 dari 20, akhir 18, tersembunyi 4 dari 5. Masih lemah: ukuran tidak lazim. Gratis dijalankan.”',
  },
},
];
