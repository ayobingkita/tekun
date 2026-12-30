// Unit 7, sesi 25-28: Menyambungkan dan mengotomatisasi. Satu cerita: Fajar, desainer pemilik studio kecil.
export default [
{
  t: 'Connectors: biarkan AI membaca alatmu', f: 'agents',
  goal: 'Menyambungkan satu layanan dengan aman dan memakainya.',
  cards: [
    { h: 'Salin, tempel, tiap Senin', p: [
      'Fajar punya studio desain kecil. Tiap Senin dia menyalin kalendernya ke chat, lalu email klien, lalu daftar tenggat, supaya AI bisa menyusun minggunya.',
      'Dua puluh menit menyalin demi menghemat sepuluh. Rasanya malah dia yang jadi asisten si asisten.',
    ], next: 'Kenapa AI tidak lihat sendiri saja?' },
    { h: 'Pintu yang kamu buka sendiri', p: [
      'Connector membuat asisten bisa mencari atau bertindak di dalam layanan seperti email, kalender, atau drive, setelah kamu login dan menyetujuinya.',
      'Tanpa itu, AI hanya melihat yang kamu tempel. Dengan itu, ia bisa mengambil sendiri yang dibutuhkan saat kamu minta.',
    ], next: 'Apakah tiap aplikasi disambung sendiri-sendiri?' },
    { h: 'Satu bentuk colokan', p: [
      'Banyak connector memakai MCP (Model Context Protocol), standar terbuka untuk menyambungkan aplikasi AI ke alat.',
      'Seperti colokan pengisi daya yang seragam: alat yang dibuat begini bisa dipakai banyak aplikasi AI. Kamu tidak perlu membuatnya, cukup kenal namanya.',
    ], pic: true, next: 'Sambungkan semuanya saja?' },
    { h: 'Beri kunci sekecil mungkin', p: [
      'Sambungkan hanya yang dibutuhkan tugas, dan utamakan hanya-baca. Rencana mingguan perlu melihat kalender, bukan menghapus acara.',
      'Baca dulu apa pun sebelum dikirim atau diubah, dan putuskan yang sudah tidak dipakai. Akses bisa ditambah belakangan kalau memang perlu.',
    ], next: 'Semangat hari pertama bisa berbalik.' },
  ],
  pic: ['flow', 'Kamu bertanya', 'Asisten', 'Connector', 'Kalendermu'],
  slip: { p: [
    'Fajar menyambungkan email, drive, kalender, pembayaran, dan chat dalam satu sore.',
    'Tiap sambungan memberi kesalahan, atau instruksi tersembunyi di sebuah email, jangkauan lebih luas. Mulai dari satu.',
  ] },
  recap: [
    'Connector membuat AI membaca atau bertindak di alatmu.',
    'MCP adalah standar yang banyak dipakai.',
    'Beri akses paling kecil dan cek sebelum kirim.',
  ],
  example: {
    q: 'Kamu mau ringkasan rapat minggu ini. Akses apa?',
    a: 'Kalender hanya-baca. Kalau ia minta izin mengubah atau menghapus, boleh ditolak, karena ringkasan tidak butuh itu.',
  },
  q: [
    ['MCP adalah', 'standar penghubung AI dan alat', 'model Claude berbayar yang hanya dijual ke perusahaan besar', 'jenis berkas spreadsheet khusus untuk menyusun jadwal', 'Satu cara umum untuk tersambung.', 2],
    ['Untuk ringkasan kalender, beri', 'akses baca saja', 'izin membaca, mengubah, dan menghapus semua acaranya', 'kendali penuh semua akunmu supaya pengaturannya cepat', 'Ringkasan hanya membaca.', 3],
    ['Sebelum ia mengirim email, kamu', 'baca draf dan penerimanya', 'setujui semua pengiriman berikutnya sekaligus biar cepat', 'tutup aplikasinya dan berharap hasilnya terkirim benar', 'Kiriman tidak bisa ditarik.', 3],
  ],
  real: {
    s: 'Tiap Senin kamu merangkai minggumu dari kalender dan email.',
    steps: ['Di Claude, buka Customize, lalu Connectors.', 'Sambungkan satu layanan dengan akses terkecil.', 'Minta ringkasan dan cek.'],
    prompt: 'Lihat kalender saya 7 hari ke depan. Daftar agenda tetap per hari, tunjukkan yang bentrok, dan sarankan dua blok kosong 90 menit. Jangan membuat atau mengubah apa pun.',
    free: 'Connector Claude tersedia di paket gratis.',
  },
  hw: {
    task: 'Sambungkan satu layanan, ajukan satu pertanyaan berguna, lalu tinjau akses yang diberikan.',
    check: ['Satu connector dipakai', 'Jawaban dicek ke sumber', 'Akses disimpan atau dicabut dengan sadar'],
    model: 'Kalender, hanya-baca. Ketemu bentrok nyata tapi kalender kedua terlewat, jadi saya tahu batas penglihatannya.',
  },
},
{
  t: 'Skills: ajarkan prosedur sekali saja', f: 'agents',
  goal: 'Mengemas rutinitas supaya selalu diikuti.',
  cards: [
    { h: 'Instruksi panjang yang sama', p: [
      'Tiap serah terima proyek, Fajar menempel halaman yang sama: nama berkas, ukuran ekspor, daftar untuk klien. Saat buru-buru ada baris terlewat, dan klien menerima ukuran logo yang salah.',
      'Dia hafal langkahnya. Capeknya muncul karena harus mengulang.',
    ], next: 'Bisakah diajarkan sekali saja?' },
    { h: 'Kartu resep', p: [
      'Skill adalah folder berisi berkas bernama SKILL.md: nama, deskripsi singkat kapan dipakai, dan langkah-langkahnya.',
      'Boleh disertai contoh. Bayangkan checklist serah terima studio, ditulis supaya asisten juga bisa mengikutinya. Ditulis sekali, dipakai di setiap proyek berikutnya.',
    ], next: 'Bagaimana ia tahu kapan dipakai?' },
    { h: 'Deskripsinya jadi pemicu', p: [
      'Asisten membaca deskripsi singkat lebih dulu dan membuka skill hanya kalau cocok.',
      '“Dipakai saat mengemas berkas logo final untuk klien” itu jalan. “Hal desain yang membantu” jarang terpilih di waktu yang tepat. Sebut pekerjaannya dan kapan dipakai.',
    ], pic: true, next: 'Apa bedanya dengan Project?' },
    { h: 'Tempat atau prosedur', p: [
      'Fakta soal satu klien masuk ke Project. Rutinitas yang berlaku untuk klien mana pun jadi skill.',
      'Dia menulis langkahnya, meminta Claude menjadikannya skill, lalu mengujinya di chat baru dengan pekerjaan nyata. Dua hal itu saling melengkapi.',
    ], next: 'Skill unduhan perlu hati-hati.' },
  ],
  pic: ['flow', 'Permintaan', 'Cocokkan deskripsi', 'Buka skill', 'Ikuti langkah'],
  slip: { p: [
    'Fajar memasang skill populer buatan orang asing tanpa membukanya.',
    'Skill adalah instruksi, kadang kode, yang akan diikuti asistenmu. Baca dulu.',
  ] },
  recap: [
    'Skill menyimpan prosedur sekali.',
    'Deskripsinya menentukan kapan dimuat.',
    'Baca skill apa pun sebelum dipercaya.',
  ],
  example: {
    q: 'Tulis deskripsi untuk skill invoice.',
    a: '“Membuat invoice studio dari ringkasan pekerjaan. Dipakai saat diminta menagih klien.” Menyebut apa dan kapan.',
  },
  q: [
    ['Apa yang menentukan skill dimuat?', 'deskripsinya', 'ukuran total folder tempat skill itu disimpan di komputer', 'tanggal saat kamu kebetulan membuat folder skill tersebut', 'Deskripsi menyebut kapan.', 2],
    ['Calon skill terbaik:', 'cara mengemas tiap serah terima', 'menu makan siang yang kebetulan kamu pesan hari Selasa', 'satu pertanyaan yang pernah diajukan dan tidak akan lagi', 'Skill untuk yang berulang.', 3],
    ['Sebelum memakai skill unduhan', 'baca berkasnya', 'percaya saja, selama bintangnya sudah sangat banyak', 'coba di data klienmu yang paling rahasia untuk mengujinya', 'Asisten akan mengikutinya.', 3],
  ],
  real: {
    s: 'Kamu terus menempel instruksi panjang yang sama.',
    steps: ['Tulis langkah bernomor.', 'Minta Claude jadikan skill.', 'Uji di chat baru.'],
    prompt: 'Bantu saya membuat skill dari prosedur ini. Tulis SKILL.md berisi nama, deskripsi satu baris soal apa dan kapan dipakai, langkah bernomor, dan satu contoh.\n\nProsedur:\n[tempel]',
    free: 'Claude Skills bisa di paket gratis dengan code execution aktif, lewat Customize, lalu Skills.',
  },
  hw: {
    task: 'Tulis satu SKILL.md dan uji dengan dua input.',
    check: ['Menyebut apa dan kapan', 'Langkah bernomor dan konkret', 'Dua hasil dicatat'],
    model: 'Notulen: mengubah catatan kasar jadi keputusan, penanggung jawab, tanggal. Uji 2 tanpa tanggal, jadi saya tambah “belum ada tanggal”.',
  },
},
{
  t: 'Otomatisasi: pemicu, langkah, cek', f: 'agents',
  goal: 'Merancang alur kecil yang jalan tanpa kamu.',
  cards: [
    { h: 'Kotak masuk permintaan', p: [
      'Klien mengirim permintaan lewat formulir. Fajar membaca satu-satu, memberi label, menyalin ke sheet, dan menulis balasan awal.',
      'Suatu malam ada yang terlewat. Kliennya menunggu tiga hari dan kesal, dan Fajar merasa tidak enak sekali. Kerjanya sama setiap kali.',
    ], next: 'Bisakah ini jalan tanpa dia?' },
    { h: 'Pemicu, langkah, cek', p: [
      'Pemicu memulai alurnya, misalnya formulir baru masuk. Langkah memindahkan dan mengolah informasinya. Cek memberi manusia kesempatan menyetujui.',
      'Seperti alur produksi cetak: file masuk, disiapkan, dicek proof, baru jalan. Tiga bagian itu selalu ada di alur apa pun.',
    ], next: 'AI ditaruh di mana?' },
    { h: 'AI hanya untuk bagian berantakan', p: [
      'Menambah baris atau tanggal mengikuti aturan tetap, murah dan bisa ditebak hasilnya.',
      'Memilah pesan panjang berbelit jadi “proyek baru”, “revisi”, atau “keluhan” itu kabur. Langkah itu cocok untuk AI, yang lain tidak perlu. Sisanya cukup aturan biasa.',
    ], pic: true, next: 'Membangunnya pakai apa?' },
    { h: 'Bangun dengan aman', p: [
      'Zapier, Make, dan n8n punya opsi gratis dengan batas. Dua yang pertama serba visual; n8n juga bisa kamu hosting sendiri.',
      'Dia kerjakan manual dulu beberapa kali, dan balasan AI masuk sebagai draf untuk dia baca.',
    ], next: 'Melewati langkah manual bikin kacau.' },
  ],
  pic: ['flow', 'Formulir masuk', 'AI memilah', 'Catat ke sheet', 'Draf untukmu'],
  slip: { p: [
    'Fajar mengotomatisasi proses yang belum pernah dia tulis.',
    'Langkah yang kabur jadi kesalahan cepat dan percaya diri. Kerjakan manual dan tulis tiap langkahnya dulu.',
  ] },
  recap: [
    'Alur terdiri dari pemicu, langkah, dan cek.',
    'Aturan tetap bila cukup, AI untuk yang berantakan.',
    'Mulai dengan draf yang dibaca manusia.',
  ],
  example: {
    q: 'Mana yang butuh AI: menyimpan lampiran, atau menilai apakah pesan mendesak?',
    a: 'Menilai mendesak. Menyimpan berkas cukup aturan tetap.',
  },
  q: [
    ['Bagian mana yang pakai AI?', 'memilah keluhan yang berantakan', 'menambahkan tanggal hari ini ke baris baru di spreadsheet', 'menyalin setiap lampiran ke satu folder yang sama terus', 'Input kabur cocok untuk model.', 2],
    ['Pemicu adalah', 'kejadian yang memulai alur', 'pesan terakhir yang dikirim alurnya kepada klien', 'harga bulanan dari alat yang kamu putuskan untuk pakai', 'Misalnya formulir baru masuk.', 1],
    ['Versi pertama yang aman mengirim balasan', 'ke kamu sebagai draf', 'langsung ke semua klien begitu balasannya selesai ditulis', 'ke semua orang di daftar kontakmu sekaligus', 'Baca dulu sampai percaya.', 3],
  ],
  real: {
    s: 'Pesanan masuk sebagai pesan berantakan lalu diketik ulang.',
    steps: ['Tulis langkah manualnya.', 'Gambar pemicu, langkah, dan cek.', 'Bangun dengan data contoh.'],
    prompt: 'Saya mau mengotomatisasi: [jelaskan]. Gambarkan sebagai pemicu, langkah bernomor, dan cek manusia. Untuk tiap langkah sebutkan cukup aturan tetap atau butuh AI, dan apa yang terjadi kalau gagal.',
    free: 'Paket gratis Zapier, Make, atau n8n.',
    paid: 'Volume besar butuh paket berbayar.',
  },
  hw: {
    task: 'Rancang satu alur, termasuk yang terjadi saat gagal.',
    check: ['Pemicu, langkah, dan cek', 'AI hanya bila perlu', 'Satu kasus gagal ditangani'],
    model: 'Formulir masuk, AI memberi label, catat ke sheet, keluhan memberi notifikasi. Label ragu masuk baris “cek”.',
  },
},
{
  t: 'Proyek: otomatisasi satu kerjaan mingguan', f: 'agents',
  goal: 'Membangun alur yang menghemat waktumu.',
  cards: [
    { h: 'Sepadan tidak, ya?', p: [
      'Fajar ingin mengotomatisasi semuanya sekaligus. Percobaan terakhirnya makan satu akhir pekan dan menghemat lima menit sebulan.',
      'Kali ini dia menulis satu kerjaan yang paling dia malas: memilah permintaan klien, 40 menit tiap minggu. Yang lain menunggu giliran.',
    ], next: 'Sebelum membangun, apa dulu?' },
    { h: 'Ukur dulu', p: [
      'Berapa lama, dan seberapa sering? Tanpa angka ini dia tidak bisa tahu nanti apakah terbantu.',
      'Lalu versi terkecil: formulir, label, sheet. Tidak perlu canggih, seperti layout kasar pertama. Catat angkanya di tempat yang gampang dicari lagi. Angka itu jadi pembandingnya.',
    ], next: 'Sekali berhasil. Selesai?' },
    { h: 'Rusak dengan sengaja', p: [
      'Kolom kosong. Dua permintaan dalam satu pesan. Bahasa lain. Voice note.',
      'Alur gagal di input yang jelek. Lebih baik dia yang menemukan sekarang daripada klien. Dia tulis apa yang seharusnya terjadi untuk tiap kasus. Daftar itu jadi bahan tes ulang.',
    ], pic: true, next: 'Setelah jalan beneran?' },
    { h: 'Siapkan tombol mati', p: [
      'Dia tahu cara menjedanya dan di mana membaca apa saja yang sudah dikerjakan.',
      'Setelah seminggu dia membandingkan waktunya dengan angka awal, mengakui yang masih gagal, dan menuliskannya dalam beberapa baris. Ini yang membuatnya aman dipakai.',
    ], next: 'Satu keberhasilan gampang terlalu dipercaya.' },
  ],
  pic: ['flow', 'Ukur waktu', 'Bangun', 'Coba rusak', 'Jalankan seminggu'],
  slip: { p: [
    'Alurnya jalan di pesan uji pertama dan Fajar menganggapnya selesai.',
    'Pesan itu dia sendiri yang tulis, jadi rapi. Klien asli tidak begitu.',
  ] },
  recap: [
    'Ukur kerjaannya dulu.',
    'Uji dengan input berantakan.',
    'Siapkan log dan tombol mati.',
  ],
  example: {
    q: 'Sebelum: 40 menit per minggu. Sesudah: 10 menit mengecek. Apa yang kamu laporkan?',
    a: 'Hemat sekitar 30 menit per minggu, plus yang masih dikerjakan tangan. Batas yang jujur membuat angkanya dipercaya.',
  },
  q: [
    ['Bukti terbaik bahwa ini membantu', 'waktu yang dihemat dibanding dulu', 'jumlah langkah terpisah yang ada di dalam alur tersebut', 'seberapa modern dan populer alat otomatisasi yang dipakai', 'Menit bisa diukur.', 1],
    ['Input uji yang bagus', 'pesan yang kolomnya kosong', 'satu contoh sempurna dan khas yang kamu tulis sendiri', 'rekaman pendek layar komputer yang benar-benar kosong', 'Input aneh menunjukkan celah.', 2],
    ['Log membuatmu bisa', 'melihat yang jalan dan gagal', 'membuat seluruh alur berjalan jauh lebih cepat dari dulu', 'tidak perlu lagi melihat atau mengecek hasilnya sama sekali', 'Tanpa log, kegagalan tersembunyi.', 3],
  ],
  real: {
    s: 'Pilih kerjaan yang paling ingin kamu tinggalkan.',
    steps: ['Ukur waktunya sekali.', 'Bangun versi terkecil.', 'Jalankan lima input, dua di antaranya jelek.'],
    prompt: 'Ini alur saya: [langkah]. Beri 8 input uji yang kemungkinan merusaknya dan perilaku yang benar untuk tiap input.',
    free: 'Paket gratis alat otomatisasi, atau prompt tersimpan plus spreadsheet.',
  },
  hw: {
    task: 'Tulis catatan kasus singkat: masalah, alur, hasil uji, waktu dihemat. Tambahkan link di Proyek.',
    check: ['Waktu sebelum dan sesudah', 'Lima input uji', 'Satu keterbatasan diakui'],
    model: '30 menit mengetik ulang jadi 6 menit mengecek. Satu dari lima uji gagal di voice note, itu saya kerjakan manual.',
  },
},
];
