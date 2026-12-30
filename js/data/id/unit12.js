// Unit 12, sesi 45-48: Dokumenmu sendiri. Satu cerita: Putri, desainer di klinik, dan buku aturan yang susah dicari.
export default [
{
  t: 'Embedding: makna sebagai angka', f: 'concepts', lab: 'meaning',
  goal: 'Memahami pencarian berdasarkan makna.',
  cards: [
    { h: '“Ada kok di situ”', p: [
      'Putri mendesain poster untuk sebuah klinik. Pasien bertanya, “Uang saya bisa balik?” Dia mencari “uang balik” di buku aturan dan tidak menemukan apa-apa.',
      'Aturannya ada, di bawah judul “Refund”. Pencariannya mencocokkan huruf, bukan makna. Kamu pasti pernah mencari file yang ternyata kamu beri nama lain.',
    ], next: 'Bisakah komputer mencari berdasarkan makna?' },
    { h: 'Titik di peta', p: [
      'Ada model khusus yang mengubah tiap potongan teks jadi deretan angka panjang, seperti koordinat. Ini disebut embedding.',
      'Teks yang maknanya mirip mendarat berdekatan, walau tidak punya kata yang sama. Coba peta di bawah. Kamu tidak perlu menghitung apa pun.',
    ], lab: 'Ketuk satu frasa dan lihat dua yang paling dekat, padahal katanya berbeda.', next: 'Bagaimana itu membantu menjawab pertanyaan?' },
    { h: 'Cari tetangganya', p: [
      'Beri setiap paragraf buku aturan posisinya di peta, sekali saja. Saat ada pertanyaan, letakkan juga di peta dan ambil paragraf terdekat.',
      'Model lalu membaca itu saja dan menjawab. Seperti menarik swatch yang pas sebelum memilih.',
    ], pic: true, next: 'Apakah pencarian makna selalu lebih baik?' },
    { h: 'Yang persis butuh pencarian persis', p: [
      'Mencari invoice INV-2041? Makna tidak membantu; kamu butuh karakter yang persis itu.',
      'Sistem yang baik memakai keduanya: pencarian kata kunci untuk kode dan nama, pencarian makna untuk pertanyaan sehari-hari. Lihat dulu pertanyaannya butuh yang mana.',
    ], next: 'Satu harapan ini berujung kecewa.' },
  ],
  pic: ['flow', 'Teks', 'Angka', 'Bagian terdekat', 'Model menjawab'],
  slip: { p: [
    'Putri berharap pencarian makna menemukan kode produk.',
    'Bagi pencarian makna, kode-kode terlihat mirip. Pakai pencarian kata kunci biasa untuk teks yang harus persis.',
  ] },
  recap: [
    'Embedding menempatkan teks menurut makna.',
    'Posisi berdekatan berarti makna mirip.',
    'Kode dan nama persis pakai pencarian kata kunci.',
  ],
  example: {
    q: 'Pasien bertanya, “Boleh orang lain yang ambil hasil lab saya?” Aturannya berjudul “Pelepasan pihak ketiga”. Pencarian mana yang membantu?',
    a: 'Pencarian makna, karena katanya beda tapi idenya sama. Tetap cek bagian yang ditemukan sebelum menjawab.',
  },
  q: [
    ['Pasangan yang harusnya paling dekat', 'refund dan uang kembali', 'refund dan taman kantor', 'refund dan huruf r', 'Makna sama, kata beda.', 1],
    ['Mencari invoice INV-2041 pakai', 'pencarian kata kunci', 'pencarian makna saja', 'ingatan', 'Teks persis butuh pencocokan persis.', 3],
    ['Posisi isi buku aturan dihitung', 'sekali, lalu disimpan', 'ulang tiap pertanyaan', 'oleh pasien', 'Dipakai ulang sampai teksnya berubah.', 2],
  ],
  real: {
    s: 'Orang menanyakan hal yang sama dengan banyak cara.',
    steps: ['Ambil sepuluh aturan atau isi FAQ.', 'Minta AI membuat pertanyaan dengan kata lain.', 'Tandai yang tidak punya kata sama dengan jawabannya.'],
    prompt: 'Ini isi FAQ saya. Tulis 10 pertanyaan yang mungkin diajukan orang, dengan kata yang berbeda dari FAQ, dan sebutkan bagian mana yang menjawab. Sertakan 2 yang tidak terjawab.\n\n[isi FAQ]',
    free: 'Chat gratis mana saja.',
  },
  hw: {
    task: 'Buat daftar sepuluh pertanyaan beserta bagian yang seharusnya ditemukan.',
    check: ['Sepuluh pasangan', 'Sebagian memakai kata berbeda', 'Dua tidak punya jawaban'],
    model: '“Uang saya bisa balik?” ke bagian Refund. “Status INV-2041?” butuh kata kunci. “Bisa antar ke bulan?” tidak ada jawabannya.',
  },
},
{
  t: 'Potong dan ambil', f: 'building',
  goal: 'Memotong dokumen supaya bagian yang tepat ditemukan.',
  cards: [
    { h: 'Satu buku setiap kali', p: [
      'Putri ingin asistennya menjawab dari 500 halaman aturan. Mengirim semuanya di tiap pertanyaan itu lambat dan mahal, dan jawabannya tertimbun.',
      'Dia perlu menyerahkan hanya halaman yang penting. Dia juga harus membayar semua halaman itu. Cara itu lambat dan mahal.',
    ], next: 'Pendekatan ini namanya apa?' },
    { h: 'Cari dulu, baru jawab', p: [
      'Namanya RAG, singkatan dari retrieval augmented generation. Bahasa gampangnya: cari dulu, lalu jawab dari yang ditemukan.',
      'Seperti pustakawan yang mengambil dua halaman sebelum bicara, bukan melafalkan dari ingatan. Halamannya diambil baru setiap kali. Urutannya penting sekali.',
    ], next: 'Tapi apa persisnya yang diambil?' },
    { h: 'Potong jadi bagian yang masuk akal', p: [
      'Dokumen dipotong jadi bagian kecil yang disebut chunk. Potong menurut makna, misalnya satu judul beserta paragrafnya, dan simpan judul serta sumbernya.',
      'Terlalu kecil, potongannya kehilangan konteks. Terlalu besar, jawabannya tersembunyi. Seperti cropping foto: sisakan yang menjelaskan subjeknya.',
    ], pic: true, next: 'Apakah semua proyek butuh ini?' },
    { h: 'Sering kali tidak', p: [
      'Kalau semua dokumen muat dengan nyaman dalam satu permintaan, kirim semuanya, pakai caching supaya hemat. Lebih sederhana dan sering lebih baik.',
      'Pakai pencarian kalau koleksinya besar atau sering berubah. Jangan membangun yang tidak perlu.',
    ], next: 'Jawaban salah sebenarnya datang dari mana?' },
  ],
  pic: ['flow', 'Dokumen', 'Potongan', 'Cari', 'Potongan terbaik'],
  slip: { p: [
    'Jawabannya salah dan Putri menyalahkan model.',
    'Sering kali potongan yang benar tidak pernah terambil. Lihat dulu apa yang terambil sebelum mengubah yang lain.',
  ] },
  recap: [
    'Cari dulu, baru jawab.',
    'Potong menurut makna dan simpan sumbernya.',
    'Koleksi kecil bisa dikirim utuh.',
  ],
  example: {
    q: 'Klinik punya buku aturan 10 halaman. Perlu membuat sistem pencarian?',
    a: 'Tidak. Itu muat dalam satu permintaan. Taruh utuh di context, atau pakai Project, lalu uji dengan pertanyaan nyata.',
  },
  q: [
    ['Jawaban salah di aplikasi pencarian. Cek dulu', 'potongan mana yang terambil', 'warna tampilannya', 'langsung model lebih besar', 'Pengambilan lebih sering gagal.', 1],
    ['Tiap potongan sebaiknya menyimpan', 'sumber dan judulnya', 'angka saja', 'tanpa tanda baca', 'Supaya jawaban bisa mengutip.', 2],
    ['Buku aturan 10 halaman sebaiknya', 'dimasukkan utuh ke context', 'dibuatkan database baru', 'dipakai melatih model', 'Muat dengan mudah.', 3],
  ],
  real: {
    s: 'Sekolah, klinik, atau toko punya folder aturan yang susah dicari.',
    steps: ['Ambil satu dokumen nyata yang boleh dipakai.', 'Pecah per judul dalam tabel: sumber, judul, teks.', 'Untuk tiap pertanyaan uji, cari potongannya sendiri.'],
    prompt: 'Saya bukan programmer. Ini sebuah dokumen. Pecah jadi potongan yang masuk akal per judul, simpan judulnya di tiap potongan, dan gabungkan yang sangat pendek. Tampilkan daftarnya dan sebutkan pertanyaan mana yang mungkin butuh dua potongan.\n\n[dokumen]',
    free: 'Chat gratis mana saja.',
    paid: 'Kode atau alat khusus untuk koleksi besar.',
  },
  hw: {
    task: 'Potong satu dokumen nyata lalu jalankan sepuluh pertanyaanmu: apakah potongan yang tepat ditemukan?',
    check: ['Sumber dan judul disimpan', 'Semua pertanyaan dicoba', 'Jumlah yang tepat dicatat'],
    model: '8 dari 10 ketemu. Dua yang meleset memakai kata yang beda dari judulnya.',
  },
},
{
  t: 'Jawab dengan sumber, atau bilang tidak ada', f: 'building',
  goal: 'Membuat jawaban bisa dicek dan jujur.',
  cards: [
    { h: 'Terdengar benar, ternyata salah', p: [
      'Rekan bertanya soal uang lembur libur. Asisten menjawab dengan percaya diri sebuah angka yang tidak ada di mana pun di buku aturan.',
      'Tampilannya persis seperti jawaban benar, jadi tidak ada yang terpikir untuk mengecek.',
    ], next: 'Bagaimana supaya ia tetap terikat pada halaman?' },
    { h: 'Hanya dari halaman ini', p: [
      'Katakan: jawab hanya dari bagian yang diberikan, dan sebutkan sumber tiap poin.',
      'Sekarang orang bisa membuka sumbernya dan mengecek, seperti mencocokkan kutipan dengan email asli klien. Itu jauh lebih mudah dipercaya. Kamu tahu jawabannya berasal dari mana.',
    ], next: 'Bisa diikat lebih erat lagi?' },
    { h: 'Kutip dulu', p: [
      'Minta ia menyalin kalimat yang dipakai sebelum menjawab. Jadi jawabannya berdiri di atas teks nyata yang bisa kamu lihat.',
      'API juga punya fitur citations untuk developer. Untukmu, instruksi yang jelas sudah cukup untuk mulai. Kutipannya bisa kamu cocokkan.',
    ], pic: true, next: 'Kalau halamannya tidak menyebut?' },
    { h: '“Tidak ditemukan” itu jawaban bagus', p: [
      'Beri ia izin mengatakan dokumennya tidak menjawab. Tanpa izin itu, ia bisa mengisi kekosongan dengan tebakan.',
      'Lalu uji dengan pertanyaan yang kamu tahu tidak tercakup. Banyak orang melewatkan tes ini. Jujur lebih baik daripada lancar.',
    ], next: 'Menguji yang gampang saja menyembunyikan masalah.' },
  ],
  pic: ['flow', 'Bagian dokumen', 'Kutipan', 'Jawaban', 'Sumber disebut'],
  slip: { p: [
    'Putri menguji sepuluh pertanyaan yang semuanya ada jawabannya, dan semua lulus.',
    'Dia tidak pernah tahu apa yang terjadi kalau tidak ada. Sertakan pertanyaan yang tidak bisa dijawab dokumen.',
  ] },
  recap: [
    'Jawab hanya dari bagian dokumen dan sebut sumbernya.',
    'Kutip dulu, baru jawab.',
    'Izinkan “tidak ditemukan” dan ujilah.',
  ],
  example: {
    q: 'Ia menjawab soal parkir dan menyebut “Bagian 9”, padahal tidak ada Bagian 9. Lalu?',
    a: 'Anggap itu karangan. Wajibkan kutipan persis di tiap sumber, dan minta ia bilang tidak ditemukan kalau tidak bisa mengutip.',
  },
  q: [
    ['Kamu wajib menguji', 'pertanyaan yang tak ada di halaman', 'panjang salamnya', 'apakah berima', 'Di situ ia bisa mengarang.', 3],
    ['Minta kutipan dulu membantu', 'mengikat jawaban ke teks nyata', 'membuang dokumen', 'menyembunyikan sumber', 'Kutipannya bisa dibandingkan.', 2],
    ['Label sumber membuat orang bisa', 'membuka dan mengecek', 'melihat harga', 'tidak perlu membaca', 'Jawabannya bisa diverifikasi.', 1],
  ],
  real: {
    s: 'Staf ingin bertanya soal aturan cuti dan bisa percaya jawabannya.',
    steps: ['Beri bagian dokumen beserta namanya.', 'Cek tiap kutipan.', 'Ajukan tiga pertanyaan tanpa jawaban.'],
    prompt: 'Jawab hanya dari bagian di bawah. Salin dulu kalimat yang kamu pakai, masing-masing dengan [sumber]-nya. Lalu jawab dengan bahasa sederhana. Kalau tidak terjawab, balas persis: Tidak ditemukan di dokumen.\n\n<bagian>\n[bagian dokumen beserta sumber]\n</bagian>\n\nPertanyaan: [pertanyaan]',
    free: 'Chat gratis mana saja.',
  },
  hw: {
    task: 'Nilai sepuluh jawaban: benar, sumbernya tepat, dan jujur saat tidak ada.',
    check: ['Sepuluh baris dinilai', 'Kutipan dicek', 'Ada yang memang tak terjawab'],
    model: '9 dari 10 benar, sumber tepat 10 dari 10, ketiga yang tidak ada dijawab tidak ditemukan. Satu salah karena mencampur dua tahun.',
  },
},
{
  t: 'Proyek: tanya dokumenmu sendiri', f: 'building',
  goal: 'Merilis alat kecil yang menjawab dengan sumber.',
  cards: [
    { h: 'Pilih dokumen yang dibutuhkan orang', p: [
      'Putri memilih aturan kunjungan klinik yang sudah publik, yang dijelaskan resepsionis seharian.',
      'Pilih yang benar-benar dibutuhkan orang dan boleh kamu pakai. Jangan data pasien atau buku berbayar yang disalin ke demo. Satu dokumen yang jelas lebih baik daripada sepuluh yang campur aduk.',
    ], next: 'Sebaiknya dia membuat apa?' },
    { h: 'Paling sederhana yang berhasil', p: [
      'Project di aplikasi chat berisi berkasnya mungkin sudah cukup. Itu yang dicoba dulu.',
      'Kode dan sistem pencarian hanya kalau ukuran atau produknya membutuhkan. Alat sederhana yang jalan lebih baik daripada alat canggih yang tidak. Ini juga lebih gampang dirawat.',
    ], pic: true, next: 'Bagaimana membuktikan itu jalan?' },
    { h: 'Tunjukkan tesnya', p: [
      'Lima belas pertanyaan, sumber yang diharapkan untuk tiap pertanyaan, termasuk tiga tanpa jawaban, dan nilainya.',
      'Ini yang mengesankan: bukan “sangat akurat”, tapi “14 dari 15, semua sumber benar, ini yang meleset”. Daftar soalnya disimpan bersama proyek.',
    ], next: 'Apa yang ditulis di halaman portofolio?' },
    { h: 'Sebutkan yang tidak bisa', p: [
      'Dia menulis: apa cakupannya, apa yang kadang salah baca (tabel jam), dan untuk urusan medis tanya petugas.',
      'Menyebut batas bukan kelemahan. Itu memberi tahu orang kapan boleh percaya. Taruh catatan itu di layar pertama.',
    ], next: 'Demo publik punya satu aturan tegas.' },
  ],
  pic: ['flow', 'Dokumen', 'Alat', 'Pertanyaan uji', 'Nilai'],
  slip: { p: [
    'Putri mengunggah berkas internal staf supaya demonya terlihat kaya.',
    'Itu bukan haknya untuk disebarkan. Pakai dokumen publik atau buatanmu sendiri.',
  ] },
  recap: [
    'Pakai dokumen yang boleh dibagikan.',
    'Pilih rancangan paling sederhana yang lulus.',
    'Terbitkan tes, nilai, dan batasnya.',
  ],
  example: {
    q: 'Penilai bertanya, “Seakurat apa?” Apa yang kamu tunjukkan?',
    a: 'Lima belas pertanyaan, nilainya, satu yang meleset, dan yang kamu ubah. Bukti menjawab lebih baik daripada kata sifat apa pun.',
  },
  q: [
    ['Penilai percaya pada', 'tes beserta nilainya', 'klaim akurat', 'daftar alat panjang', 'Terlihat apa yang diuji.', 2],
    ['Untuk demo publik, pakai', 'dokumen publik atau milikmu', 'berkas tempat kerja', 'buku berbayar salinan', 'Selain itu mungkin bukan hakmu.', 0],
    ['Buat kode pencarian saat', 'cara sederhana tidak cukup lagi', 'terdengar keren', 'belum melihat dokumennya', 'Baru saat itu layak.', 1],
  ],
  real: {
    s: 'Anggota baru terus menanyakan isi buku panduan.',
    steps: ['Kumpulkan dokumen publik dan pertanyaannya.', 'Buat versi paling sederhana.', 'Nilai dan perbaiki yang paling meleset.'],
    prompt: 'Bantu saya merancang alat tanya jawab untuk dokumen ini: [ukuran, jenis, seberapa sering berubah]. Pengguna: [..]. Sebaiknya pakai Project, seluruh teks di context, atau pencarian? Jelaskan sederhana dan daftar pertanyaan uji pertama saya.',
    free: 'Project di paket gratis, kalau tersedia untukmu.',
    paid: 'API untuk aplikasi sungguhan.',
  },
  hw: {
    task: 'Terbitkan proyekmu beserta hasil tesnya dan tambahkan link-nya di Proyek. Ini menutup level Intermediate.',
    check: ['Jawaban menyebut sumber', 'Hasil tes disertakan', 'Dokumennya aman dibagikan'],
    model: 'Asisten aturan kunjungan: 15 pertanyaan, 14 benar, semua sumber tepat. Batas: jam di tabel kadang salah baca.',
  },
},
];
