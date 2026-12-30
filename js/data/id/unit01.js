// Unit 1, sesi 1-4: Apa itu AI. Satu cerita: Nadia, desainer, dan tantenya yang penasaran.
export default [
{
  t: 'Apa itu AI, machine learning, dan LLM', f: 'concepts',
  goal: 'Bisa menjelaskan dengan kata sendiri apa itu Claude dan apa yang bukan.',
  cards: [
    { h: '“AI itu apa, sih?”', p: [
      'Nadia, seorang desainer, sedang makan siang keluarga. Tantenya bertanya, “Kamu kan pakai AI itu. Sebenarnya itu apa?” Nadia membuka mulut, tapi tidak ada kalimat jelas yang keluar.',
      'Dia memakainya tiap minggu untuk memoles caption. Memakai dan menjelaskan itu dua keterampilan berbeda, apalagi istilahnya bikin pusing.',
    ], next: 'Tiga kata besar itu posisinya bagaimana?' },
    { h: 'Tiga kotak bersarang', p: [
      'AI itu kotak besar: software apa pun yang melakukan hal yang biasanya kita kaitkan dengan berpikir. Di dalamnya ada machine learning: software yang belajar pola dari contoh, bukan mengikuti aturan yang diketik orang.',
      'Di dalamnya lagi ada large language model (LLM), yang belajar dari teks dalam jumlah raksasa. Claude salah satunya.',
      'Seperti desain, lalu tipografi, lalu satu jenis huruf.',
    ], pic: true, next: 'Kalau aplikasi di ponselnya itu apa?' },
    { h: 'Model dan aplikasinya', p: [
      'Model itu mesinnya. Aplikasi di sekelilingnya itu mobilnya: kotak chat, unggah berkas, pencarian, dan tombol-tombol.',
      'Claude adalah satu keluarga model, dan aplikasi Claude adalah produk di sekelilingnya. ChatGPT dan Gemini juga begitu, dengan model dari perusahaan lain.',
    ], next: 'Saat tantenya mengetik sesuatu, apa yang terjadi di dalam?' },
    { h: 'Belajarnya dulu, menulisnya sekarang', p: [
      'Proses belajarnya sudah terjadi sebelum Nadia membuka aplikasi. Itu disebut training.',
      'Saat dia mengobrol, model memakai hasil belajar itu untuk menulis balasan baru. Ia tidak mengambil jawaban tersimpan, dan tidak belajar dari kalimatnya saat itu.',
      'Seperti desainer yang menggambar dari latihan bertahun-tahun, bukan menyalin dari laci.',
    ], next: 'Banyak orang membayangkannya lain.' },
  ],
  pic: ['stack', 'Large language model', 'Machine learning', 'Kecerdasan buatan'],
  slip: { p: [
    'Tantenya membayangkan database raksasa tempat AI menemukan jawaban yang benar.',
    'Ia menulis jawaban baru setiap kali berdasarkan pola. Makanya bisa terdengar yakin tapi salah.',
  ] },
  recap: [
    'AI berisi machine learning, yang berisi LLM.',
    'Model itu mesin; aplikasi ada di sekelilingnya.',
    'Belajarnya dulu, balasannya ditulis baru sekarang.',
  ],
  example: {
    q: 'Aplikasi foto mengelompokkan wajah yang sama. Masuk kotak mana?',
    a: 'Machine learning, di dalam AI. Ia belajar dari contoh. Bukan LLM, karena tidak bekerja dengan bahasa.',
  },
  q: [
    ['Filter spam yang belajar dari email bertanda adalah', 'machine learning', 'program yang mengikuti aturan ketikan orang', 'large language model yang menulis balasan', 'Ia belajar pola dari contoh.', 1],
    ['Saat kamu kirim pesan, Claude terutama', 'menulis balasan baru dari pola', 'mencari di daftar balasan tersimpan lalu memilih yang paling mirip', 'menjalani training ulang memakai pesanmu sebelum menjawabnya', 'Balasan ditulis saat itu juga.', 3],
    ['Mana yang produk, bukan model?', 'aplikasi Claude', 'Claude Opus', 'Claude Haiku', 'Aplikasi itu yang kamu buka.', 2],
  ],
  real: {
    s: 'Teman bertanya apa itu AI, dan kamu ingin jawaban singkat dan benar.',
    steps: ['Buka chat AI gratis.', 'Tulis dulu penjelasanmu sendiri.', 'Tanya apa yang salah, perbaiki, lalu ucapkan.'],
    prompt: 'Saya desainer yang sedang belajar cara kerja AI. Ini penjelasan saya tentang large language model: [2 atau 3 kalimat]. Sebutkan yang salah atau kurang dengan bahasa sehari-hari. Jangan tulis ulang. Lalu ajukan satu pertanyaan untuk mengecek pemahaman saya.',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Jelaskan AI, machine learning, dan LLM ke anggota keluarga dalam 3 sampai 5 kalimat, lalu sebut dua fitur AI yang kamu pakai minggu ini.',
    check: ['Ketiga istilah dijelaskan', 'Tidak ada kata yang asing bagi mereka', 'Dua fitur nyata disebut'],
    model: 'AI itu software yang mengerjakan hal yang biasanya butuh mikir. Machine learning belajar dari contoh. LLM belajar dari banyak teks. Saya pakai saran keyboard dan rekomendasi video.',
  },
},
{
  t: 'Token dan menebak kata berikutnya', f: 'concepts', lab: 'predict',
  goal: 'Memahami bagaimana balasan disusun sepotong demi sepotong.',
  cards: [
    { h: 'Salah menghitung huruf', p: [
      'Nadia bertanya ada berapa huruf di sebuah nama brand yang panjang. Chat menjawab dengan yakin, dan salah. Anak kecil pun bisa menghitungnya. Apa yang terjadi?',
      'Ternyata ia tidak membaca huruf seperti kamu. Jawabannya ada di caranya membaca.',
    ], next: 'Lalu apa yang dibacanya?' },
    { h: 'Teks datang dalam potongan', p: [
      'Model membaca dan menulis token: potongan kecil, sering berupa satu kata atau sebagian kata.',
      'Bayangkan menyusun poster dari guntingan suku kata, bukan huruf satu-satu. Kamu tidak akan langsung tahu tiap potongan berisi berapa huruf.',
      'Bahasa Indonesia sering butuh lebih banyak token daripada Inggris untuk arti yang sama.',
    ], next: 'Bagaimana potongan itu jadi balasan?' },
    { h: 'Satu potong setiap kali', p: [
      'Ia melihat semua yang ada sejauh ini, memberi nilai pada kemungkinan lanjutannya, memilih satu token, menambahkannya, lalu mengulang.',
      'Jawaban panjang adalah ribuan pilihan kecil, seperti membuat garis titik demi titik. Coba versi mininya di bawah.',
    ], pic: true, lab: 'Pilih kata dan lihat peluangnya berubah setelah tiap pilihan.', next: 'Kenapa pertanyaan sama bisa dijawab beda?' },
    { h: 'Ada sedikit unsur acak', p: [
      'Pilihannya mengandung sedikit keacakan, jadi kalimatnya berubah dari satu percobaan ke percobaan lain.',
      'Kalau butuh bentuk yang selalu sama, sebutkan bentuknya dengan jelas. Token juga dihitung untuk batas dan harga, jadi dokumen panjang memakan lebih banyak.',
    ], next: 'Jadi hal apa yang jangan dipercayakan padanya?' },
  ],
  pic: ['flow', 'Teksmu', 'Token', 'Nilai pilihan', 'Token berikutnya'],
  slip: { p: [
    'Nadia minta AI menghitung karakter untuk batas iklan dan percaya angkanya.',
    'Hitung pakai aplikasi desainmu, atau minta AI memakai kode. Ia melihat potongan, bukan huruf.',
  ] },
  recap: [
    'Model membaca dan menulis token.',
    'Balasan ditambah satu token setiap kali.',
    'Ada unsur acak, jadi jawaban bisa beda.',
  ],
  example: {
    q: 'Kamu minta tagline dua kali dan hasilnya beda. Ada yang rusak?',
    a: 'Tidak. Tiap pilihan token mengandung peluang. Simpan yang kamu suka, atau beri aturan lebih ketat seperti “di bawah 6 kata, memuat nama produk”.',
  },
  q: [
    ['Token adalah', 'potongan, sering sebagian kata', 'selalu tepat satu kata utuh, sepanjang apa pun katanya', 'satu pertanyaan lengkap yang kamu kirim ke model', 'Kata sering terpotong.', 1],
    ['Jawaban panjang ditulis dengan', 'satu token demi satu token', 'sekaligus, sebagai satu blok teks yang sudah jadi', 'menyalin halaman yang sebelumnya sudah disimpan', 'Tiap token mengikuti yang sebelumnya.', 2],
    ['Pertanyaan sama, kalimat beda. Kenapa?', 'ada peluang di tiap pilihan', 'modelnya melatih diri lagi di antara dua pertanyaanmu', 'salah satu balasan pasti muncul karena bug software', 'Variasi itu wajar.', 3],
  ],
  real: {
    s: 'Kamu ingin melihat cara ia menebak sebelum memutuskan seberapa percaya.',
    steps: ['Mainkan penebak kata di pelajaran ini.', 'Tempel prompt ke chat.', 'Catat akhiran mana yang mengejutkan.'],
    prompt: 'Lanjutkan kalimat ini dengan tiga cara, dari yang paling mungkin sampai paling mengejutkan, dan jelaskan singkat alasannya.\n\n"Setiap pagi sebelum kerja, tetangga saya"',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Minta deskripsi dua baris tentang kotamu di tiga chat baru. Catat yang tetap dan yang berubah.',
    check: ['Tiga chat terpisah', 'Satu hal yang tetap', 'Satu hal yang berubah'],
    model: 'Ketiganya menyebut sungai. Kalimat pembukanya selalu beda, dan satu menambah nama makanan. Klaim itu perlu saya cek.',
  },
},
{
  t: 'Kenapa terdengar yakin tapi kadang salah', f: 'judgement',
  goal: 'Tahu kapan harus mengecek jawaban, dan caranya.',
  cards: [
    { h: 'Kutipan indah, palsu', p: [
      'Nadia mencari kutipan untuk poster. AI memberi kalimat cantik dari desainer terkenal, lengkap dengan tahunnya. Terlihat sempurna.',
      'Hampir saja dicetak. Ternyata orang itu tidak pernah mengatakannya. Tidak ada tanda peringatan apa pun sebelumnya, semuanya terlihat wajar.',
    ], next: 'Kenapa ia bisa mengarang?' },
    { h: 'Masuk akal belum tentu benar', p: [
      'Model dibuat untuk menulis teks yang terdengar pas. Biasanya juga benar.',
      'Saat tidak benar, bunyinya sama mulusnya. Ini disebut halusinasi. Mockup yang rapi bukan produk yang jalan, dan teks yang rapi bukan fakta yang sudah dicek.',
    ], next: 'Paling sering terjadi di mana?' },
    { h: 'Kenali titik rawannya', p: [
      'Angka persis, kutipan, rujukan, link, orang atau tempat yang jarang dibahas, dan hal yang baru terjadi. Anggap semua itu klaim yang perlu dicek.',
      'Menjelaskan konsep umum atau menyusun ulang teksmu sendiri jauh lebih aman. Makin spesifik, makin perlu dicek.',
    ], pic: true, next: 'Bagaimana menurunkan risikonya?' },
    { h: 'Beri pegangan', p: [
      'Tempel sumbernya dan minta ia hanya memakai itu. Nyalakan pencarian web dan buka link-nya.',
      'Katakan bahwa “saya tidak tahu” itu boleh. Minta ia memisahkan isi sumber dari tebakannya. Langkah kecil ini sangat membantu.',
    ], next: 'Ada satu cara cek yang terasa pintar tapi percuma.' },
  ],
  pic: ['vs', 'Lebih aman', 'Menjelaskan konsep umum|Menyusun ulang teksmu|Cari ide', 'Cek dulu', 'Angka persis|Kutipan dan sumber|Kejadian baru'],
  slip: { p: [
    'Nadia bertanya, “Kamu yakin?” lalu menganggap jawaban kedua sebagai bukti.',
    'Bisa saja ia berubah demi menyenangkanmu. Cek sumber di luar chat.',
  ] },
  recap: [
    'Teks yang mulus bisa tetap salah.',
    'Cek angka, kutipan, link, dan hal baru.',
    'Verifikasi di luar chat.',
  ],
  example: {
    q: 'Ia bilang standar ukuran kertas ditetapkan tahun 1922. Bagaimana mengeceknya?',
    a: 'Buka sumber tepercaya seperti lembaga standar atau ensiklopedia dan cari tahunnya sendiri. Jangan minta chat yang sama mengonfirmasi.',
  },
  q: [
    ['Mana yang paling perlu dicek?', 'nomor halaman sebuah kutipan', 'penyusunan ulang paragrafmu sendiri supaya sederhana', 'lima ide nama untuk warung kopi baru milik temanmu', 'Rujukan persis sering dikarang.', 2],
    ['Cara terbaik memastikan klaim', 'buka sumber tepercaya', 'tanya model apakah ia benar-benar yakin soal itu', 'minta model yang sama mengulang klaimnya sekali lagi', 'Model tidak bisa menjamin dirinya.', 3],
    ['Instruksi mana mengurangi karangan?', 'Kalau ragu, bilang saja', 'Selalu beri satu jawaban yang yakin dan lengkap', 'Jangan sebut keraguan apa pun, langsung jawab', 'Izin untuk tidak tahu mengurangi tekanan.', 3],
  ],
  real: {
    s: 'Kamu akan mengulang sebuah fakta di rapat atau unggahan.',
    steps: ['Tanya soal hal lokal yang kamu kuasai.', 'Minta daftar semua klaimnya.', 'Tandai benar, salah, atau ragu.'],
    prompt: 'Ceritakan [tempat atau tradisi yang kamu kenal baik] dalam satu paragraf pendek. Lalu tulis tiap klaim faktual di baris sendiri dan tandai yang paling kamu ragukan.',
    free: 'Chat AI gratis plus mesin pencari.',
  },
  hw: {
    task: 'Temukan satu klaim AI yang salah atau tak berdasar. Tulis klaimnya, cara cek, dan yang benar atau belum diketahui.',
    check: ['Klaim persisnya ditulis', 'Dicek di luar AI', 'Benar, salah, atau belum diketahui'],
    model: 'Klaim: museum dibuka 1975. Situs resminya menulis 1987. Salah. Karena spesifik, terasa bisa dipercaya.',
  },
},
{
  t: 'Proyek: cek fakta AI pertamamu', f: 'judgement',
  goal: 'Membuat cek fakta singkat yang bisa ditunjukkan ke orang.',
  cards: [
    { h: 'Tips di grup keluarga', p: [
      'Om Nadia membagikan tips kesehatan dari AI: “Kopi membuat tubuh kehilangan cairan 40 persen.” Semua manggut-manggut.',
      'Nadia merasa ada yang janggal, tapi tidak mau debat pakai perasaan. Dia mau bukti. Jadi dia memutuskan untuk mengeceknya sendiri. Caranya: cek klaim itu satu per satu.',
    ], next: 'Mulai dari mana?' },
    { h: 'Pecah jadi klaim', p: [
      'Satu paragraf bisa memuat lima klaim. Dia menulis masing-masing di baris sendiri.',
      '“Kopi mengandung kafein.” “Kafein membuat cairan keluar.” “Sebanyak 40 persen.” Sekarang bisa dicek satu-satu, seperti mereview layout elemen demi elemen. Mulai dari yang paling berani.',
    ], next: 'Sumber yang layak itu seperti apa?' },
    { h: 'Satu sumber bagus per klaim', p: [
      'Situs kesehatan resmi, penelitian asli, dan media tepercaya lebih baik daripada unggahan ulang atau forum.',
      'Chatbot kedua bukan sumber. Dia membuka halamannya dan mencari kalimatnya sendiri. Satu halaman yang bagus sudah cukup untuk satu klaim. Alamat halamannya dia simpan di samping klaim.',
    ], pic: true, next: 'Kalau tidak ketemu apa-apa?' },
    { h: 'Tiga putusan yang jujur', p: [
      'Didukung, salah, atau belum terkonfirmasi. Tidak ada yang lain.',
      '“Belum terkonfirmasi” itu hasil yang sah. Lalu dia mengirim catatan pendek dan ramah beserta link, jauh lebih diterima daripada “Om salah”. Sikap ramah membuat orang mau mendengar.',
    ], next: 'Satu jalan pintas merusak seluruh pengecekan.' },
  ],
  pic: ['flow', 'Jawaban AI', 'Klaim satu-satu', 'Sumber tiap klaim', 'Putusan'],
  slip: { p: [
    'Nadia bertanya ke AI kedua, AI itu setuju, lalu klaimnya ditandai benar.',
    'Dua AI bisa punya kesalahan yang sama. Yang dihitung hanya sumber nyata.',
  ] },
  recap: [
    'Pecah jawaban jadi klaim satu-satu.',
    'Cari sumber nyata untuk tiap klaim.',
    'Tandai didukung, salah, atau belum terkonfirmasi.',
  ],
  example: {
    q: 'Sebuah halaman menyebut kopi berpengaruh ringan pada cairan tubuh, tanpa angka. Bagaimana dengan “40 persen”?',
    a: '“Belum terkonfirmasi”, kecuali ada sumber tepercaya yang menyebutnya. Gagasan umumnya ada dukungan, angkanya tidak.',
  },
  q: [
    ['Sumber terbaik untuk syarat masuk sekolah', 'halaman resmi sekolahnya', 'unggahan forum yang mengutip syaratnya', 'ringkasan syarat dari chatbot kedua', 'Sekolah yang menetapkan aturannya.', 2],
    ['Tidak ada sumber. Labelnya', 'belum terkonfirmasi', 'didukung, karena tidak ada yang membantah', 'salah, karena tidak ada yang membenarkan', 'Tanpa sumber, belum bisa diputuskan.', 3],
    ['Kenapa dipecah jadi klaim satu-satu?', 'tiap klaim bisa benar atau salah', 'supaya laporan akhirmu terlihat jauh lebih panjang', 'karena model hanya bisa membaca satu klaim pendek', 'Satu detail salah mudah bersembunyi.', 1],
  ],
  real: {
    s: 'Ada yang membagikan tips kesehatan atau keuangan dari AI dengan yakin.',
    steps: ['Ambil satu jawaban soal topik itu.', 'Minta dipecah jadi klaim.', 'Cek satu-satu dan buat tabel putusan.'],
    prompt: 'Jawab dalam kurang dari 120 kata: [pertanyaan]. Lalu daftar tiap klaim faktual dalam tabel dua kolom: klaimnya, dan jenis sumber yang bisa membuktikannya.',
    free: 'Chat gratis, mesin pencari, dan aplikasi catatan.',
  },
  hw: {
    task: 'Selesaikan cek fakta minimal lima klaim, simpan, dan tambahkan link-nya di Proyek.',
    check: ['Lima klaim atau lebih', 'Tiap klaim ada sumber atau “belum terkonfirmasi”', 'Kesimpulan dua baris'],
    model: 'Topik: apakah kopi bikin dehidrasi? Tiga didukung, satu salah, satu belum terkonfirmasi. Saran umumnya oke; angkanya karangan.',
  },
},
];
