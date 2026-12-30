// Unit 10, sesi 37-40: Claude Code. Satu cerita: Wulan, desainer, membuat website kecil untuk kelasnya.
export default [
{
  t: 'Claude Code: pasang dan sesi pertama', f: 'building',
  goal: 'Membiarkan agent bekerja di satu folder, dengan persetujuanmu.',
  cards: [
    { h: 'Salin, tempel, tersesat', p: [
      'Wulan, desainer, membuat website kelas dengan bantuan chat. Dia menyalin kode dari chat ke berkas, dan di tengah jalan ada potongan yang hilang. Sekarang tidak ada yang jalan dan dia tidak tahu salahnya di mana.',
      'Chat tidak bisa melihat foldernya. Ia hanya melihat apa yang ingat dia tempel.',
    ], next: 'Bagaimana kalau AI bisa bekerja langsung di foldernya?' },
    { h: 'Agent di foldermu', p: [
      'Claude Code adalah agent coding dari Anthropic. Ia membaca berkas proyek, mengubahnya, dan menjalankan perintah, dan kamu yang menyetujui.',
      'Ia ada di aplikasi desktop, di editor, di web, atau di terminal. Butuh paket berbayar atau kredit API.',
      'Bayangkan asisten yang duduk di mejamu, bukan yang menjawab lewat surat.',
    ], next: 'Asisten itu sebaiknya duduk di mana?' },
    { h: 'Satu proyek, satu folder', p: [
      'Wulan membuat folder khusus website kelas dan mulai dari situ. Agent bisa menjangkau isi proyek itu, bukan berkas pajak atau kerjaan klien.',
      'Permintaan pertamanya lembut: “Jelaskan isi proyek ini.” Dia membaca dulu sebelum mengizinkan ada yang diubah.',
    ], next: 'Setelah itu alur kerjanya bagaimana?' },
    { h: 'Minta, setujui, cek', p: [
      'Dia meminta satu perubahan kecil. Agent menunjukkan apa yang akan dilakukan, dia setuju, agent mengubah, lalu dia membuka halamannya untuk melihat.',
      'Shift+Tab mengatur seberapa banyak ia boleh bertindak tanpa bertanya. Selagi belajar, biarkan ia bertanya.',
      'Seperti mereview draf desainer sebelum dikirim.',
    ], pic: true, next: 'Ada satu salah mulai yang gampang terjadi.' },
  ],
  pic: ['cycle', 'Minta', 'Ia mengusulkan', 'Kamu setujui', 'Kamu cek'],
  slip: { p: [
    'Wulan menjalankannya di folder utama komputernya, “biar bisa menemukan semuanya”.',
    'Berarti ia juga bisa menjangkau semuanya. Buka di dalam satu folder proyek, dan jauhkan berkas pribadi.',
  ] },
  recap: [
    'Claude Code bekerja langsung pada berkas proyek.',
    'Jalankan di dalam satu folder proyek.',
    'Minta yang kecil, baca perubahannya, baru setujui.',
  ],
  example: {
    q: 'Ia menawarkan menghapus lima berkas “tak terpakai”. Kamu tidak yakin. Apa yang kamu lakukan?',
    a: 'Jangan dulu. Tanya kenapa tiap berkas dianggap tak terpakai, dan minta dipindahkan ke folder lain. Pastikan website masih jalan sebelum menghapus apa pun.',
  },
  q: [
    ['Sebaiknya dijalankan di', 'satu folder proyek', 'folder paling atas drive', 'semua isi folder unduhan', 'Jangkauannya hanya proyek itu.', 2],
    ['Permintaan pertama yang bagus', 'jelaskan proyek ini', 'tulis ulang semuanya', 'hapus folder tak terpakai', 'Pahami dulu sebelum mengubah.', 2],
    ['Shift+Tab mengubah', 'seberapa bebas ia tanpa bertanya', 'bahasa modelnya', 'ukuran font', 'Itu mengatur mode izin.', 3],
  ],
  real: {
    s: 'Kamu punya folder proyek kecil dan ingin bantuan tambahan.',
    steps: ['Buka foldernya di Claude Code.', 'Minta ia menjelaskan proyeknya.', 'Minta satu perubahan kecil dan cek hasilnya.'],
    prompt: 'Saya desainer dan baru kenal kode. Baca proyek ini dan jelaskan dengan bahasa sehari-hari. Lalu usulkan satu perbaikan kecil dan tunggu saya bilang ya. Setelah mengubah, beri tahu cara saya mengeceknya dengan mata sendiri.',
    free: 'Tanpa paket berbayar: tempel satu berkas ke chat gratis dan terapkan perubahannya sendiri.',
    paid: 'Claude Code butuh paket berbayar atau kredit API.',
    code: 'Windows PowerShell:\nirm https://claude.ai/install.ps1 | iex\n\nmacOS or Linux:\ncurl -fsSL https://claude.ai/install.sh | bash',
    codeNote: 'Ini memasang versi terminal. Setelah itu ketik claude di dalam folder proyekmu. Kalau lebih suka tombol, pakai aplikasi desktop.',
  },
  hw: {
    task: 'Selesaikan satu perubahan kecil dengan persetujuanmu, atau tulis permintaan yang akan kamu berikan.',
    check: ['Perubahannya dibaca sebelum diterima', 'Hasilnya kamu cek sendiri', 'Kamu bisa menyebut apa yang berubah'],
    model: 'Saya minta menunya terbaca di ponsel. Ia mengubah satu berkas gaya. Dicek di ponsel: sudah beres.',
  },
},
{
  t: 'CLAUDE.md dan plan mode', f: 'building',
  goal: 'Memberi instruksi tetap dan meminta rencana dulu.',
  cards: [
    { h: 'Lupa terus', p: [
      'Setiap sesi baru, Wulan mengulang hal yang sama: “Pakai bahasa Indonesia. Jangan sentuh file logo.” Suatu hari dia lupa, dan logonya berubah.',
      'Seperti memberi brief freelancer baru dari nol setiap pagi. Ada cara yang lebih baik.',
    ], next: 'Aturan tetap bisa disimpan di mana?' },
    { h: 'Catatan yang dibaca tiap kali', p: [
      'Berkas bernama CLAUDE.md di proyek dibaca di awal setiap sesi. Isinya hal yang tidak bisa ditebak agent sendiri: cara mengecek website, kebiasaanmu, hal yang tidak boleh dilakukan.',
      'Anggap itu panduan brand yang ditempel di meja.',
    ], next: 'Apa sebaiknya ditulis semua yang terpikir?' },
    { h: 'Pendek dan bisa dicek', p: [
      'Tidak. Daftar panjang lebih sering diabaikan. Dia menyimpan fakta penting dan membuang harapan seperti “tulis kode yang bagus”.',
      '“Jangan pernah ubah logo.svg” dan “tanggal ditulis 2027-05-03” bisa dituruti dan dicek. Ketik /init untuk mendapat draf pertama yang bisa dipangkas.',
    ], next: 'Bagaimana dengan perubahan yang lebih besar?' },
    { h: 'Rencana dulu', p: [
      'Untuk hal yang lebih besar dari edit kecil, dia memakai plan mode: agent melihat-lihat dan mengusulkan tanpa mengubah berkas.',
      'Dia mengoreksi rencananya, baru menyetujui. Mengubah rencana cukup satu kalimat; membongkar hasil yang salah makan semalam.',
    ], pic: true, next: 'Ada jenis aturan yang tidak berefek apa-apa.' },
  ],
  pic: ['flow', 'Lihat-lihat', 'Rencana', 'Kamu setujui', 'Buat dan cek'],
  slip: { p: [
    'Wulan menulis “Hati-hati dan lakukan yang terbaik.”',
    'Tidak ada yang bisa dikerjakan dari kalimat itu. Tulis fakta dan cara cek: apa yang dijalankan, apa yang dibuka, apa yang tidak boleh disentuh.',
  ] },
  recap: [
    'CLAUDE.md menyimpan fakta dan aturan tetap.',
    'Buat pendek dan bisa dicek.',
    'Rencanakan dulu untuk perubahan besar.',
  ],
  example: {
    q: 'Ubah “buat tampilannya konsisten” jadi baris yang berguna.',
    a: '“Pakai hanya warna dan font di style.css. Judul memakai huruf kapital di awal kalimat saja. Setelah mengubah, buka index.html di jendela sempit.”',
  },
  q: [
    ['Baris paling berguna', 'Jangan pernah ubah logo.svg', 'Jadilah programmer hebat', 'Buat yang bagus', 'Bisa dituruti dan dicek.', 2],
    ['Plan mode untuk', 'memutuskan sebelum ada yang berubah', 'menyembunyikan perubahan', 'menghapus batas pemakaian', 'Rencana gampang dikoreksi.', 3],
    ['CLAUDE.md sebaiknya', 'pendek, isi yang penting', 'sepanjang mungkin', 'penuh pujian', 'Daftar panjang sering diabaikan.', 2],
  ],
  real: {
    s: 'Agent terus mengulang hal yang sudah kamu koreksi.',
    steps: ['Ketik /init di proyek.', 'Pangkas sampai tinggal yang benar dan berguna.', 'Rencanakan satu perubahan sebelum membuatnya.'],
    prompt: 'Lihat proyek ini dan usulkan CLAUDE.md di bawah 30 baris: ini proyek apa, cara mengeceknya, kebiasaan yang terlihat, dan hal yang butuh persetujuan saya. Tandai yang masih tebakan, dan jelaskan dengan bahasa sehari-hari.',
    free: 'Tulis catatannya sendiri dan tempel di awal chat gratis.',
    paid: 'Claude Code.',
  },
  hw: {
    task: 'Tulis catatan tetap untuk proyekmu dan pakai rencana untuk satu perubahan.',
    check: ['Berisi fakta dan cara cek, bukan harapan', 'Tebakan sudah dibuang', 'Rencananya dikoreksi sebelum disetujui'],
    model: 'Catatan: jangan ubah logo.svg; teks bahasa Indonesia; cek di lebar ponsel. Rencananya mau menambah library; saya minta pakai yang ada.',
  },
},
{
  t: 'Skill, MCP, subagent, dan hook', f: 'agents',
  goal: 'Memilih tambahan yang tepat untuk masalahnya.',
  cards: [
    { h: 'Empat kata asing', p: [
      'Wulan membaca soal skill, MCP, subagent, dan hook, lalu merasa tertinggal. Dia bertanya-tanya apakah keempatnya harus dipasang.',
      'Tidak perlu. Masing-masing menyelesaikan kerepotan yang berbeda. Mulailah dari kerepotannya. Cari dulu apa yang sebenarnya bikin kamu repot.',
    ], next: 'Mana yang untuk rutinitas berulang?' },
    { h: 'Skill dan MCP', p: [
      'Skill adalah prosedur tertulis yang dibuka agent saat cocok, misalnya “cara kami menerbitkan website”.',
      'MCP adalah colokan ke layanan luar, seperti browser atau database. Skill menambah pengetahuan; MCP menambah jangkauan.',
      'Ibarat buku panduan studio dibanding akses ke printer baru.',
    ], next: 'Lalu dua yang lain?' },
    { h: 'Subagent', p: [
      'Subagent adalah pembantu dengan ingatan segar sendiri untuk tugas sampingan, seperti mencari link rusak di semua halaman, atau mereview perubahan.',
      'Keributannya tidak masuk percakapan utama, dan ia tidak membawa anggapanmu, seperti bertanya ke rekan yang belum melihat draf.',
    ], next: 'Kalau ada yang harus terjadi setiap kali?' },
    { h: 'Hook', p: [
      'Hook adalah perintah yang jalan otomatis saat ada kejadian, misalnya mengecilkan gambar setiap habis edit.',
      'Aturan tertulis bisa terlupa. Hook tetap jalan entah ada yang ingat atau tidak, seperti pengaturan export otomatis.',
      'Minta AI memasangnya, lalu uji bahwa ia benar-benar jalan.',
    ], pic: true, next: 'Di sini, lebih banyak bukan lebih baik.' },
  ],
  pic: ['vs', 'Kamu butuh', 'Sebuah rutinitas|Layanan luar|Harus selalu terjadi', 'Pakai', 'Skill|MCP|Hook'],
  slip: { p: [
    'Wulan memasang sepuluh layanan “buat jaga-jaga”.',
    'Masing-masing memakan ruang ingatan agent dan memperluas jangkauan kesalahan. Tambah satu saat ada kerepotan nyata.',
  ] },
  recap: [
    'Skill untuk rutinitas, MCP untuk layanan luar.',
    'Subagent untuk kerja sampingan dan review segar.',
    'Hook untuk hal yang harus selalu terjadi.',
  ],
  example: {
    q: 'Setiap habis edit, ejaan website harus dicek. Tambahan yang mana?',
    a: 'Hook, karena harus terjadi setiap kali. Catatan “tolong cek ejaan” bisa terlewat.',
  },
  q: [
    ['Melakukan sesuatu tiap habis edit, pasti', 'hook', 'catatan sopan', 'subagent', 'Hook jalan walau terlupa.', 3],
    ['Untuk menjangkau layanan luar, pakai', 'MCP', 'plan mode', 'catatan lebih panjang', 'Butuh sambungan baru.', 1],
    ['Untuk review dengan mata segar, pakai', 'subagent', 'hook', 'chat lebih panjang', 'Tidak membawa anggapanmu.', 2],
  ],
  real: {
    s: 'Kamu terus melakukan pekerjaan yang sama dengan tangan setelah mengubah sesuatu.',
    steps: ['Jelaskan pekerjaannya.', 'Tanya tambahan mana yang cocok dan kenapa.', 'Coba versi terkecilnya.'],
    prompt: 'Saya terus mengerjakan ini dengan tangan: [jelaskan]. Sebaiknya jadi catatan di CLAUDE.md, skill, sambungan MCP, subagent, atau hook? Jelaskan pilihannya dengan bahasa sehari-hari dan tunjukkan versi terkecilnya.',
    free: 'Chat gratis mana saja bisa membantu memilih dan membuat draf.',
    paid: 'Claude Code.',
    code: 'claude mcp add --transport http <name> <url>\nclaude mcp list',
    codeNote: 'Baris pertama menyambungkan layanan MCP online; ganti bagian dalam kurung. Baris kedua menampilkan yang sudah tersambung.',
  },
  hw: {
    task: 'Tambahkan satu tambahan ke proyekmu, atau tulis mana yang akan kamu tambah dan alasannya.',
    check: ['Pilihannya beralasan', 'Sudah diuji atau ada rencana uji', 'Kamu tahu apa yang bisa dijangkaunya'],
    model: 'Skill untuk menerbitkan: cek link, cek lebar ponsel, lalu unggah. Sudah dicoba pada perubahan kecil.',
  },
},
{
  t: 'Proyek: rilis website kecil bersama agent', f: 'building',
  goal: 'Menaruh online sesuatu yang kamu arahkan dan pahami.',
  cards: [
    { h: 'Cukup kecil untuk selesai', p: [
      'Awalnya Wulan mau login, chat, dan galeri foto. Setelah dua malam, semuanya baru setengah jadi.',
      'Dia memangkasnya jadi satu halaman berisi jadwal kelas dan timer belajar. Hal kecil yang online lebih baik daripada hal besar di laptop.',
    ], next: 'Agent bilang sudah jalan. Apa itu cukup?' },
    { h: 'Coba sendiri', p: [
      'Dia membukanya di ponsel, mengetik angka minus di timer, dan diterima begitu saja.',
      'Agent bilang “selesai” dan percaya itu. Mata dan jarimu adalah tesnya, seperti mengecek hasil cetak sebelum disetujui. Coba juga hal yang tidak masuk akal.',
    ], pic: true, next: 'Bagaimana menaruhnya online?' },
    { h: 'Terbitkan', p: [
      'GitHub Pages menampung website sederhana secara gratis. Agent bisa menuntun tiap langkahnya.',
      'Sebelum membuat apa pun jadi publik, dia cek tidak ada password, kunci, atau data pribadi teman sekelas di folder. Yang publik cepat disalin orang. Siapa pun yang punya link bisa membacanya.',
    ], next: 'Bisakah dia menjelaskannya?' },
    { h: 'Pahami yang kamu rilis', p: [
      'Dia minta penjelasan isinya dengan bahasa sehari-hari dan menulis catatan pendek: untuk apa, apa isinya, cara mengganti jadwal.',
      'Kalau ditanya cara kerjanya, dia bisa menjawab. Itu bedanya merilis dengan sekadar menerima. Simpan catatan itu di proyeknya.',
    ], next: 'Ada satu kalimat yang jangan langsung dipercaya.' },
  ],
  pic: ['flow', 'Rencana', 'Buat', 'Coba', 'Terbitkan'],
  slip: { p: [
    '“Semua sudah jalan!” kata agent, dan Wulan langsung menerbitkan.',
    'Buka, klik, ketik yang ngawur. Baru terbitkan.',
  ] },
  recap: [
    'Versi pertama dibuat mungil.',
    'Uji sendiri, di ponsel, dengan masukan salah.',
    'Cek data pribadi, lalu terbitkan dan jelaskan.',
  ],
  example: {
    q: 'Timernya menerima “-5 menit”. Bagaimana melaporkannya ke agent?',
    a: '“Saat saya ketik -5, timer tetap jalan. Harusnya hanya menerima 1 sampai 120 dan menampilkan pesan.” Lalu coba lagi -5, 0, dan 500.',
  },
  q: [
    ['GitHub Pages cocok untuk', 'website sederhana', 'database pribadi dengan login', 'melatih model besar', 'Ia hanya menyajikan berkas.', 2],
    ['Sebelum jadi publik, cek', 'tidak ada kunci atau data pribadi', 'jumlah berkas genap', 'namanya sangat panjang', 'Yang publik bisa disalin.', 2],
    ['Agent bilang sudah jalan. Kamu', 'buka dan coba sendiri', 'langsung terbitkan', 'minta dia mengulang', 'Hanya dicoba yang membuktikan.', 1],
  ],
  real: {
    s: 'Orang di sekitarmu bisa memakai halaman sederhana: jadwal, info booking, timer.',
    steps: ['Tulis lima baris: siapa, untuk apa, harus jalan di ponsel.', 'Minta rencana, baru bangun.', 'Uji, terbitkan, uji lagi.'],
    prompt: 'Saya desainer. Bantu saya membuat website sederhana tanpa langkah build.\nPengguna: [..]. Gunanya: [..]. Harus jalan di ponsel kecil.\nRencanakan dulu. Setelah jadi, sebutkan yang belum kamu cek, lalu tuntun saya menerbitkan dengan GitHub Pages.',
    free: 'Buat berkasnya dengan chat gratis lalu unggah di github.com.',
    paid: 'Claude Code bisa mengerjakan langkahnya bersamamu.',
  },
  hw: {
    task: 'Terbitkan websitenya dan tambahkan link-nya di Proyek.',
    check: ['Bisa dibuka di ponsel', 'Ada catatan apa dan kenapa', 'Sudah dicoba masukan salah'],
    model: 'Timer belajar sudah online. Awalnya menerima menit minus; sudah diperbaiki. Diuji di ponsel lama dan laptop.',
  },
},
];
