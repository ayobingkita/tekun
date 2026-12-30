// Unit 4, sesi 13-16: Kerja sehari-hari. Satu cerita: Bima, desainer, dengan urusan tulisan dan angka di sekitar desain.
export default [
{
  t: 'Menulis dengan AI tanpa terdengar seperti AI', f: 'prompting',
  goal: 'Dibantu menulis tanpa kehilangan suaramu sendiri.',
  cards: [
    { h: '“Ini bukan gayaku”', p: [
      'Bima, desainer, meminta AI menulis ke klien yang belum membayar. Hasilnya: “Semoga Bapak/Ibu senantiasa dalam keadaan sehat. Dengan ini kami bermaksud menyampaikan…”',
      'Dia meringis. Cara bicaranya sama sekali bukan begitu, dan kliennya pasti tahu. Tapi menulis dari nol juga terasa berat.',
    ], next: 'Kenapa terdengar seperti orang lain?' },
    { h: 'Bawa poinmu dulu', p: [
      'Dia hanya memberi topik, jadi sisanya diisi kalimat rata-rata.',
      'Sekarang dia mencatat poin kasar dulu: nomor invoice, telat dua minggu, jaga hubungan, minta dibayar sebelum Jumat. Poinnya boleh berantakan, asal isinya dari dia dan urutannya bisa dibereskan belakangan oleh AI.',
    ], next: 'Bagaimana menjaga nadanya?' },
    { h: 'Tunjukkan cara bicaramu', p: [
      'Dia menempel pesan yang pernah dia tulis dan bilang: kata sederhana, kalimat pendek, sebut sekali saja.',
      'Sampel lebih ampuh daripada daftar kata terlarang, seperti gambar referensi lebih jelas daripada “jangan terlalu korporat”. Satu pesan lama sudah cukup.',
    ], pic: true, next: 'Drafnya langsung bisa dikirim?' },
    { h: 'Kamu editornya', p: [
      'Dia membuang pujian, basa-basi, dan penutup yang mengulang. Setiap nama, angka, dan janji dicek.',
      'Drafnya menulis “kami akan kirim hari Jumat”. Dia tidak pernah menyepakati itu. Apa pun yang tidak akan dia ucapkan, dibuang.',
    ], next: 'Bagian berbahayanya adalah terlalu cepat menekan kirim.' },
  ],
  pic: ['flow', 'Poin kasarmu', 'Draf AI', 'Kamu edit', 'Kirim'],
  slip: { p: [
    'Bima mengirim pesan yang rapi, isinya melebihi yang dia tahu atau maksud.',
    'Namanya tercantum di situ. Baca tiap baris seolah kamu yang menulis, karena orang akan mengira begitu.',
  ] },
  recap: [
    'Tulis poinmu dulu.',
    'Beri sampel suaramu.',
    'Edit dan cek sebelum mengirim.',
  ],
  example: {
    q: 'Catatanmu: “file logo telat, maaf, kirim Senin.” Apa yang kamu minta?',
    a: '“Jadikan permintaan maaf singkat dengan gaya saya. Jangan tambah apa pun yang tidak saya sebut.” Lalu cek janjinya hanya soal Senin.',
  },
  q: [
    ['Agar suaramu terjaga, beri model', 'poinmu dan sampel tulisan', 'hanya topiknya, tenggatnya, dan jumlah kata yang kamu mau', 'permintaan tegas supaya terdengar sehebat mungkin', 'Ia butuh isi dan gayamu.', 2],
    ['Sebelum mengirim, selalu cek', 'nama, angka, dan janji', 'apakah ia berhasil memakai kata-kata panjang yang keren', 'apakah hasilnya lebih panjang daripada catatan awalmu', 'Kalau salah, ini yang bikin masalah.', 3],
    ['Balasannya terbaca seperti iklan. Bilang:', 'Sebut fakta, buang kata jualan', 'Buat lebih heboh lagi dan jauh lebih bersemangat', 'Tambahkan lebih banyak kata sifat di sepanjang pesan', 'Sebut yang kamu mau.', 2],
  ],
  real: {
    s: 'Pesan yang rumit: keluhan, permintaan maaf, atau tagihan telat.',
    steps: ['Daftar poinmu.', 'Minta draf dengan gayamu.', 'Edit sampai nyaman kamu ucapkan.'],
    prompt: 'Ubah catatan saya jadi pesan untuk [siapa]. Pertahankan maksud saya, jangan tambah yang tidak saya sebut, ikuti nada sampel ini:\n\nSampel: [tempel]\n\nCatatan:\n- [poin]\n- [yang saya ingin mereka lakukan]\n\nDi bawah 100 kata.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Buat satu pesan nyata dengan cara ini. Tempel catatan dan hasil editmu, lalu daftar yang dibuang.',
    check: ['Catatan ditulis dulu', 'Tidak ada karangan tersisa', 'Minimal dua hal dibuang'],
    model: 'Dibuang: “Semoga sehat selalu”, janji Jumat yang tidak pernah saya buat, dan penutup yang mengulang. Hasil akhir 62 kata.',
  },
},
{
  t: 'Riset dengan sumber', f: 'judgement',
  goal: 'Mendapat jawaban yang bisa dilacak ke halaman nyata.',
  cards: [
    { h: '“Tablet mana yang harus kubeli?”', p: [
      'Bima butuh tablet gambar. AI memberi daftar penuh percaya diri lengkap dengan harga. Dua modelnya sudah tidak dijual dan satu harganya harga bertahun lalu.',
      'Ini soal uang, dan dia hampir memesan. AI itu belum melihat toko mana pun hari ini.',
    ], next: 'Bagaimana supaya ia melihat halaman terkini?' },
    { h: 'Tiga cara memberi pijakan', p: [
      'Pencarian web menambahkan halaman terkini ke chat. Mode riset, di paket berbayar, mencari berkali-kali dan menulis laporan bersumber.',
      'NotebookLM menjawab hanya dari sumber yang kamu masukkan. Pilih sesuai kebutuhan: seluruh web atau tumpukanmu sendiri.',
    ], next: 'Kalau ada sumbernya, sudah pasti benar?' },
    { h: 'Buka setiap link', p: [
      'Kutipan sumber hanyalah klaim bahwa sebuah halaman menyebut sesuatu. Kadang tidak, kadang sudah lama, kadang ada syarat yang hilang.',
      'Dia membuka halamannya dan mencari kalimatnya, seperti mencocokkan proof cetak dengan file. Lima menit ini bisa menyelamatkan uangnya.',
    ], pic: true, next: 'Kenapa hasil pertamanya kabur sekali?' },
    { h: 'Ajukan pertanyaan sempit', p: [
      '“Tablet terbaik” itu obrolan belanja. “Tablet gambar di bawah Rp 5 juta yang dijual di Indonesia, untuk desain logo, dicek hari ini” itu riset.',
      'Sebut tempatnya, batasnya, dan keputusan yang akan kamu ambil. Pertanyaan sempit bisa dicek.',
    ], next: 'Menghitung jumlah sumber bisa menipu.' },
  ],
  pic: ['flow', 'Pertanyaan sempit', 'Cari', 'Buka sumber', 'Kesimpulanmu'],
  slip: { p: [
    'Bima melihat lima halaman sepakat lalu menganggap beres.',
    'Kelimanya menyalin satu siaran pers. Lima salinan tetap satu sumber.',
  ] },
  recap: [
    'Pakai pencarian atau sumbermu sendiri.',
    'Buka dan baca tiap sumber yang kamu andalkan.',
    'Ajukan pertanyaan sempit yang bisa diputuskan.',
  ],
  example: {
    q: 'Halaman sumber ternyata tidak menyebut harga. Apa yang kamu lakukan?',
    a: 'Anggap harganya belum terkonfirmasi. Cari halaman toko resmi. Klaimnya bisa saja benar, tapi link itu tidak membuktikannya.',
  },
  q: [
    ['Mana yang menjawab hanya dari dokumenmu?', 'NotebookLM', 'pencarian biasa di seluruh web untuk halaman terbaru', 'chat yang sama sekali tidak kamu lampiri berkas apa pun', 'Ia hanya memakai yang kamu masukkan.', 1],
    ['Halaman sumber tak memuat klaimnya. Klaim itu', 'belum didukung sampai ada sumber lain', 'terbukti benar, karena toh datang dengan kutipan sumber', 'pasti salah, dalam kondisi apa pun tanpa keraguan', 'Link itu tidak mendukungnya.', 2],
    ['Pertanyaan riset paling kuat memuat', 'tempat, waktu, dan tujuan', 'cakupan selebar mungkin yang bisa kamu berikan padanya', 'bentuk yang hanya bisa dijawab dengan ya atau tidak', 'Pertanyaan sempit bisa dicek.', 3],
  ],
  real: {
    s: 'Kamu membandingkan dua pilihan sebelum keluar uang atau waktu.',
    steps: ['Tulis pertanyaan sempitnya.', 'Cari dan buka tiap sumber yang diandalkan.', 'Tulis lima baris beserta link.'],
    prompt: 'Saya harus memilih antara [A] dan [B]. Saya di [tempat] dan paling peduli [dua hal]. Cari di web. Tabel kecil, sumber untuk tiap angka, utamakan halaman resmi, daftar yang tidak bisa dipastikan.',
    free: 'Pencarian web Claude atau NotebookLM.',
    paid: 'Mode Research di Claude.',
  },
  hw: {
    task: 'Riset satu pilihan nyata. Cek tiga sumber dan catat yang tidak cocok.',
    check: ['Tiga link dibuka', 'Angka dilacak atau ditandai belum pasti', 'Kesimpulan jelas'],
    model: 'Dua kursus online. Satu harganya sudah setahun lalu; masa refund 14 hari, bukan 30. Saya pilih yang pertama.',
  },
},
{
  t: 'Data dan spreadsheet', f: 'judgement',
  goal: 'Bertanya pada sebuah tabel dan mengecek jawabannya.',
  cards: [
    { h: 'Tembok angka', p: [
      'Klien mengirim Bima lembar penjualan dan bertanya produk mana yang dipajang di poster. Baris demi baris. Matanya kabur.',
      'Bisa saja diunggah lalu ditanya. Tapi bisakah jawabannya dipercaya? Dia butuh bantuan untuk membacanya. Kliennya minta jawaban sore ini.',
    ], next: 'Apa yang perlu diketahui AI lebih dulu?' },
    { h: 'Jelaskan artinya', p: [
      'Dia menjelaskan: satu baris satu penjualan, “amount” dalam rupiah, “qty” jumlah barang.',
      'Tanpa ini ia menebak, dan tebakan salah terlihat meyakinkan. Seperti memberi nama layer sebelum menyerahkan file. Cukup dua atau tiga kalimat di awal.',
    ], next: 'Haruskah ia menjumlah di kepalanya?' },
    { h: 'Biarkan ia menghitung pakai kode', p: [
      'Kalau aplikasinya bisa menjalankan kode, jumlahnya dihitung, bukan ditebak. Nyalakan analisis berkas kalau perlu.',
      'Dia tetap mengecek satu total sendiri dengan rumus spreadsheet, dan menanyakan baris mana yang dilewati atau kosong. Kalau angkanya beda, dia cari sebabnya dulu.',
    ], pic: true, next: 'Apakah seluruh lembar harus diunggah?' },
    { h: 'Unggah yang dibutuhkan saja', p: [
      'Lembarnya memuat nama dan nomor telepon pelanggan. Pertanyaannya soal produk.',
      'Dia menghapus kolom itu dulu. Data lebih sedikit berarti risiko lebih kecil, dan jawabannya persis sama. Pelanggan di daftar itu tidak pernah setuju datanya dipakai di sini.',
    ], next: 'Kebiasaan yang menggoda ini membuka data orang.' },
  ],
  pic: ['flow', 'Tabel', 'Arti kolom', 'Hitungan', 'Cek sampel'],
  slip: { p: [
    'Bima mengunggah seluruh daftar pelanggan karena lebih cepat.',
    'Orang-orang itu tidak pernah menyetujuinya. Buang yang tidak dibutuhkan tugas.',
  ] },
  recap: [
    'Jelaskan baris, kolom, dan satuannya.',
    'Minta dihitung pakai kode dan cek satu total.',
    'Hapus data pribadi dulu.',
  ],
  example: {
    q: 'Ia bilang penjualan Jumat paling tinggi. Bagaimana mengeceknya?',
    a: 'Jumlahkan sendiri hari Jumat dan satu hari lain di spreadsheet, atau minta rumusnya. Tanyakan juga apakah ada baris yang dilewati.',
  },
  q: [
    ['Yang pertama diberitahukan ke model', 'arti baris dan kolom', 'warna yang kamu suka dipakai di grafik akhirnya', 'bahwa sejak kecil kamu tidak pernah suka matematika', 'Kalau tidak, ia menebak.', 1],
    ['Kenapa minta total dihitung pakai kode?', 'jumlahnya dihitung, bukan ditebak', 'menjalankan kode membuat jawabannya terdengar lebih bagus', 'jadi sama sekali tidak perlu lagi kamu cek totalnya', 'Logikanya tetap dicek.', 2],
    ['Sebelum mengunggah lembar pelanggan', 'hapus kolom yang tidak perlu', 'tambah detail pribadi supaya konteksnya lebih lengkap', 'ganti nama berkasnya supaya mengandung kata rahasia', 'Unggah seperlunya.', 3],
  ],
  real: {
    s: 'Sebulan penjualan, pengeluaran, atau jam kerja, dan kamu ingin tahu yang berubah.',
    steps: ['Ekspor CSV kecil dan hapus kolom pribadi.', 'Jalankan prompt.', 'Verifikasi satu angka sendiri.'],
    prompt: 'Satu baris per [apa]. Kolom: [nama = arti, satuan].\nPertama sebutkan jumlah baris dan nilai aneh atau kosong. Lalu, pakai kode, jawab: [pertanyaan]. Tampilkan angkanya dan satu rumus untuk saya cek.',
    free: 'Google Sheets plus chat gratis yang bisa membaca berkas.',
  },
  hw: {
    task: 'Analisis tabel nyata atau karangan minimal 20 baris. Satu temuan dan cara ceknya.',
    check: ['Kolom dijelaskan', 'Satu temuan dengan angka', 'Cek manual cocok'],
    model: '30 hari penjualan lapak: Jumat 40% lebih tinggi. AVERAGEIF sama. Satu baris kelebihan satu nol.',
  },
},
{
  t: 'Proyek: ringkasan satu halaman dari sumber nyata', f: 'judgement',
  goal: 'Mengubah riset jadi halaman yang bisa ditindaklanjuti.',
  cards: [
    { h: 'Sebelas tab terbuka', p: [
      'Bima harus memberi saran ke klien: cetak brosur atau promosikan unggahan media sosial? Catatannya berserakan dan kepalanya pening.',
      'Menumpahkan semuanya ke klien tidak akan membantunya memutuskan. Kliennya sedang menunggu jawaban yang jelas darinya. Yang klien butuhkan adalah satu saran.',
    ], next: 'Halamannya dimulai dari mana?' },
    { h: 'Jawaban dulu', p: [
      'Satu ringkasan menjawab satu pertanyaan untuk satu pembaca. Rekomendasinya ditaruh paling atas.',
      '“Sebagian besar dana ke unggahan, brosur sedikit saja untuk pameran.” Pembaca sibuk bisa berhenti di situ, dan itu tidak apa-apa. Alasannya menyusul di bawah.',
    ], next: 'Apa yang menopang jawaban itu?' },
    { h: 'Bukti, lalu keraguan', p: [
      'Tiga temuan dengan link atau angka. Lalu hal yang belum dia yakini: “Datanya baru satu bulan.”',
      'Mengakui batas membuat pembaca lebih percaya pada sisanya. Jujur lebih dipercaya daripada halaman yang terlihat sempurna. Itu tanda dia teliti.',
    ], pic: true, next: 'Sekarang jadi tiga halaman. Apa yang dibuang?' },
    { h: 'Pangkas jadi satu halaman', p: [
      'Dia menyimpan hanya temuan yang bisa mengubah keputusan. Sisanya ditaruh di link.',
      'Dia minta AI menyerang klaim terlemah, seperti review desain yang galak, lalu memperbaikinya sebelum dikirim. Satu halaman yang tajam lebih berguna. Barulah dikirim.',
    ], next: 'Menampilkan semuanya terasa aman, padahal tidak.' },
  ],
  pic: ['stack', 'Pertanyaan terbuka', 'Bukti', 'Rekomendasi'],
  slip: { p: [
    'Bima mencantumkan semua temuannya supaya klien melihat usahanya.',
    'Klien mau keputusan. Memilih apa yang dimasukkan itulah kerjanya.',
  ] },
  recap: [
    'Rekomendasi di paling atas.',
    'Tiga bukti dan keraguannya.',
    'Pangkas jadi satu halaman.',
  ],
  example: {
    q: 'Ada temuan menarik tapi tidak akan mengubah keputusan. Ditaruh di mana?',
    a: 'Di luar halaman, mungkin di catatan yang ditautkan. Tanyakan: “Apakah pembaca akan memutuskan lain tanpa ini?”',
  },
  q: [
    ['Bagian atas ringkasan berisi', 'rekomendasimu', 'riwayat lengkap semua yang pernah kamu cari', 'definisi panjang dan teliti soal arti riset', 'Pembaca sibuk bisa berhenti di situ.', 1],
    ['Menyebut hal yang belum pasti', 'membantu pembaca menilai risiko', 'hanya membuat seluruh karyamu terlihat belum selesai', 'sebaiknya disembunyikan di catatan kaki yang kecil', 'Mereka tahu seberapa bisa diandalkan.', 2],
    ['Jadi tiga halaman. Pertama', 'simpan yang mengubah keputusan', 'kecilkan huruf sampai semuanya muat dalam satu halaman', 'buang semua link ke sumber aslimu satu per satu', 'Simpan yang penting untuk keputusan.', 3],
  ],
  real: {
    s: 'Ada yang bertanya sebaiknya bagaimana dan kenapa.',
    steps: ['Pilih keputusan nyata bulan ini.', 'Kumpulkan tiga temuan.', 'Buat draf, lalu minta diserang.'],
    prompt: 'Ini ringkasan saya:\n\n[tempel]\n\nBerperanlah sebagai pembaca yang harus menyetujuinya. Apa klaim terlemahnya, apa yang akan kamu tanyakan, dan apa yang bisa dipotong? Jangan tulis ulang.',
    free: 'Chat gratis dan Google Docs.',
  },
  hw: {
    task: 'Terbitkan ringkasan satu halamanmu dan tambahkan di Proyek.',
    check: ['Rekomendasi di awal', 'Tiga temuan bersumber', 'Ada pertanyaan terbuka'],
    model: 'Rekomendasi: rapat klub pindah ke Sabtu. Bukti: polling 24 orang, halaman ruangan, daftar hadir. Belum pasti soal minggu ujian.',
  },
},
];
