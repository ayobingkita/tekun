// Unit 9, sesi 33-36: Kenalan dengan kode. Satu cerita: Lila, desainer, mengganti nama foto dengan program kecil.
export default [
{
  t: 'Terminal, berkas, dan program Python pertamamu', f: 'building',
  goal: 'Menjalankan program kecil dan tahu apa yang dilakukannya.',
  cards: [
    { h: 'Jendela hitam itu', p: [
      'Lila, desainer, punya 200 foto bernama IMG_1234. Katanya program kecil bisa mengganti namanya. Lalu dibukalah jendela hitam penuh teks, dan dia ingin menutup laptop.',
      'Perasaan itu sangat umum. Kamu tidak harus menyukainya. Cukup bisa melakukan beberapa hal di situ.',
    ], next: 'Jendela apa sebenarnya itu?' },
    { h: 'Cara meminta lewat ketikan', p: [
      'Namanya terminal: tempat menyuruh komputer melakukan sesuatu dengan mengetik, bukan mengklik.',
      'Yang biasanya kamu butuhkan cuma tiga: lihat sedang di folder mana, pindah folder, dan jalankan program. AI bisa memberi tiap baris beserta artinya. Sisanya bisa menyusul.',
    ], next: 'Lalu program itu apa?' },
    { h: 'Instruksi di dalam berkas', p: [
      'Program adalah daftar instruksi yang disimpan di berkas. Python bahasa yang populer untuk menulisnya, mirip bahasa Inggris sederhana.',
      'Simpan berkas, jalankan, baca hasilnya, ubah sesuatu, jalankan lagi. Mirip mengatur layer sambil melihat preview. Itu saja siklusnya.',
    ], pic: true, next: 'Dia tulis sendiri, atau biar AI?' },
    { h: 'AI yang menulis, kamu yang paham', p: [
      'AI bisa menulis kodenya. Bagianmu adalah menyebut yang kamu mau, menjalankannya dengan aman, dan mengecek hasilnya.',
      'Minta ia menjelaskan tiap baris dengan bahasa sehari-hari. Kalau kamu belum bisa menyebut fungsi satu baris, tanya lagi sebelum menjalankan.',
    ], next: 'Satu kebiasaan bisa sangat merugikan.' },
  ],
  pic: ['flow', 'Tulis berkas', 'Jalankan', 'Baca hasil', 'Ubah'],
  slip: { p: [
    'Lila menyalin satu baris dari website ke terminal untuk “memperbaiki” sesuatu.',
    'Sebagian perintah menghapus berkas tanpa bertanya. Tanyakan dulu fungsi tiap bagiannya.',
  ] },
  recap: [
    'Terminal tempat mengetik permintaan.',
    'Program adalah instruksi di dalam berkas.',
    'Biar AI menulis, tapi pahami sebelum menjalankan.',
  ],
  example: {
    q: 'AI bilang: jalankan python hello.py. Dua bagiannya apa?',
    a: 'python adalah program yang membaca kodemu. hello.py berkasmu. Artinya: “Python, jalankan berkas saya.” Di Windows kata pertama bisa jadi py.',
  },
  q: [
    ['Untuk menjalankan hello.py kamu ketik', 'python hello.py', 'open hello', 'hello.py install', 'Sebut pembacanya dulu, lalu berkasnya.', 2],
    ['Sebelum menjalankan perintah asing', 'tanya fungsi tiap bagiannya', 'jalankan dua kali', 'jalankan sebagai administrator', 'Perintah bisa menghapus.', 3],
    ['Terminal adalah', 'tempat mengetik permintaan', 'aplikasi desain', 'jenis berkas foto', 'Mengetik, bukan mengklik.', 1],
  ],
  real: {
    s: 'Kamu mau program pertamamu: menanyakan nama dan hari belajar, lalu mencetak satu kalimat.',
    steps: ['Buka Google Colab di browser, jadi tidak perlu memasang apa pun.', 'Tempel prompt-nya.', 'Jalankan tiap langkah dan tanyakan yang belum jelas.'],
    prompt: 'Saya desainer dan belum pernah ngoding. Bantu saya membuat program kecil di Google Colab yang menanyakan nama dan jumlah hari belajar per minggu, lalu mencetak kalimat ramah. Beri satu langkah setiap kali, jelaskan tiap baris dengan bahasa sehari-hari, dan tunggu saya.',
    free: 'Google Colab tidak perlu instalasi.',
  },
  hw: {
    task: 'Jalankan programnya, lalu minta AI mengubah satu hal dan menjelaskan apa yang berubah.',
    check: ['Programnya jalan', 'Satu hal sudah diubah', 'Kamu bisa menyebut fungsi tiap baris'],
    model: 'Ditambah jam per bulan: hari × 30 menit × 4 minggu. Sekarang tertulis “Sekitar 6 jam sebulan.”',
  },
},
{
  t: 'Variabel, list, loop, dan fungsi', f: 'building',
  goal: 'Mengenali empat bahan dasar di kode buatan AI.',
  cards: [
    { h: 'Kode yang mirip derau', p: [
      'AI memberi Lila dua puluh baris untuk menjumlah pesanan tokonya. Jalan, tapi dia tidak bisa membacanya. Kalau totalnya salah, dia tidak akan tahu kenapa.',
      'Kamu tidak perlu menghafal kode. Cukup mengenali empat bentuk. Begitu kenal, sisanya lebih mudah.',
    ], next: 'Dua yang pertama apa?' },
    { h: 'Nama dan daftar', p: [
      'Variabel adalah nama untuk sebuah nilai, seperti label: total = 0.',
      'List menyimpan beberapa nilai berurutan, seperti deretan artboard: [15000, 20000, 5000]. Kebanyakan program dimulai dengan memberi nama seperti ini. Keduanya cuma cara memberi label pada sesuatu.',
    ], next: 'Bagaimana ia menelusuri daftarnya?' },
    { h: 'Loop dan if', p: [
      'Loop mengulang satu langkah untuk tiap item: untuk tiap harga, tambahkan ke total.',
      'If membuat pilihan: kalau harga di atas 18000, tandai. Berdua mereka mengerjakan yang membosankan.',
      'Kamu pernah melakukannya sendiri, mengecek layer satu per satu lalu menyembunyikan yang bertanda lama.',
    ], pic: true, next: 'Kalau langkah yang sama dibutuhkan lagi?' },
    { h: 'Fungsi', p: [
      'Fungsi adalah sekumpulan langkah bernama yang bisa dipakai ulang. Beri daftarnya, terima totalnya.',
      'Mirip action tersimpan atau component: dibuat sekali, dipakai berkali-kali. Sekarang minta AI menunjukkan keempat bentuk itu di kodemu. Empat bentuk itu akan sering kamu temui.',
    ], next: 'Satu jalan pintas membuatmu macet belakangan.' },
  ],
  pic: ['flow', 'Daftar item', 'Loop', 'If', 'Hasil'],
  slip: { p: [
    'Kodenya jalan sekali, lalu Lila pindah ke hal lain.',
    'Jalan belum tentu benar. Jumlahkan tiga item dengan tangan, lalu bandingkan.',
  ] },
  recap: [
    'Variabel memberi nama, list menyimpan banyak.',
    'Loop mengulang, if memilih.',
    'Fungsi adalah langkah yang bisa dipakai ulang.',
  ],
  example: {
    q: 'Harganya [2000, 3000, 5000]. Programnya mencetak 235. Apa yang salah?',
    a: 'Totalnya harus 10000. Angkanya disambung sebagai teks atau dijumlah keliru. Beri tahu AI apa yang kamu harapkan dan apa yang muncul.',
  },
  q: [
    ['Berapa total [2, 3, 5]?', '10', '235', '3', 'Dijumlahkan jadi 10.', 1],
    ['Fungsi berguna saat', 'langkah yang sama dibutuhkan lagi', 'ingin kode lebih panjang', 'tidak ada yang diulang', 'Tulis sekali, pakai lewat namanya.', 3],
    ['“Untuk tiap harga” menggambarkan', 'loop', 'variabel', 'berkas', 'Diulang untuk tiap item.', 2],
  ],
  real: {
    s: 'Kamu ingin pengeluaran mingguan dijumlah dan yang besar ditandai.',
    steps: ['Tulis lima item beserta harganya.', 'Minta kode dengan keempat bentuk ditunjukkan.', 'Cek totalnya dengan tangan.'],
    prompt: 'Saya tidak ngoding. Buat program kecil yang menerima daftar pengeluaran saya, lalu mencetak total dan tiap item di atas batas. Kemudian tunjukkan dengan bahasa sederhana mana variabel, list, loop, if, dan fungsinya.\n\n[item]',
    free: 'Google Colab plus chat AI gratis mana saja.',
    code: 'def report(items, limit):\n    total = sum(a for _, a in items)\n    big = [n for n, a in items if a > limit]\n    return total, big\n\nprint(report([("rice", 70000)], 50000))\nprint(report([], 50000))',
    codeNote: 'def memulai fungsi. Baris kedua menjumlah nominalnya, baris ketiga menyimpan nama item di atas batas. Baris terakhir menguji daftar kosong.',
  },
  hw: {
    task: 'Uji programnya dengan daftar kosong dan cek satu total dengan tangan.',
    check: ['Total cocok dengan hitunganmu', 'Daftar kosong tidak membuatnya error', 'Keempat bentuk ditemukan'],
    model: 'Hitungan tangan 95000, program 95000. Daftar kosong mencetak 0 dan tidak ada yang ditandai.',
  },
},
{
  t: 'Error, traceback, dan Git', f: 'building',
  goal: 'Lepas dari error dan tidak pernah kehilangan pekerjaan.',
  cards: [
    { h: 'Tembok merah', p: [
      'Lila menjalankan programnya dan teks merah membanjiri layar. Perutnya melorot. “Aku merusaknya.”',
      'Tidak. Error adalah komputer yang memberi tahu di mana ia bingung. Semua programmer mengalaminya, seharian. Anggap saja pesan yang belum diterjemahkan, bukan nilai rapormu.',
    ], next: 'Bagaimana membaca tembok itu?' },
    { h: 'Mulai dari bawah', p: [
      'Laporan ini disebut traceback. Baris terakhir menyebut masalahnya, misalnya “file not found”. Baris di atasnya menunjukkan lokasinya.',
      'Baca baris terakhir dulu, seperti membaca kesimpulan sebelum rinciannya. Sisanya sering bisa dilewati dulu, dan itu tidak apa-apa.',
    ], next: 'Apa yang dikirim ke AI?' },
    { h: 'Kirim ceritanya lengkap', p: [
      'Tempel kodenya, error utuhnya, apa yang kamu harapkan, dan apa yang sudah dicoba. Jangan cuma “nggak jalan”.',
      'Minta penyebabnya dulu dengan bahasa sederhana, baru perbaikannya. Lain kali kamu akan mengenali error yang sama. Makin jelas, makin cepat beres.',
    ], next: 'Kalau “perbaikan” malah memperparah?' },
    { h: 'Titik simpan bernama commit', p: [
      'Git menyimpan potret pekerjaanmu, disebut commit, masing-masing dengan catatan pendek. GitHub menyimpannya online.',
      'Itu riwayat versi, seperti di aplikasi desainmu. Ada yang rusak, tinggal kembali. Simpan setiap kali satu hal kecil sudah jalan.',
    ], pic: true, next: 'Satu hal tidak boleh masuk ke Git.' },
  ],
  pic: ['flow', 'Ubah', 'Simpan potret', 'Catat perubahan', 'Unggah'],
  slip: { p: [
    'Lila mengunggah proyeknya dengan API key rahasia di dalamnya.',
    'Di halaman publik, anggap sudah dicuri. Batalkan kuncinya dan buat baru; menghapus berkas tidak cukup, karena riwayat menyimpannya.',
  ] },
  recap: [
    'Baca baris terakhir error lebih dulu.',
    'Kirim kode, error, harapan, dan yang sudah dicoba.',
    'Commit sedikit-sedikit; jangan commit rahasia.',
  ],
  example: {
    q: 'Baris terakhirnya FileNotFoundError: photos. Artinya apa?',
    a: 'Program mencari sesuatu bernama photos dan tidak menemukannya. Cek nama folder dan dari mana programnya dijalankan.',
  },
  q: [
    ['Membaca laporan error Python dimulai dari', 'baris terakhir', 'baris pertama', 'nama berkas saja', 'Di situ nama masalahnya.', 1],
    ['Commit adalah', 'potret tersimpan dengan catatan', 'cara menghapus riwayat', 'chat online', 'Kamu bisa kembali ke sana.', 3],
    ['API key tak sengaja terunggah. Pertama', 'batalkan dan buat baru', 'hapus berkas lalu santai', 'ganti nama proyek', 'Riwayat dan salinan masih menyimpannya.', 3],
  ],
  real: {
    s: 'Programmu berhenti jalan setelah diubah.',
    steps: ['Rusak dengan sengaja: ganti nama berkas yang dibacanya.', 'Kirim cerita lengkap ke AI.', 'Simpan versi yang sudah benar.'],
    prompt: 'Saya bukan programmer. Kode: [kode]\nError: [teks merah utuh]\nYang saya harapkan: [..]. Sudah saya coba: [..].\nJelaskan penyebabnya dulu dengan bahasa sederhana, lalu beri perbaikan terkecil.',
    free: 'Git dan akun GitHub gratis.',
  },
  hw: {
    task: 'Rusak sesuatu dengan sengaja, perbaiki bersama AI, lalu tulis arti error-nya.',
    check: ['Baris terakhir dibaca', 'Penyebabnya bisa dijelaskan', 'Tidak ada rahasia tersimpan'],
    model: 'Nama folder diganti. Error: berkas tidak ditemukan. Penyebab: program mencari nama lama. Diperbaiki dengan mengubah satu baris.',
  },
},
{
  t: 'Proyek: program yang menghemat waktumu', f: 'building',
  goal: 'Membuat alat kecil untuk tugas membosankan, dengan aman.',
  cards: [
    { h: 'Pilih tugas paling membosankan', p: [
      'Lila capek mengganti nama foto satu per satu. Pas: tugas yang membosankan dan berulang itu mudah dijelaskan, jadi cocok untuk alat pertama.',
      'Pilih punyamu: ganti nama berkas, gabung daftar, hitung jam kerja. Makin bosan, makin senang hasilnya.',
    ], next: 'Apa yang dia sampaikan ke AI?' },
    { h: 'Tunjukkan tiga contoh', p: [
      'Apa yang masuk, apa yang keluar, dengan tiga kasus nyata: IMG_001 yang difoto 3 Mei menjadi 2027-05-03_001.',
      'Dia tambah yang bandel: foto tanpa tanggal. Contoh adalah brief yang lebih baik daripada kata sifat. Tiga baris contoh sudah cukup.',
    ], next: 'Aman dijalankan di foto asli?' },
    { h: 'Dry run dulu', p: [
      'Dia minta dry run: program menampilkan apa yang akan diganti, tidak mengubah apa pun, lalu bertanya ya atau tidak.',
      'Baru dijalankan di salinan. Seperti proof cetak sebelum pesanan penuh. Cuma butuh semenit, dan bisa menyelamatkan kerja seharian.',
    ], pic: true, next: 'Sudah jalan. Lalu?' },
    { h: 'Tulis cara pakainya', p: [
      'Catatan pendek: fungsinya, cara menjalankan, satu contoh, dan apa yang tidak bisa.',
      'Minta AI membuat drafnya, lalu baca sebagai teman yang belum pernah melihat alatnya. Catatan itu mengubah skrip jadi bahan portofolio. Tulis dengan bahasamu sendiri.',
    ], next: 'Satu kali ceroboh bisa merusak semuanya.' },
  ],
  pic: ['flow', 'Contoh', 'Kode', 'Dry run', 'Jalankan'],
  slip: { p: [
    'Lila menjalankan program baru di satu-satunya folder foto pernikahan.',
    'Kalau salah ganti nama, tidak ada undo. Selalu salin dulu.',
  ] },
  recap: [
    'Pilih tugas membosankan yang berulang.',
    'Beri contoh, termasuk yang bandel.',
    'Dry run, lalu jalankan di salinan.',
  ],
  example: {
    q: 'Dry run menunjukkan dua foto akan mendapat nama yang sama. Kamu bilang apa ke AI?',
    a: '“Dua berkas akan jadi 2027-05-03_001. Tambahkan nomor urut supaya nama tidak kembar, dan peringatkan sebelum menimpa.” Lalu dry run lagi.',
  },
  q: [
    ['Dry run itu', 'menunjukkan perubahan tanpa melakukannya', 'menjalankan program dua kali', 'menghapus berkas uji', 'Dicek sebelum tindakan nyata.', 2],
    ['Contoh membantu karena', 'menunjukkan bentuk yang benar', 'menggantikan pengujian', 'memendekkan kode', 'Contoh jadi alat ceknya.', 1],
    ['Jalankan pertama kali di', 'salinan', 'satu-satunya berkas asli', 'folder bersama tim', 'Yang asli tetap aman.', 2],
  ],
  real: {
    s: 'Dua ratus foto bernama IMG_1234 harus diberi tanggal.',
    steps: ['Tulis tiga contoh.', 'Minta program dengan dry run.', 'Jalankan di salinan.'],
    prompt: 'Saya desainer, bukan programmer. Buat program kecil. Masukan: [..]. Keluaran: [..]. Contoh: [3]. Harus menampilkan rencana perubahan dan bertanya y/n sebelum mengubah apa pun. Jelaskan persis cara menjalankannya.',
    free: 'Chat AI gratis mana saja, dengan Google Colab atau Python.',
  },
  hw: {
    task: 'Selesaikan alatnya, atau tulis brief lengkapnya kalau tidak ingin memasang apa pun. Tambahkan di Proyek.',
    check: ['Tiga contoh tertulis', 'Ada dry run atau preview', 'Satu kasus bandel ditangani'],
    model: 'rename_photos: menampilkan nama baru, bertanya y/n, melewati foto tanpa tanggal dan mendaftarnya.',
  },
},
];
