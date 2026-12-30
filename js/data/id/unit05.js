// Unit 5, sesi 17-20: Membuat sesuatu. Satu cerita: Citra, desainer, dan toko roti kecil yang dia bantu.
export default [
{
  t: 'Halaman web dan aplikasi kecil dengan Artifacts', f: 'building',
  goal: 'Membuat halaman yang berfungsi hanya dengan mendeskripsikannya.',
  cards: [
    { h: 'Mockup yang diam saja', p: [
      'Citra, desainer, membuat kalkulator pesanan yang cantik untuk toko roti temannya. Temannya mengetuk layar dan tidak terjadi apa-apa. Itu cuma gambar.',
      'Membuatnya berfungsi dulu berarti menyewa developer, dan toko itu tidak sanggup. Citra mentok di langkah terakhir, dan itu menyebalkan.',
    ], next: 'Bisakah dia membuatnya benar-benar jalan?' },
    { h: 'Deskripsikan, lalu muncul', p: [
      'Di Claude, Artifact adalah hasil kerja yang tampil di samping chat: dokumen, desain, atau alat kecil yang berfungsi.',
      'Dia menjelaskan alatnya dengan bahasa biasa dan AI yang menulis kodenya. Dia tidak perlu membacanya. Tugasnya memberi brief dan menguji, hal yang sudah dikuasai desainer.',
    ], next: 'Deskripsi yang bagus itu seperti apa?' },
    { h: 'Ceritakan cara pakainya', p: [
      '“Pembuat roti membuka ini di ponsel, mengetik jumlah kotak, lalu melihat harganya.”',
      'Siapa yang membuka, di perangkat apa, apa yang dilakukan pertama, dan apa yang dilihat sesudahnya. Minta satu layar dengan satu tugas sebelum minta lima.',
    ], next: 'Sudah muncul di layar. Selesai?' },
    { h: 'Coba rusak', p: [
      'Dia menekan semua tombol, mengetik nol lalu huruf, dan memiringkan ponsel.',
      'Lalu dia melapor dengan bahasa biasa: “Saya ketik 0, tapi harganya tetap muncul.” Ini usability test, dan AI yang memperbaiki. Temannya juga dia minta ikut mencoba.',
    ], pic: true, next: 'Satu permintaan raksasa merusak semuanya.' },
  ],
  pic: ['cycle', 'Deskripsikan', 'Coba', 'Laporkan yang rusak', 'Perbaiki'],
  slip: { p: [
    'Citra meminta platform pemesanan lengkap dengan akun dan pembayaran sekaligus.',
    'Hasilnya setengah jalan dan susah dicek. Langkah kecil yang berfungsi lebih mudah diuji.',
  ] },
  recap: [
    'Artifact mengubah deskripsi jadi barang yang jalan.',
    'Ceritakan siapa pemakainya dan alurnya.',
    'Uji sendiri dan laporkan yang rusak.',
  ],
  example: {
    q: 'Sebuah tombol tidak berfungsi. Bagaimana melaporkannya?',
    a: '“Saya ketik 3 kotak lalu tekan Total. Tidak ada yang berubah. Harusnya muncul harga.” Sebut aksinya, yang terjadi, dan yang diharapkan.',
  },
  q: [
    ['Permintaan pertama terbaik adalah', 'satu layar dengan satu tugas', 'aplikasi lengkap dengan akun, pembayaran, dan halaman admin', 'sesuatu yang modern dan keren supaya klien terkesan', 'Mulai kecil, lalu tambah.', 2],
    ['Tombol tidak berfungsi. Laporkan:', 'Saya tekan Simpan; tidak berubah', 'Semuanya rusak total, tolong perbaiki seluruhnya sekarang', 'Kode yang kamu tulis untuk ini jelas sangat jelek sekali', 'Sebut aksi dan yang kamu lihat.', 3],
    ['Siapa yang memutuskan ia berfungsi?', 'kamu, dengan memakainya', 'modelnya, dengan bilang semuanya sudah ia periksa', 'tidak ada, karena alat buatan AI tidak bisa dicek', 'Coba sendiri dulu.', 3],
  ],
  real: {
    s: 'Kamu masih membagi tagihan atau menghitung pesanan di kertas.',
    steps: ['Deskripsikan satu alat yang akan kamu pakai.', 'Uji di ponsel.', 'Minta dua perbaikan.'],
    prompt: 'Buatkan alat kecil sebagai artifact.\nPemakai: [siapa], di ponsel.\nTugas: [satu tugas].\nYang diisi: [input]. Yang dilihat: [hasil].\nSatu layar, tombol besar, kata sederhana. Tanya dulu kalau ada yang perlu kamu tahu.',
    free: 'Claude Artifacts bisa di paket gratis.',
  },
  hw: {
    task: 'Buat satu alat, uji dengan lima input termasuk yang aneh, dan catat hasilnya.',
    check: ['Menjalankan satu tugasnya', 'Lima input dicoba', 'Satu perbaikan dilakukan'],
    model: 'Pembagi tagihan. 0 orang memunculkan “Infinity”. Saya minta pesan yang ramah, lalu beres.',
  },
},
{
  t: 'Gambar: buat dan arahkan', f: 'prompting',
  goal: 'Mendapat gambar sesuai yang kamu bayangkan.',
  cards: [
    { h: '“Roti cantik” jadi mirip plastik', p: [
      'Toko roti butuh foto poster dan tidak punya fotografer. Citra mengetik “roti yang cantik” ke alat pembuat gambar.',
      'Keluarlah roti mengilap aneh yang tidak ada yang mau makan. Kata “cantik” hampir tidak memberi tahu apa-apa.',
    ], next: 'Pakai alat apa, dan bilang apa?' },
    { h: 'Pilih alat yang membuat gambar', p: [
      'Claude bisa menggambar diagram dan grafik vektor sederhana, tapi tidak menghasilkan foto.',
      'ChatGPT, Gemini, dan Canva bisa membuat gambar, dengan batas gratis. Claude tetap bisa membantu menulis deskripsinya sebelum ditempel ke sana. Jadi kerja sama dua alat.',
    ], next: 'Deskripsinya berisi apa?' },
    { h: 'Arahkan seperti sesi foto', p: [
      'Objek, latar, cahaya, sudut kamera, gaya, dan bentuk bingkai.',
      '“Roti sourdough di meja kayu, cahaya pagi lembut dari kiri, dilihat dari atas, persegi, ruang kosong di atas untuk judul.” Persis seperti memberi brief ke fotografer.',
    ], pic: true, next: 'Percobaan pertama hampir pas. Lalu?' },
    { h: 'Ubah satu hal per percobaan', p: [
      'Dia mengubah cahayanya saja, lalu sudutnya saja. Sekarang dia tahu efek masing-masing.',
      'Teks ditambahkan belakangan di Canva, karena huruf di gambar buatan AI sering salah. Dan gambarnya tidak diaku sebagai foto asli roti toko itu.',
    ], next: 'Mengubah semuanya sekaligus menyembunyikan penyebab.' },
  ],
  pic: ['flow', 'Objek', 'Cahaya dan sudut', 'Gaya dan bentuk', 'Gambar'],
  slip: { p: [
    'Citra mengubah lima hal antar percobaan, hasilnya lebih bagus, tapi dia tidak tahu kenapa.',
    'Ubah satu detail setiap kali, supaya yang berhasil bisa diulang.',
  ] },
  recap: [
    'Untuk foto, pakai alat gambar.',
    'Beri objek, cahaya, sudut, gaya, dan bentuk.',
    'Ubah satu detail per percobaan dan jujur.',
  ],
  example: {
    q: 'Rotinya terlihat datar dan kusam. Apa yang diubah?',
    a: 'Cahayanya saja: “cahaya samping hangat dari kiri dengan bayangan lembut”. Sisanya tetap, lalu bandingkan.',
  },
  q: [
    ['Yang paling langsung mengatur suasana', 'arah dan kehangatan cahaya', 'nama berkas yang kamu pakai saat menyimpan gambarnya', 'menambahkan kata “keren” berkali-kali di deskripsi', 'Cahaya mengubah suasana.', 2],
    ['Untuk tahu efek sebuah perubahan', 'ubah satu detail per percobaan', 'tulis ulang seluruh deskripsinya lagi setiap kali', 'minta saja alatnya membuat gambar yang jauh lebih bagus', 'Jadi penyebabnya ketahuan.', 3],
    ['Mana yang tidak boleh?', 'foto palsu pejabat nyata', 'maskot kartun karangan untuk warungmu sendiri', 'diagram sederhana yang menjelaskan siklus air', 'Bisa menyesatkan soal orang nyata.', 3],
  ],
  real: {
    s: 'Gambar poster atau menu tanpa dana desainer foto.',
    steps: ['Jelaskan dengan enam detail.', 'Coba tiga kali, satu perubahan tiap kali.', 'Tambahkan teks di Canva.'],
    prompt: 'Gambar bergaya foto: [objek] di [latar]. Cahaya pagi lembut dari kiri, dilihat sedikit dari atas, warna alami hangat, latar polos dengan ruang kosong di atas, persegi. Tanpa teks di gambar.',
    free: 'Paket gratis Gemini, ChatGPT, atau Canva.',
  },
  hw: {
    task: 'Buat tiga versi, satu perubahan tiap versi, dan sebut mana yang dipakai serta alasannya.',
    check: ['Satu perubahan per percobaan', 'Pilihan dijelaskan', 'Tidak ada orang nyata'],
    model: 'Ubah cahaya, sudut, latar. Tampak atas paling terbaca di ponsel.',
  },
},
{
  t: 'Slide dan dokumen', f: 'prompting',
  goal: 'Mengubah poinmu jadi deck atau dokumen yang jelas.',
  cards: [
    { h: 'Dua puluh slide cantik, kosong', p: [
      'Pemilik toko roti mau mengajukan pinjaman untuk oven kedua. Citra meminta AI membuat “pitch deck”.',
      'Keluar dua puluh slide mengilap dengan angka pasar karangan. Cantik, dan tidak berguna di depan pemberi pinjaman yang bertanya asal angkanya.',
    ], next: 'Apa yang harus ada sebelum desain?' },
    { h: 'Cerita dulu', p: [
      'Dia menyepakati kerangkanya: pemberi pinjaman harus tahu apa, merasa apa, dan memutuskan apa?',
      'Memindah satu baris di kerangka butuh hitungan detik. Menggambar ulang dua puluh slide butuh semalam. Kamu membuat wireframe sebelum memoles, kebiasaannya sama.',
    ], next: 'Tiap slide harus bekerja bagaimana?' },
    { h: 'Satu poin per slide', p: [
      'Judulnya menyatakan poin, “Kami menolak 15 pesanan per hari”, dan isinya membuktikan.',
      'Kalau butuh huruf kecil-kecil, itu dua slide. Membaca judulnya saja harus sudah menceritakan semuanya. Pemberi pinjaman bisa memahaminya dalam sekali lihat saja. Pemberi pinjaman sering hanya membaca judul.',
    ], pic: true, next: 'Berkasnya dari mana?' },
    { h: 'Berkas nyata, angka nyata', p: [
      'Dengan pembuatan berkas aktif, Claude bisa membuat slide dan dokumen yang bisa diedit. Canva atau Google Slides enak untuk finishing.',
      'Semua angka berasal dari catatan pemilik. Lalu dia latihan bicara sekali dan membuang yang dilewati. Waktunya juga dia catat.',
    ], next: 'Grafik bisa berbohong diam-diam.' },
  ],
  pic: ['flow', 'Audiens', 'Kerangka', 'Slide', 'Latihan'],
  slip: { p: [
    'Deck-nya menampilkan grafik rapi berisi angka yang tidak pernah diberikan Citra.',
    'Hapus atau cari angka aslinya. Satu angka karangan membuat pemberi pinjaman meragukan semuanya.',
  ] },
  recap: [
    'Sepakati kerangka sebelum desain.',
    'Satu poin per slide, dinyatakan di judul.',
    'Pakai hanya angka yang bersumber.',
  ],
  example: {
    q: 'Perbaiki judul slide “Penjualan”.',
    a: '“Pesanan naik dua kali lipat sejak Maret, dan oven tidak sanggup.” Judulnya sekarang membawa poin.',
  },
  q: [
    ['Judul slide yang kuat', 'menyatakan poinnya', 'hanya menyebut ini bagian mana dari presentasinya', 'dibuat sepanjang dan serinci mungkin yang bisa', 'Judul membawa pesan.', 2],
    ['Kapan mulai mendesain?', 'setelah kerangka disepakati', 'sebelum tahu apa pun soal siapa yang akan menonton', 'hanya kalau masih ada waktu untuk menambah animasi', 'Kerangka murah diubah.', 1],
    ['Grafik memuat angka yang tak kamu beri', 'hapus atau cari sumbernya', 'biarkan saja, karena kelihatannya kurang lebih pas', 'bulatkan supaya jadi sedikit lebih aman ditampilkan', 'Angka karangan merusak kepercayaan.', 3],
  ],
  real: {
    s: 'Presentasi lima menit minggu depan.',
    steps: ['Minta kerangka dan debat.', 'Minta slidenya.', 'Latihan sekali dan pangkas.'],
    prompt: 'Saya punya 5 menit untuk membuat [audiens] [keputusan]. Fakta saya:\n- [fakta dan sumber]\n- [fakta dan sumber]\nUsulkan 5 slide, tiap judul kalimat utuh. Pakai hanya fakta saya dan tandai yang kurang.',
    free: 'Claude dengan pembuatan berkas, atau Google Slides.',
  },
  hw: {
    task: 'Buat deck lima slide dan ukur waktunya.',
    check: ['Tiap judul menyatakan poin', 'Angka punya sumber', 'Di bawah lima menit'],
    model: 'Judulnya jadi cerita: pesanan ramai saat siang, pelanggan kami tolak, oven menyelesaikannya. 4 menit 20.',
  },
},
{
  t: 'Proyek: situs satu halamanmu sendiri', f: 'building',
  goal: 'Membuat halaman yang menunjukkan siapa kamu dan karyamu.',
  cards: [
    { h: '“Kirim portofoliomu, dong”', p: [
      'Calon klien meminta link ke Citra. Portofolionya sudah “hampir jadi” selama setahun, karena terus dia desain ulang.',
      'Desainer tahu rasanya: situs sendiri adalah klien paling susah. Calon kliennya sedang menunggu dan dia mulai panik.',
    ], next: 'Versi terkecil yang berguna itu apa?' },
    { h: 'Empat blok', p: [
      'Siapa kamu dalam satu baris. Dua atau tiga karya. Apa yang kamu cari berikutnya. Cara menghubungi.',
      'Itu sudah cukup untuk membuka percakapan. Link ke karya nyata mengalahkan bar kemampuan bertuliskan “Figma 90%”. Sisanya bisa ditambah nanti.',
    ], pic: true, next: 'Apa yang tidak boleh ada?' },
    { h: 'Siapa pun bisa melihat', p: [
      'Pakai email kerja atau profil yang tidak masalah dilihat orang asing.',
      'Tanpa alamat rumah, nomor identitas, atau tanggal lahir. Tinggalkan juga karya klien yang tidak boleh dipamerkan. Anggap seluruh internet bisa membacanya. Sekali tayang, halaman itu bisa disalin.',
    ], next: 'Rasanya belum sempurna. Tetap terbit?' },
    { h: 'Polos tapi tayang menang', p: [
      'Dia meminta Claude membangunnya sebagai Artifact dari empat blok tadi, lalu membacanya di ponsel dan memperbaiki yang susah dibaca.',
      'Halaman polos yang ada mengalahkan halaman sempurna di laptop. Nanti diperbaiki lagi di unit Karier. Lalu linknya langsung dia kirim.',
    ], next: 'Hiasan bisa menggantikan isi.' },
  ],
  pic: ['stack', 'Kontak', 'Karyamu', 'Siapa kamu'],
  slip: { p: [
    'Halamannya penuh istilah keren, rating, dan animasi, tanpa karya.',
    'Pengunjung mau melihat yang kamu kerjakan. Tunjukkan barangnya, lalu jelaskan satu baris.',
  ] },
  recap: [
    'Empat blok sudah cukup.',
    'Jangan terbitkan yang ingin kamu rahasiakan.',
    'Halaman polos yang tayang lebih baik.',
  ],
  example: {
    q: 'Tulis satu baris untuk desainer yang juga mengotomatisasi tugas.',
    a: '“Desainer yang membuat alat kecil untuk menghapus kerjaan membosankan.” Jelas tanpa deretan istilah.',
  },
  q: [
    ['Bagian paling meyakinkan adalah', 'link ke karya buatanmu', 'rating yang menyatakan kamu 90 persen mahir soal AI', 'daftar panjang istilah yang sedang populer saat ini', 'Orang bisa menilai sendiri.', 1],
    ['Mana yang tidak dipasang di halaman publik?', 'alamat rumahmu', 'kota tempat kamu sekarang tinggal dan bekerja', 'screenshot proyek yang kamu buat sendiri', 'Orang asing tidak perlu tahu.', 2],
    ['Tayang walau polos itu', 'lebih baik daripada sempurna tapi tak terbit', 'belum layak dibagikan ke siapa pun sampai nanti', 'tanda jelas bagi klien bahwa kemampuanmu lemah', 'Halaman tayang bisa diperbaiki.', 3],
  ],
  real: {
    s: 'Ada yang bertanya kamu bisa apa, dan kamu kirim satu link.',
    steps: ['Tulis empat blok itu sendiri.', 'Minta Claude membangunnya.', 'Baca di ponsel dan perbaiki.'],
    prompt: 'Buatkan situs pribadi satu halaman sebagai artifact, utamakan ponsel.\nNama dan satu baris: [..]\nKarya saya beserta link: [..]\nYang saya cari: [..]\nKontak: [..]\nPolos, mudah dibaca, tanpa bar kemampuan, tanpa teks karangan.',
    free: 'Claude Artifacts.',
  },
  hw: {
    task: 'Selesaikan halamannya dan tambahkan link atau screenshot di Proyek.',
    check: ['Empat blok', 'Tanpa data pribadi', 'Terbaca di ponsel'],
    model: 'Baris: desainer yang mengotomatisasi admin. Karya: kit prompt, cek fakta, pembagi tagihan. Dicari: magang. Kontak: email kerja.',
  },
},
];
