// Unit 8, sesi 29-32: Agent. Satu cerita: Dewa, desainer, menyerahkan pekerjaan ke agent AI.
export default [
{
  t: 'Apa itu agent: siklusnya', f: 'agents', lab: 'agent',
  goal: 'Tahu bedanya agent dengan chat biasa.',
  cards: [
    { h: 'Tiga ratus berkas berantakan', p: [
      'Folder unduhan Dewa berisi tiga ratus berkas: mockup, invoice, meme. Dia minta chat AI menyortirnya. Jawabannya berupa saran: “Buat folder berdasarkan jenis…”',
      'Sarannya bagus, tapi berkas Dewa masih tiga ratus. Yang dia mau adalah dikerjakan, bukan dijelaskan.',
    ], next: 'AI macam apa yang bisa benar-benar mengerjakannya?' },
    { h: 'Agent itu bertindak', p: [
      'Agent adalah AI yang bisa memakai alat dan bereaksi pada hasilnya. Ia memilih tindakan, melakukannya, membaca hasil, lalu memutuskan langkah berikutnya.',
      'Caranya mirip kamu membetulkan layout: coba, lihat, sesuaikan, sampai terlihat pas. Itu yang membedakannya.',
    ], lab: 'Tekan tombol langkah berikutnya dan lihat bagaimana tiap hasil memicu keputusan selanjutnya.', next: 'Siapa yang sebenarnya menekan tombol untuk model?' },
    { h: 'Harness memegang alatnya', p: [
      'Model hanya menulis teks. Perangkat lunak di sekelilingnya, disebut harness, yang menjalankan alat, meminta izinmu, dan menjaga jalannya percakapan.',
      'Claude Code salah satunya. Anggap model itu desainernya, dan harness adalah studio beserta mesinnya. Tanpa itu, model hanya bisa bicara.',
    ], pic: true, next: 'Bagaimana ia tahu kapan berhenti?' },
    { h: 'Beri garis finis', p: [
      '“Sortir berkasku” tidak punya akhir yang jelas. “Setiap berkas ada di salah satu dari empat folder dan tidak ada yang dihapus” bisa dicek.',
      'Dia juga menambah batas: berhenti setelah dua puluh menit, dan tanya dulu sebelum membuang apa pun.',
      'Tanpa garis finis, ia bisa berhenti terlalu cepat atau melantur.',
    ], next: 'Apakah agent selalu pilihan lebih baik?' },
  ],
  pic: ['cycle', 'Putuskan', 'Pakai alat', 'Baca hasil', 'Selesai?'],
  slip: { p: [
    'Dewa menjalankan agent untuk menanyakan arti sebuah kode warna.',
    'Chat biasa menjawab dalam hitungan detik dan lebih murah. Agent untuk pekerjaan beberapa langkah yang saling bergantung.',
  ] },
  recap: [
    'Agent bertindak, membaca hasil, lalu memutuskan lagi.',
    'Harness menjalankan alat dan meminta izin.',
    'Beri garis finis yang bisa dicek, plus batas.',
  ],
  example: {
    q: 'Kamu ingin foto produk diganti namanya menurut warna. Tulis garis finisnya.',
    a: '“Semua foto bernama warna-nomor, tidak ada yang dihapus, dan daftar yang meragukan ditunjukkan ke saya.” Tiap bagian bisa dicek.',
  },
  q: [
    ['Beda dengan chat biasa, agent', 'bertindak dan bereaksi pada hasil', 'selalu model yang lebih besar', 'tidak pernah salah', 'Ia bertindak, membaca, lalu memutuskan.', 1],
    ['Harness adalah', 'perangkat lunak yang menjalankan alat model', 'daftar harga', 'jenis data latih', 'Ia menjalankan alat dan minta izin.', 2],
    ['Garis finis yang bisa dicek', 'semua berkas tersortir, tak ada dihapus', 'bikin bagus', 'kerja sampai terasa selesai', 'Bisa diverifikasi.', 3],
  ],
  real: {
    s: 'Kamu ingin folder berantakan dirapikan dan harus memutuskan seberapa banyak diserahkan.',
    steps: ['Jelaskan pekerjaannya.', 'Minta rencananya saja.', 'Tandai tindakan yang butuh persetujuanmu.'],
    prompt: 'Saya ingin menyerahkan pekerjaan ini: [tugas]. Sebelum melakukan apa pun, sebutkan dengan bahasa sederhana alat yang kamu butuhkan, langkahnya, cara tahu sudah selesai, dan tindakan mana yang akan kamu mintakan izin.',
    free: 'Chat AI gratis mana saja untuk rencananya.',
  },
  hw: {
    task: 'Tulis satu pekerjaan sebagai brief agent: tujuan, alat, garis finis, batas, persetujuan.',
    check: ['Garis finis yang bisa dicek', 'Ada batas waktu atau tindakan', 'Tindakan berisiko butuh izin'],
    model: 'Tujuan: cari 10 magang yang cocok. Alat: pencarian web. Selesai: 10 link aktif dengan tenggat. Batas: 20 menit. Tanya sebelum menghubungi siapa pun.',
  },
},
{
  t: 'Beri brief ke agent seperti ke rekan', f: 'agents',
  goal: 'Menulis brief yang tetap jalan walau kamu tidak ada.',
  cards: [
    { h: '“Carikan tempat acara”', p: [
      'Dewa minta agent mencari tempat lamaran sepupunya lalu pergi makan siang. Pulang-pulang ada sepuluh hotel mewah jauh di atas anggaran.',
      'Dia tidak pernah menyebut anggaran, tanggal, atau daerah. Ke freelancer pun kamu tidak akan memberi brief begitu.',
    ], next: 'Brief itu harus berisi apa?' },
    { h: 'Lima baris', p: [
      'Tujuan dan alasannya. Seperti apa kalau selesai. Apa yang boleh dipakai. Apa yang tidak boleh. Apa yang harus dilaporkan.',
      '“Alasan” itu penting. “Untuk lamaran keluarga yang santai” membuatnya melewati klub malam yang tidak terpikir untuk kamu larang.',
    ], pic: true, next: 'Dari mana ia mendapat bahan yang dibutuhkan?' },
    { h: 'Serahkan bahannya', p: [
      'Dewa menempel jumlah tamu, link peta, dan dua tempat yang sudah disukai keluarga.',
      'Agent yang harus menebak letak sesuatu menghabiskan tenaganya untuk menebak. Seperti memberi desainer file logonya, bukan bilang “kamu tahu kan logo kita”.',
    ], next: 'Kalau ia bilang “selesai”, bagaimana dia tahu?' },
    { h: 'Minta bukti', p: [
      'Dia minta daftar berisi harga, link, dan tanggal harga itu ditemukan, plus hal yang tidak bisa dipastikan.',
      '“Beres!” tidak membuktikan apa-apa. Link yang bisa dibuka baru bukti. Lalu dia cek dua atau tiga sendiri.',
    ], next: 'Ada satu bagian yang sering tertinggal.' },
  ],
  pic: ['stack', 'Lapor dengan bukti', 'Batasan', 'Arti selesai', 'Tujuan dan alasan'],
  slip: { p: [
    'Dewa menyebut apa yang harus dilakukan, tapi tidak apa yang tidak boleh.',
    'Agent yang terlalu rajin bisa mengirim email ke tempat acara atau mengisi formulir booking. “Jangan menghubungi atau memesan apa pun” cuma lima detik untuk ditulis.',
  ] },
  recap: [
    'Tujuan, selesai, boleh, dilarang, laporan.',
    'Berikan berkas dan contoh.',
    'Minta bukti dan cek sebagian.',
  ],
  example: {
    q: 'Perbaiki brief ini: “Riset printer dong.”',
    a: '“Cari 3 printer foto di bawah Rp3 juta untuk cetak karya A4. Pakai halaman toko. Jangan beli. Laporkan harga, link, tanggal cek, dan satu kekurangan masing-masing.”',
  },
  q: [
    ['Laporan paling kuat', '8 tempat, link dan harga terlampir', 'Semua lancar', 'Saya rasa harusnya jalan', 'Bisa dicek.', 3],
    ['“Jangan memesan apa pun” masuk ke', 'batasan', 'tujuan', 'laporan', 'Itu membatasi yang boleh dilakukan.', 1],
    ['Menjelaskan alasan membantu agent', 'memilih dengan bijak hal yang tak kamu daftar', 'melewati pengecekan', 'memakai lebih sedikit kata', 'Tahu alasannya, pilihannya lebih baik.', 1],
  ],
  real: {
    s: 'Kamu ingin riset pembelian dikerjakan sementara kamu mengerjakan hal lain.',
    steps: ['Tulis lima barisnya.', 'Jalankan.', 'Cek laporan terhadap arti “selesai”.'],
    prompt: 'Tujuan: [..] karena [..].\nSelesai artinya: [..].\nBoleh pakai: [..].\nJangan: [..].\nLaporkan: temuanmu, bukti tiap temuan, yang tidak bisa dikerjakan, dan tebakan yang kamu buat.',
    free: 'Chat AI dengan pencarian web.',
    paid: 'Claude Research atau Claude Code.',
  },
  hw: {
    task: 'Serahkan satu pekerjaan nyata dengan lima baris itu, lalu nilai hasilnya.',
    check: ['Lima baris tertulis', 'Buktinya dicek', 'Satu perbaikan pada brief'],
    model: 'Ketemu 8 tempat, bukan 10, dan ia mengatakannya. Dua harga sudah lama. Saya tambahkan: cantumkan tanggal tiap harga.',
  },
},
{
  t: 'Pola kerja tim: paralel, pipeline, dewan', f: 'agents', lab: 'team',
  goal: 'Memilih cara beberapa chat atau agent bekerja sama.',
  cards: [
    { h: 'Satu otak, kebanyakan tugas', p: [
      'Dewa meminta satu chat panjang meriset, menulis, lalu mengkritik proposal sponsor. Kritiknya lembut sekali: “Sudah bagus!”',
      'Wajar. Ia menilai PR-nya sendiri, sama seperti kamu susah mengoreksi poster sendiri di tengah malam. Terlalu dekat dengan karyanya sendiri.',
    ], next: 'Bagaimana kalau pekerjaannya dibagi?' },
    { h: 'Pembantu, berjajar atau berurutan', p: [
      'Agent utama bisa mengirim tugas sampingan ke pembantu, masing-masing berkepala segar, yang melapor balik dalam bentuk ringkasan.',
      'Paralel berarti bagian-bagian mandiri sekaligus, seperti tiga bab. Pipeline berarti tahap berurutan: riset, lalu draf, lalu review. Pilih sesuai isi kerjanya.',
    ], pic: true, next: 'Kalau pertanyaannya soal pertimbangan?' },
    { h: 'Minta pendapat dewan', p: [
      'Untuk pilihan sulit, beri beberapa pembantu pertanyaan yang sama, atau tiga peran berbeda, lalu bandingkan sendiri.',
      'Biayanya lebih besar, jadi simpan untuk keputusan yang penting. Perhatikan di mana pendapat mereka berbeda, karena di situ biasanya ada hal yang perlu dipikirkan lagi.',
    ], lab: 'Ganti-ganti polanya dan perhatikan kerja mana yang menunggu kerja lain.', next: 'Lalu bagaimana Dewa memperbaiki proposalnya?' },
    { h: 'Reviewer yang segar', p: [
      'Dia buka chat baru yang hanya melihat draf dan kriteria, tanpa riwayat.',
      'Chat itu menemukan angka anggaran yang tidak cocok saat dijumlahkan. Pembaca yang tidak melihat proses pembuatannya bisa melihat apa yang sudah tidak kamu lihat.',
    ], next: 'Membagi pekerjaan punya satu kecelakaan klasik.' },
  ],
  pic: ['vs', 'Pipeline', 'Riset|Lalu draf|Lalu review', 'Paralel', 'Bab 1|Bab 2|Bab 3'],
  slip: { p: [
    'Dua pembantu mengedit berkas proposal yang sama secara bersamaan.',
    'Yang satu menimpa yang lain. Beri masing-masing bagiannya, lalu gabungkan di akhir.',
  ] },
  recap: [
    'Paralel untuk bagian mandiri, pipeline untuk tahapan.',
    'Dewan untuk soal pertimbangan.',
    'Reviewer segar menangkap yang terlewat penulis.',
  ],
  example: {
    q: 'Caption untuk 3 kampanye terpisah. Pola apa?',
    a: 'Paralel: tidak ada yang bergantung satu sama lain. Beri tiap pembantu catatan brand-nya, lalu cek nadanya seragam di akhir.',
  },
  q: [
    ['Meringkas 30 laporan tak berkaitan cocok', 'kerja paralel', 'pipeline ketat', 'satu pesan raksasa', 'Bagiannya tidak saling bergantung.', 1],
    ['Pembantu terutama berguna karena', 'kerja sampingan tak membebani chat utama', 'menghapus semua pengecekan', 'gratis dipakai', 'Hanya ringkasan yang kembali.', 1],
    ['Reviewer yang hanya melihat draf', 'bisa melihat yang tak dilihat penulis', 'lebih tahu riwayatnya', 'selalu setuju', 'Ia tidak terikat dengan karyanya.', 3],
  ],
  real: {
    s: 'Sebuah dokumen butuh riset, penulisan, dan review yang tegas.',
    steps: ['Chat 1 mengumpulkan fakta.', 'Chat 2 menulis dari fakta itu.', 'Chat 3 mereview hanya dengan draf dan kriteria.'],
    prompt: 'Kamu tidak menulis ini dan tidak punya keterikatan dengannya. Review draf di bawah dengan kriteria ini: [kriteria]. Urutkan masalah dari yang terpenting, sebutkan kalimat tempatnya.\n\n[draf]',
    free: 'Beberapa chat gratis terpisah bisa jadi pembantu terpisah.',
  },
  hw: {
    task: 'Jalankan satu pipeline tiga tahap dengan chat baru sebagai reviewer.',
    check: ['Tiga tahap terpisah', 'Reviewer hanya melihat draf dan kriteria', 'Satu masalah ditemukan atau dipastikan tidak ada'],
    model: 'Riset, draf, review. Reviewer melihat angka di paragraf dua tidak punya sumber.',
  },
},
{
  t: 'Proyek: serahkan tugas nyata dengan pagar pengaman', f: 'agents',
  goal: 'Menyerahkan pekerjaan nyata dan tetap memegang kendali.',
  cards: [
    { h: 'Tugas mana dulu?', p: [
      'Dewa punya 140 foto acara yang harus dirapikan. Dia juga punya tagihan yang harus dibayar. Mana yang diberikan ke agent lebih dulu?',
      'Fotonya: berguna, terbatas, dan aman diulang, apalagi pakai salinan. Urusan uang dan hapus tetap di tangannya.',
    ], next: 'Langsung mulai saja?' },
    { h: 'Rencana dulu', p: [
      'Dia minta rencana sebelum ada tindakan. Rencananya bilang “kelompokkan berdasarkan wajah”. Dia ubah jadi “berdasarkan hari”.',
      'Mengoreksi rencana cukup satu kalimat. Mengoreksi 140 berkas yang sudah dipindah makan semalam. Ini sketsa sebelum karya final.',
    ], pic: true, next: 'Sudah selesai. Apakah setiap berkas dicek?' },
    { h: 'Cek dengan cerdik', p: [
      'Dia membuka tiga puluh secara acak dan semua foto yang ditandai meragukan.',
      'Dua tanggalnya salah karena jam kamera keliru. Dari ringkasan saja, itu tidak akan pernah ketahuan. Beberapa menit yang tepat sasaran lebih baik daripada berjam-jam mengecek semuanya.',
    ], next: 'Apa yang perlu disimpan dari pengalaman ini?' },
    { h: 'Tulis pelajarannya', p: [
      'Laporan pendek: brief-nya, apa yang diubah di rencana, hasilnya, pengecekannya, dan apa yang akan dibedakan lain kali.',
      'Lain kali dia menulis brief lebih baik dalam dua menit. Keterampilan itu terpakai di setiap tugas yang dia serahkan. Simpan di satu tempat.',
    ], next: 'Awal yang bagus bisa mengecoh.' },
  ],
  pic: ['flow', 'Brief', 'Rencana', 'Jalankan', 'Cek'],
  slip: { p: [
    'Lima foto pertama tersortir sempurna, jadi Dewa percaya semua 140.',
    'Kesalahan sering bersembunyi di yang tidak biasa. Cek sampel dari mana-mana dan semua yang berisiko.',
  ] },
  recap: [
    'Mulai dari tugas berguna, terbatas, dan bisa diulang.',
    'Setujui rencana sebelum ia bertindak.',
    'Cek sampel hasil, dan cek penuh yang berisiko.',
  ],
  example: {
    q: 'Rencana agent berisi “hapus foto duplikat”. Kamu bilang apa?',
    a: '“Jangan hapus. Pindahkan yang diduga duplikat ke folder review, dan buat daftarnya.” Keputusan tetap di kamu.',
  },
  q: [
    ['Tugas pertama yang bagus untuk diserahkan', 'menyortir salinan berkas', 'membayar tagihan', 'menghapus email lama', 'Salinan bisa dibuang kalau salah.', 0],
    ['Waktu termurah membetulkan kesalahan', 'di tahap rencana', 'setelah diserahkan', 'setelah dikirim ke orang lain', 'Belum ada yang dikerjakan.', 1],
    ['Tidak bisa mengecek semua. Jadi', 'ambil sampel, cek penuh yang berisiko', 'tidak usah cek', 'tanya agent apakah aman', 'Waktu dipakai di tempat salah paling mahal.', 2],
  ],
  real: {
    s: 'Tugas klub, kelas, atau toko yang menghabiskan semalam.',
    steps: ['Tulis brief-nya.', 'Setujui rencananya.', 'Cek dan catat yang salah.'],
    prompt: 'Sebelum mulai, beri rencanamu dalam langkah bernomor dan pertanyaan yang perlu saya jawab. Tunggu persetujuan saya. Selama bekerja, catat setiap tindakan yang kamu lakukan.',
    free: 'Chat AI yang bisa unggah berkas.',
    paid: 'Claude Code untuk mengolah berkas.',
  },
  hw: {
    task: 'Tulis laporannya: brief, perubahan rencana, hasil, pengecekan, dan yang akan diubah. Tambahkan di Proyek.',
    check: ['Rencana direview lebih dulu', 'Pengecekannya dijelaskan', 'Satu pelajaran'],
    model: 'Menyortir 140 salinan foto per hari. Cek 30 acak plus semua yang ragu. Dua tanggal salah karena jam kamera.',
  },
},
];
