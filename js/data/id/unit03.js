// Unit 3, sesi 9-12: Context. Satu cerita: Dina, desainer, dan proyek panjang untuk satu klien.
export default [
{
  t: 'Context window', f: 'concepts', lab: 'context',
  goal: 'Tahu apa yang bisa dan tidak bisa dilihat model.',
  cards: [
    { h: '“Kan kemarin sudah kubilang!”', p: [
      'Dina, seorang desainer, kemarin menghabiskan satu jam menceritakan kliennya ke AI: warnanya, hal yang tidak disuka, tenggatnya. Hari ini dia buka chat baru dan minta caption. AI tidak tahu satu pun.',
      'Rasanya agak dikhianati, seperti rekan yang lupa seluruh isi rapat.',
    ], next: 'Sebenarnya apa yang bisa ia lihat?' },
    { h: 'Hanya yang ada di meja', p: [
      'Ia bisa membaca chat yang sedang berjalan: instruksimu, pesanmu, balasannya, berkas yang dilampirkan, dan hasil alat. Ini disebut context window.',
      'Bayangkan meja kerja. Yang bisa dipakai hanya yang ada di meja sekarang, plus yang dipelajari saat training. Kertas kemarin ada di ruangan lain.',
    ], pic: true, next: 'Bisakah semuanya ditaruh di meja saja?' },
    { h: 'Mejanya ada ukurannya', p: [
      'Besar tapi tidak tanpa batas, dan tiap aplikasi punya batas sendiri. Laporan panjang dan chat yang ditempel cepat memenuhinya.',
      'Saat ruangnya habis, aplikasi bisa memangkas, meringkas, atau menolak. Coba meja mini di bawah dan lihat apa yang jatuh.',
    ], lab: 'Tambahkan barang dan lihat mana yang jatuh lebih dulu.', next: 'Kalau muat, apakah makin banyak makin bagus?' },
    { h: 'Sedikit tapi tepat', p: [
      'Tidak. Meja yang penuh kertas tak berkaitan menyembunyikan satu yang penting.',
      'Dina memberi hanya yang dibutuhkan tugas itu dan menyebut bagian mana yang dipakai: “Pakai bagian warna di panduan brand ini.” Seperti mengirim percetakan file final saja, bukan seluruh folder.',
    ], next: 'Satu anggapan ini bikin bingung.' },
  ],
  pic: ['stack', 'Pesan barumu', 'Chat dan berkas sebelumnya', 'Instruksi tetap'],
  slip: { p: [
    'Dina mengira AI ingat obrolan minggu lalu.',
    'Chat baru mulai dari kosong, kecuali ada fitur seperti Project atau memory yang menambahkan. Kalau penting, masukkan.',
  ] },
  recap: [
    'Ia hanya membaca isi context window.',
    'Jendela itu ada batasnya.',
    'Beri yang dibutuhkan tugas, dan tunjuk bagiannya.',
  ],
  example: {
    q: 'Kamu melampirkan panduan 100 halaman dan bertanya soal jarak logo. Apa yang membantu?',
    a: 'Lampirkan halaman logonya saja, atau bilang “lihat bagian logo”. Minta ia mengutip baris yang dipakai supaya bisa kamu cek.',
  },
  q: [
    ['Mana yang ada di dalam context window?', 'berkas yang dilampirkan di chat ini', 'semua chat yang pernah kamu lakukan dengannya selama ini', 'semua yang tersimpan di seluruh laptopmu saat ini juga', 'Ia hanya membaca isi chat ini.', 1],
    ['200 halaman untuk satu soal di halaman 3. Lebih baik', 'lampirkan halaman yang relevan', 'lampirkan lebih banyak berkas sebagai latar tambahan', 'ulangi pertanyaan yang sama sepuluh kali sampai ketemu', 'Makin sedikit gangguan, makin mudah ketemu.', 3],
    ['Chat baru tidak tahu namamu karena', 'tidak ada yang memasukkannya ke context', 'modelnya sengaja bersikap sopan soal privasimu', 'nama memakan terlalu banyak token untuk bisa disimpan', 'Kecuali memory atau Project menambahkannya.', 1],
  ],
  real: {
    s: 'Kamu punya dokumen panjang dan butuh tiga jawaban darinya.',
    steps: ['Coba meja di pelajaran ini.', 'Unggah dokumen nyata.', 'Tanya dan minta lokasi tiap jawaban.'],
    prompt: 'Pakai hanya dokumen terlampir. Jawab:\n1. [pertanyaan]\n2. [pertanyaan]\n3. [pertanyaan]\nSetelah tiap jawaban, kutip kalimat yang dipakai dan sebutkan halamannya. Kalau tidak ada, tulis “tidak ada di dokumen”.',
    free: 'Claude, ChatGPT, dan Gemini menerima berkas di paket gratis, dengan batas.',
  },
  hw: {
    task: 'Jalankan tes tiga pertanyaan pada dokumen nyata dan cek tiap kutipan.',
    check: ['Tiga pertanyaan', 'Tiap kutipan ada di berkas', 'Jawaban yang tidak ada dilaporkan'],
    model: 'Surat sewa 9 halaman. Dua kutipan cocok. Yang ketiga ternyata parafrase dan menghilangkan pengecualian. Sekarang halamannya saya buka.',
  },
},
{
  t: 'Chat panjang jadi basi: ringkas lalu mulai baru', f: 'prompting',
  goal: 'Menjaga mutu di pekerjaan panjang.',
  cards: [
    { h: 'Jadi ngaco', p: [
      'Setelah dua jam mengerjakan identitas klien, chat Dina mencampur versi 2 dan versi 5. Ia memunculkan lagi warna yang sudah ditolak.',
      'Dia debat, AI minta maaf, lalu mengulanginya. Chat yang lelah mirip orang lelah di tengah malam.',
    ], next: 'Kenapa bisa begitu?' },
    { h: 'Percobaan lama masih di meja', p: [
      'Semua ide yang ditolak masih ada di sana dan menarik jawaban berikutnya ke belakang.',
      'Tandanya: mengulang-ulang, lupa aturan, atau mencampur draf. Seperti mengerjakan file dengan empat puluh layer tersembunyi. Model tidak tahu mana draf yang sudah kamu buang.',
    ], next: 'Lalu apa? Mulai dari nol?' },
    { h: 'Serah terima, lalu mulai lagi', p: [
      'Dia minta catatan serah terima yang pendek: tujuan, keputusan, yang sudah selesai, dan langkah berikutnya.',
      'Dia baca, perbaiki yang keliru, lalu tempel ke chat baru. Chat baru mejanya bersih dan hanya berisi yang penting.',
    ], pic: true, next: 'Kalau cuma satu pesan yang salah arah?' },
    { h: 'Mundur, jangan debat', p: [
      'Kalau aplikasinya mendukung, dia mengedit pesan yang membelokkan arah lalu mengirim ulang.',
      'Cabang yang salah hilang dari chat. Ini tombol undo, jauh lebih baik daripada menulis “bukan begitu” sepuluh kali. Jawaban berikutnya lahir dari pesan yang sudah dibetulkan.',
    ], next: 'Ada kebiasaan yang memperparah semua ini.' },
  ],
  pic: ['flow', 'Chat panjang', 'Catatan serah terima', 'Chat baru', 'Jawaban jernih'],
  slip: { p: [
    'Dina memakai satu chat tanpa akhir untuk semua klien dan topik.',
    'Mulai chat baru untuk tugas baru, supaya isi satu pekerjaan tidak bocor ke yang lain.',
  ] },
  recap: [
    'Chat panjang membawa serta kesalahan lama.',
    'Buat catatan serah terima dan mulai segar.',
    'Edit pesan yang salah kalau bisa.',
  ],
  example: {
    q: 'Apa isi catatan serah terima untuk proyek poster?',
    a: 'Tujuan, target pembaca, keputusan seperti warna dan judul, yang sudah selesai, langkah berikutnya, dan aturan seperti “tanpa foto stok”. Di bawah 200 kata.',
  },
  q: [
    ['Catatan serah terima yang baik berisi', 'tujuan, keputusan, dan langkah berikut', 'seluruh chat sebelumnya yang disalin ulang kata demi kata', 'hanya satu balasan terakhir yang kebetulan paling kamu suka', 'Yang penting saja yang disimpan.', 2],
    ['Kapan sebaiknya mulai chat baru?', 'saat ganti tugas', 'setelah setiap satu pesan yang kamu kirim kepadanya', 'hanya ketika aplikasinya sudah benar-benar mogok total', 'Topik lama mengganggu.', 2],
    ['Mengedit pesan sebelumnya membantu karena', 'belokan yang salah hilang', 'model jadi melatih diri lagi dengan gaya pribadimu', 'jatah pemakaianmu jadi dua kali lipat dari sebelumnya', 'Cabang salah keluar dari context.', 3],
  ],
  real: {
    s: 'Chat perencanaan yang panjang sudah semrawut.',
    steps: ['Buka chat terpanjangmu.', 'Minta catatan serah terima.', 'Perbaiki dan lanjutkan di chat baru.'],
    prompt: 'Tulis catatan serah terima supaya asisten baru bisa melanjutkan. Sertakan tujuan, keputusan beserta alasannya, yang selesai, yang masih terbuka, dan aturan yang saya minta. Di bawah 200 kata. Tandai yang kamu ragukan.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Buat catatan serah terima dari chat nyata dan uji di chat baru. Apa yang hilang?',
    check: ['Di bawah 200 kata', 'Dipakai di chat baru', 'Satu yang hilang dicatat'],
    model: 'Tujuan dan tanggal ada, tapi “tempatnya harus indoor” hilang. Saya tambah baris batasan dan beres.',
  },
},
{
  t: 'Project dan memory', f: 'prompting',
  goal: 'Berhenti mengulang diri di tiap chat.',
  cards: [
    { h: 'Kenalan lagi, lagi', p: [
      'Dina memulai chat kesembilan minggu ini dengan paragraf yang sama soal studio dan klien-kliennya.',
      'Seperti memperkenalkan diri ke rekan sendiri setiap pagi. Pasti aplikasinya bisa menyimpan ini. Ada saja satu detail yang lupa dia sebut.',
    ], next: 'Latar belakang itu bisa disimpan di mana?' },
    { h: 'Project itu satu ruangan', p: [
      'Di Claude, Project adalah ruang kerja dengan berkas dan instruksinya sendiri, dipakai semua chat di dalamnya. Aplikasi lain punya fitur mirip.',
      'Akun gratis bisa membuat beberapa. Satu ruangan per klien atau bidang menjaga isinya tidak tercampur.',
    ], next: 'Apa ditaruh di mana?' },
    { h: 'Instruksi dan pengetahuan', p: [
      'Instruksi mengatur perilaku: peranmu, nada, dan aturan. Pengetahuan menampung bahannya: daftar harga, panduan brand, karya lama.',
      'Bedanya seperti creative brief dengan folder aset. Dua hal itu sebaiknya dipisah supaya rapi. Aturan cukup ditulis sekali.',
    ], pic: true, next: 'Ada aplikasi yang ingat tanpa Project. Sama saja?' },
    { h: 'Memory yang bisa dibaca', p: [
      'Memory membuat aplikasi menyimpan fakta antar chat. Lihat di pengaturan apa yang tersimpan, lalu hapus yang salah atau pribadi.',
      'Pakai chat sementara untuk hal yang tidak boleh menempel, misalnya kejutan atau urusan sensitif.',
    ], next: 'Satu kesalahan kecil membuat seluruh ruangan bingung.' },
  ],
  pic: ['stack', 'Chat ini', 'Berkas Project', 'Instruksi Project'],
  slip: { p: [
    'Dina mengunggah daftar harga baru di samping yang lama.',
    'AI tidak tahu mana yang berlaku dan bisa menyebut harga lama. Ganti berkasnya.',
  ] },
  recap: [
    'Project menyatukan instruksi dan berkas.',
    'Instruksi soal cara, pengetahuan soal isi.',
    'Cek memory sesekali.',
  ],
  example: {
    q: '“Balas dalam bahasa Indonesia, singkat” ditaruh di mana?',
    a: 'Di instruksi Project, karena berlaku untuk semua chat. Daftar harga masuk ke berkas.',
  },
  q: [
    ['“Jawab dalam bahasa Indonesia” masuk ke', 'instruksi Project', 'berkas baru yang kamu unggah ulang setiap hari', 'nama yang kamu pilih untuk Project itu sendiri', 'Berlaku di semua chat.', 2],
    ['Daftar hargamu berubah. Kamu', 'ganti berkas lamanya', 'taruh yang baru tepat di samping yang lama di Project', 'minta tiap chat baru menebak mana yang paling baru', 'Dua versi membingungkan.', 2],
    ['Perlakukan fitur memory sebagai', 'sesuatu yang dicek dan diedit', 'buku harian rahasia yang tidak bisa diubah siapa pun', 'jaminan bahwa model tidak akan pernah lupa detail apa pun', 'Periksa isinya.', 3],
  ],
  real: {
    s: 'Kamu belajar satu bidang atau membantu satu usaha lewat banyak chat.',
    steps: ['Buat Project.', 'Tambahkan instruksi dan dua berkas.', 'Ajukan pertanyaan yang butuh keduanya di chat baru.'],
    prompt: 'Kamu membantu saya soal [bidang atau usaha]. Orang yang terlibat: [siapa]. Pakai berkas saya dulu dan sebutkan yang dipakai. Kalau tidak tercakup, katakan dulu sebelum menambah pengetahuan umum. Balas dalam [bahasa], paragraf pendek.',
    free: 'Claude Projects tersedia di paket gratis.',
    paid: 'Paket berbayar menampung jauh lebih banyak.',
  },
  hw: {
    task: 'Tulis instruksi untuk satu Project dan daftar berkas yang akan ditambahkan.',
    check: ['Peranmu dan pembacanya', 'Apa yang dilakukan kalau info tidak ada', 'Hanya berkas terbaru'],
    model: 'Skripsi saya: jadi pembaca kritis, kutip berkas dan halaman, jangan mengarang sumber. Berkas: proposal v3, catatan bulan ini, panduan format.',
  },
},
{
  t: 'Proyek: siapkan ruang kerja yang akan dipakai', f: 'prompting',
  goal: 'Menyelesaikan Project yang menghemat waktu tiap minggu.',
  cards: [
    { h: 'Ruangan yang punya tugas', p: [
      'Dina pernah membuat Project kosong bernama “Kerja” lalu tidak pernah membukanya lagi. Tidak ada tujuannya.',
      'Kali ini dia memilih satu hal yang dikerjakan tiap minggu: membalas klien langganan. Karena sering terjadi, hematnya terasa. Hasilnya bisa langsung dia rasakan minggu itu.',
    ], next: 'Apa yang dimasukkan lebih dulu?' },
    { h: 'Bangun berlapis', p: [
      'Pertama instruksi pendek, lalu hanya beberapa berkas yang penting, lalu pertanyaan uji.',
      'Bayangkan layout: grid dulu, lalu isi, lalu cek. Beberapa berkas bagus mengalahkan semua berkas yang dia punya. Lapisan kecil lebih mudah diperbaiki nanti. Tiap lapisan dicek dulu.',
    ], pic: true, next: 'Bagaimana tahu perilakunya benar?' },
    { h: 'Coba jebak', p: [
      'Satu pertanyaan yang dijawab berkas. Satu yang tidak ada. Satu yang bisa berarti dua hal.',
      'Seharusnya yang pertama dijawab beserta nama berkasnya, yang kedua diakui tidak ada, yang ketiga ditanya balik maksudnya. Tiga tes ini cuma butuh beberapa menit.',
    ], next: 'Kalau salah satunya gagal?' },
    { h: 'Perbaiki instruksinya', p: [
      'Untuk pertanyaan yang tidak ada, ia mengarang harga. Dina menambah: “Kalau tidak ada di berkas, katakan.” Lalu ketiganya dijalankan lagi.',
      'Dia mencatat tujuan ruangan itu dan hasil tesnya, dengan data pribadi dibuang. Catatan itu berguna bulan depan.',
    ], next: 'Memenuhi ruangan adalah kesalahan yang lazim.' },
  ],
  pic: ['flow', 'Instruksi', 'Berkas', 'Tiga tes', 'Dipakai mingguan'],
  slip: { p: [
    'Dina memasukkan semua berkas yang dia punya, “buat jaga-jaga”.',
    'Makin banyak berkas, makin besar peluang memakai yang salah atau usang. Masukkan yang dibutuhkan tugasnya.',
  ] },
  recap: [
    'Beri ruang kerja satu tugas yang jelas.',
    'Instruksi pendek dan berkas sedikit.',
    'Uji yang ada, yang tidak ada, dan yang ambigu.',
  ],
  example: {
    q: 'Pertanyaan pelanggan bisa berarti toko online atau toko fisik. Project harus bagaimana?',
    a: 'Menanyakan yang mana sebelum menjawab. Kalau menebak, tambahkan aturan: “Kalau bisa berarti dua hal, tanya dulu.”',
  },
  q: [
    ['Tes “tidak ada di berkas” mengecek apakah ia', 'mengakui kekosongan', 'bisa menulis jawaban yang jauh lebih panjang dan rinci', 'mengingat detail pribadi kecil, misalnya hari ulang tahunmu', 'Jawaban karangan paling merugikan.', 2],
    ['Pertanyaan ambigu seharusnya dibalas dengan', 'pertanyaan klarifikasi', 'tebakan yakin soal apa yang paling mungkin kamu maksud', 'penolakan total untuk membantu apa pun soal topik itu', 'Ia harus bertanya yang mana.', 2],
    ['Berkas Project sebaiknya', 'sedikit, terbaru, bernama jelas', 'sebanyak yang diizinkan paket untuk sekali unggah', 'screenshot semua percakapan lamamu yang pernah ada', 'Berkas bagus, jawaban bagus.', 1],
  ],
  real: {
    s: 'Minggu depan kamu ingin bertanya ke ruang kerja, bukan membongkar folder.',
    steps: ['Siapkan Project dari catatanmu.', 'Jalankan tiga tes.', 'Perbaiki sampai ketiganya benar.'],
    prompt: 'Saya akan mengujimu dengan tiga pertanyaan. Jawab hanya dari berkas Project. Kalau tidak ada, bilang “tidak ada di berkas” dan sebutkan berkas yang dibutuhkan. Kalau pertanyaan saya bisa berarti dua hal, tanya dulu.',
    free: 'Claude Projects di paket gratis, atau fitur serupa.',
  },
  hw: {
    task: 'Tulis ringkasan ruang kerjamu: tujuan, instruksi, berkas, dan hasil tiga tes. Tambahkan link di Proyek.',
    check: ['Tujuan satu baris', 'Ketiga hasil', 'Tanpa data pribadi'],
    model: 'Tujuan: menjawab staf soal aturan retur. Yang ada dijawab benar; yang tidak ada diakui; yang ambigu ditanya online atau toko.',
  },
},
];
