// Unit 15, sesi 57-60: Rilis, biaya, dan pemantauan. Satu cerita: asisten alt-text buatan Nia, dari laptop ke pengguna sungguhan.
export default [
{
  t: 'Online-kan: server, kunci, dan Docker', f: 'building',
  goal: 'Membiarkan orang lain memakai aplikasimu tanpa memberikan dompetmu.',
  cards: [
    { h: '“Kirim linknya dong!”', p: [
      'Nia, seorang desainer, membuat asisten kecil yang menulis deskripsi gambar untuk website. Di laptopnya jalan. Temannya bilang, “Kirim linknya dong!”',
      'Link-nya belum ada. Laptopnya adalah seluruh aplikasinya. Kalau dipasang online sembarangan, orang asing bisa menghabiskan uangnya.',
      'Seperti membagikan berkas desain dengan akses edit padahal maksudmu hanya lihat.',
    ], next: 'Apa tepatnya yang harus tetap rahasia?' },
    { h: 'Simpan kuncinya di rumah', p: [
      'Untuk memakai model dari aplikasi, kamu butuh kode rahasia bernama API key. Siapa pun yang memegangnya bisa memakai model, dan kamu yang bayar.',
      'Jadi browser pengunjung tidak pernah mendapatkannya. Browser bicara ke server-mu, komputer yang menjalankan aplikasi. Server memegang kunci dan bicara ke model.',
      'Ingat loket percetakan. Pelanggan menyerahkan berkas, hanya karyawan yang menyentuh mesin.',
    ], pic: true, next: 'Kunci aman. Masih bisakah orang membuat tagihan membengkak?' },
    { h: 'Pasang batas pengeluaran', p: [
      'Bisa. Satu pengunjung bisa menekan tombol seribu kali, atau menempel satu buku.',
      'Nia memasang tiga batas: jumlah permintaan maksimum per orang, panjang ketikan maksimum, dan batas belanja bulanan di Console, website pengaturan tempat kunci berada.',
      'Masing-masing cuma beberapa menit, dan masing-masing membuatnya bisa tidur.',
    ], next: 'Lalu aplikasinya jalan di mana?' },
    { h: 'Bungkus supaya jalan di mana saja', p: [
      'Layanan hosting gratis bisa menjalankan aplikasi kecil langsung dari berkasmu. Sebagian tim memakai Docker, yang membungkus aplikasi bersama semua kebutuhannya supaya perilakunya sama di komputer mana pun.',
      'Seperti mengirim desain lengkap dengan font-nya, jadi tidak bergeser di komputer lain. Kata ini sering muncul di lowongan. Kamu bisa minta AI menulis berkas Docker-nya.',
    ], next: 'Kesalahan termahal justru yang paling sederhana.' },
  ],
  pic: ['flow', 'Browser', 'Server-mu', 'Model', 'Balasan'],
  slip: { p: [
    'Nia memasang aplikasi online tanpa batas, “cuma buat teman”.',
    'Link itu beredar. Halaman terbuka tanpa batas membiarkan siapa saja memakai uangmu saat kamu tidur. Pasang batas sebelum membagikan, bukan setelah kaget pertama.',
  ] },
  recap: [
    'Kunci rahasia tinggal di server-mu.',
    'Batasi permintaan, panjang teks, dan belanja bulanan.',
    'Hosting atau Docker membuat aplikasi jalan sama untuk semua.',
  ],
  example: {
    q: 'Temanmu bilang, “Taruh saja kuncinya di halaman web, lebih gampang.” Apa jawabmu?',
    a: 'Siapa pun bisa membuka kode halaman web dan menyalinnya, lalu memakai akunmu. Kunci tinggal di server, dan halaman hanya bicara ke server.',
  },
  q: [
    ['Model sebaiknya dipanggil dari', 'server-mu', 'browser pengunjung, pakai kuncimu', 'berkas teks publik', 'Di sana kuncinya tetap rahasia.', 1],
    ['Untuk membatasi penyalahgunaan', 'batasi permintaan dan panjang teks', 'ganti warna tombol', 'pakai alamat web lebih panjang', 'Batas mencegah tagihan membesar.', 2],
    ['Docker terutama untuk', 'membuat aplikasi jalan sama di mana saja', 'menulis prompt lebih bagus', 'merancang logo', 'Ia membungkus kebutuhan aplikasi.', 3],
  ],
  real: {
    s: 'Kamu punya ide kecil yang ingin dicoba teman.',
    steps: ['Jelaskan aplikasinya dan siapa pemakainya.', 'Minta AI mendaftar apa yang bisa makan biaya atau bocor.', 'Tulis tiga batasmu sebelum apa pun online.'],
    prompt: 'Saya desainer, bukan programmer. Saya ingin memasang aplikasi AI kecil ini online untuk teman: [jelaskan]. Jelaskan dengan bahasa sehari-hari apa yang harus rahasia, batas apa yang perlu, dan cara gratis paling sederhana untuk hosting. Lalu tuntun saya satu langkah setiap kali.',
    free: 'Streamlit Community Cloud dan Hugging Face Spaces punya paket gratis.',
    paid: 'Kredit API untuk memanggil model.',
  },
  hw: {
    task: 'Tulis lembar aman-rilis: di mana kunci disimpan dan tiga batasmu. Kalau sudah siap, sekalian deploy.',
    check: ['Kunci tidak ada di tempat publik', 'Minimal dua batas dengan angka', 'Kamu menulis cara mengetahui penyalahgunaan'],
    model: 'Kunci di pengaturan rahasia hosting. 10 permintaan per orang, 2.000 karakter, $5 sebulan. Halaman pemakaian dicek tiap Senin.',
  },
},
{
  t: 'Biaya dan kecepatan: caching, batch, effort', f: 'building',
  goal: 'Lebih hemat dan lebih cepat tanpa mengorbankan mutu.',
  cards: [
    { h: 'Tagihannya datang', p: [
      'Asisten Nia sekarang membaca panduan gaya 30 halaman sebelum setiap deskripsi, supaya nadanya cocok.',
      'Lalu dia lihat tagihannya. Model membaca 30 halaman yang sama berulang-ulang, dan dia bayar tiap kali.',
      'Seperti mencetak ulang seluruh buku brand untuk setiap pesanan kartu nama.',
    ], next: 'Bisakah model mengingat yang tidak berubah?' },
    { h: 'Caching: membaca ulang lebih murah', p: [
      'Caching menyimpan bagian awal yang tidak berubah. Membacanya lagi dari cache cuma sebagian kecil dari harga biasa.',
      'Urutannya penting. Taruh yang tidak pernah berubah di depan, misalnya panduan gaya, dan yang berubah di belakang, misalnya gambar baru.',
    ], pic: true, next: 'Ada pekerjaan yang tidak mendesak. Ada diskon kalau menunggu?' },
    { h: 'Batch: lebih murah kalau bisa menunggu', p: [
      'Nia punya 2.000 gambar produk lama untuk dideskripsikan. Tidak ada yang butuh semenit lagi.',
      'Mengirimnya sebagai batch, tumpukan besar yang diproses saat ada ruang, harganya separuh. Seperti memilih cetak yang lebih lambat tapi murah.',
    ], next: 'Kalau ada orang yang menunggu di depan layar?' },
    { h: 'Effort dan streaming', p: [
      'Effort mengatur seberapa keras model berpikir. Deskripsi pendek butuh sedikit, jadi effort rendah lebih cepat dan murah.',
      'Streaming menampilkan kata selagi ditulis. Total waktunya sama, tapi menunggu terasa jauh lebih singkat, seperti melihat sketsa muncul goresan demi goresan.',
      'Ubah satu per satu dan cek mutunya dengan eval-mu.',
    ], next: 'Satu baris kecil bisa menghapus semua penghematan.' },
  ],
  pic: ['stack', 'Pertanyaan yang berubah', 'Panduan gaya tersimpan', 'Instruksi tersimpan'],
  slip: { p: [
    'Nia menambah “Sekarang jam 10.42” di bagian atas instruksinya.',
    'Cache mencocokkan teks dari awal. Jam itu selalu berubah, jadi semua setelahnya tidak bisa dipakai ulang. Taruh detail yang berubah di akhir.',
  ] },
  recap: [
    'Caching membuat bagian awal yang panjang dan tetap jadi murah dibaca ulang.',
    'Batch separuh harga untuk pekerjaan yang bisa menunggu.',
    'Effort rendah dan streaming membantu tugas ringan dan langsung.',
  ],
  example: {
    q: 'Kamu mengirim panduan brand yang panjang, tanggal hari ini, dan pertanyaan baru. Urutannya?',
    a: 'Panduan dulu, karena tidak pernah berubah. Lalu tanggal dan pertanyaan di akhir. Bagian tersimpan bisa dipakai ulang tiap kali.',
  },
  q: [
    ['Untuk caching, taruh di depan', 'bagian yang tidak pernah berubah', 'jam sekarang', 'pertanyaan terbaru', 'Cache mencocokkan dari awal.', 1],
    ['Mendeskripsikan 2.000 gambar semalaman cocok pakai', 'opsi batch', 'streaming', 'jendela chat', 'Separuh harga dan bisa menunggu.', 2],
    ['Streaming terutama', 'membuat menunggu terasa singkat', 'memotong harga separuh', 'memperbaiki fakta', 'Kata muncul selagi ditulis.', 3],
  ],
  real: {
    s: 'Aplikasimu mengirim dokumen panjang di setiap pertanyaan.',
    steps: ['Tanyakan berapa teks yang dikirim tiap kali.', 'Perkirakan biaya dengan dan tanpa caching.', 'Coba di dua pertanyaan dan bandingkan angkanya.'],
    prompt: 'Aplikasi saya mengirim sekitar [angka] halaman instruksi di setiap pertanyaan, dan sekitar [angka] pertanyaan sebulan. Dengan bahasa sederhana, perkirakan penghematan dari caching dan batch. Tunjukkan hitungannya langkah demi langkah dan sebutkan angka mana yang harus saya cek di halaman harga resmi.',
    free: 'Hitung sendiri dari harga resmi. Tidak perlu memanggil API.',
    paid: 'Beberapa sen kredit sudah menunjukkan bedanya.',
    code: 'response = client.messages.create(\n    model="claude-sonnet-5-6",\n    max_tokens=2000,\n    cache_control={"type": "ephemeral"},\n    system=HANDBOOK,  # long and unchanged\n    messages=[{"role": "user", "content": question}],\n)\nprint(response.usage.cache_creation_input_tokens,\n      response.usage.cache_read_input_tokens)',
    codeNote: 'Baris cache_control menyalakan caching. Dua angka terakhir menunjukkan berapa yang disimpan ke cache dan berapa yang dipakai ulang.',
  },
  hw: {
    task: 'Buat tabel biaya sebelum dan sesudah untuk satu aplikasi, nyata atau bayangan.',
    check: ['Banyaknya teks masukan disebutkan', 'Satu penghematan diterapkan atau dihitung', 'Kamu menyebut cara mengecek mutu'],
    model: 'Sebelum: sekitar 30.000 token panduan dibaca harga penuh tiap kali. Sesudah: panduan dipakai ulang dari cache. Mutu: 10 kasus eval yang sama.',
  },
},
{
  t: 'Log, pemantauan, dan kegagalan', f: 'building',
  goal: 'Tahu apa yang dikerjakan aplikasimu dan gagal dengan sopan.',
  cards: [
    { h: '“Tadi tidak muncul apa-apa”', p: [
      'Teman Nia mengirim pesan: “Aku klik, tidak terjadi apa-apa.” Kapan? Gambar yang mana? Nia tidak tahu.',
      'Tanpa catatan, setiap bug jadi cerita misteri tanpa petunjuk. Kamu pasti pernah dapat klien yang bilang “kok jelek” tanpa screenshot.',
    ], next: 'Apa yang perlu dicatat?' },
    { h: 'Buat buku harian kecil', p: [
      'Log adalah buku harian yang ditulis aplikasi sendiri. Untuk tiap permintaan: waktu, model, seberapa banyak teks, berapa lama, dan kenapa balasannya berhenti.',
      'Hal pribadi tidak dicatat atau disamarkan. Buku harian berisi rahasia orang malah jadi masalah baru.',
    ], pic: true, next: 'Lalu biasanya rusaknya seperti apa?' },
    { h: 'Siapkan diri untuk gagal yang biasa', p: [
      'Layanan bisa sibuk, permintaanmu bisa terlalu banyak, atau koneksi habis waktu. Balasan juga bisa terpotong karena kepanjangan, atau model menolak.',
      'Balasan membawa “stop reason” yang menyebut penyebabnya. Nia menampilkan pesan ramah, dan saat sibuk menunggu lalu mencoba lagi beberapa kali.',
    ], next: 'Bagaimana dia tahu ada masalah sebelum temannya?' },
    { h: 'Lihat polanya', p: [
      'Seminggu sekali dia melihat tiga angka: biaya per hari, berapa permintaan gagal, dan nilai eval-nya.',
      'Kenaikan pelan di salah satunya lebih mudah ditangani lebih awal. Ada alat gratis untuk grafik, tapi spreadsheet sudah cukup untuk awal.',
    ], next: 'Satu kebiasaan menyembunyikan masalah sepenuhnya.' },
  ],
  pic: ['flow', 'Permintaan', 'Log', 'Cek mingguan', 'Perbaiki'],
  slip: { p: [
    'Nia menampilkan teks apa pun yang kembali tanpa mengecek kenapa berhenti.',
    'Deskripsi yang terpotong jadi terlihat selesai. Baca stop reason dulu, dan beri tahu pengguna kalau jawabannya belum lengkap.',
  ] },
  recap: [
    'Catat waktu, ukuran, kecepatan, dan kenapa balasan berhenti.',
    'Siapkan untuk sibuk, kepanjangan, dan ditolak.',
    'Lihat biaya, error, dan mutu secara rutin.',
  ],
  example: {
    q: 'Deskripsi kadang berhenti di tengah kalimat. Kamu lihat di mana?',
    a: 'Di stop reason pada log. Kalau tertulis batas panjang tercapai, naikkan sedikit batasnya atau minta deskripsi lebih pendek, dan beri tahu pengguna saat terjadi.',
  },
  q: [
    ['Balasan yang berhenti di batas panjang itu', 'terpotong', 'sempurna', 'masalah kunci', 'Beri tahu pengguna belum lengkap.', 2],
    ['Saat layanan sibuk, aplikasi yang baik', 'menunggu lalu mencoba beberapa kali', 'mencoba tanpa henti', 'menampilkan error mentah', 'Menunggu memberi waktu pulih.', 2],
    ['Di dalam log sebaiknya', 'samarkan data pribadi', 'simpan kunci rahasia', 'simpan semua selamanya', 'Log bisa bocor.', 1],
  ],
  real: {
    s: 'Teman bilang aplikasimu kemarin “tidak melakukan apa-apa”.',
    steps: ['Daftar apa yang ingin kamu tahu.', 'Minta AI menambah satu baris log dan pesan ramah.', 'Sengaja buat dua kegagalan lalu baca log-nya.'],
    prompt: 'Saya bukan programmer. Aplikasi saya memanggil model AI. Tambahkan log sederhana (waktu, model, ukuran, durasi, alasan berhenti) tanpa menyimpan teks pribadi, dan pesan ramah untuk layanan sibuk, waktu habis, terpotong, dan ditolak. Lalu jelaskan cara saya menguji masing-masing.\n\n[kode atau deskripsi]',
    free: 'Spreadsheet atau log gratis bawaan hosting.',
  },
  hw: {
    task: 'Tulis apa yang akan dicatat aplikasimu dan apa yang dilihat pengguna untuk dua kegagalan. Uji kalau sudah ada aplikasinya.',
    check: ['Tidak ada rahasia di log', 'Dua kegagalan beserta pesannya', 'Ada rencana cek mingguan'],
    model: 'Log: waktu, model, panjang, detik, stop reason. Terpotong: “Deskripsinya dipersingkat, coba lagi.” Tanpa internet: “Cek koneksimu.”',
  },
},
{
  t: 'Proyek: deploy aplikasimu', f: 'building',
  goal: 'Menaruh satu proyek di depan orang sungguhan, dengan aman.',
  cards: [
    { h: 'Lima orang sungguhan', p: [
      'Nia siap membagikan ke lima orang. Perutnya agak mulas. Itu wajar sebelum rilis apa pun.',
      'Checklist menenangkannya: eval lulus, batas terpasang, kegagalan ditangani, log menyala, batas belanja diatur, dan catatan singkat soal privasi.',
    ], next: 'Apa yang perlu diberi tahu ke lima orang itu?' },
    { h: 'Atur harapan', p: [
      'Dia menulis tiga baris di layar pertama: apa fungsinya, apa yang kadang salah, dan apa yang terjadi dengan ketikanmu.',
      '“Kadang salah membaca teks kecil di gambar” mencegah banyak kekecewaan. Label jujur membangun kepercayaan, seperti proof yang dicap “belum final”.',
    ], next: 'Bagaimana dia tahu saat gagal?' },
    { h: 'Permudah memberi masukan', p: [
      'Tombol jempol ke bawah dengan satu kotak pendek sudah cukup. Setelah tiga hari dia juga minta tiap orang menunjukkan percobaan terakhirnya.',
      'Setiap keluhan yang disertai contoh nyata dimasukkan jadi test case baru, sama seperti daftar uji di pelajaran eval, supaya kesalahan yang sama tidak lolos dua kali.',
    ], pic: true, next: 'Lalu setelah minggu pertama?' },
    { h: 'Perbaiki satu, lalu ceritakan', p: [
      'Dua pengguna tidak tahu aplikasi ini cuma untuk foto produk. Nia menambahkannya ke layar pertama.',
      'Dia mencatat link, masukan, dan perbaikannya. Itu cerita portofolio: dibuat, dirilis, didengar, diperbaiki. Satu perbaikan nyata lebih meyakinkan daripada sepuluh rencana.',
    ], next: 'Jebakan terakhir adalah diam.' },
  ],
  pic: ['flow', 'Checklist', 'Bagikan', 'Masukan', 'Perbaiki'],
  slip: { p: [
    'Nia merilis lalu menunggu. Tidak ada yang protes, jadi dia anggap aman.',
    'Kebanyakan orang hanya berhenti memakai sesuatu yang gagal. Tanyai mereka, dan sediakan cara mudah untuk melapor.',
  ] },
  recap: [
    'Jalankan checklist sebelum ada yang memakai.',
    'Sebutkan fungsinya, kelemahannya, dan nasib ketikan mereka.',
    'Minta masukan dan perbaiki satu per satu.',
  ],
  example: {
    q: 'Penguji mengetik nomor telepon kliennya ke aplikasimu. Layar pertama seharusnya bilang apa?',
    a: 'Bahwa ketikan mereka dikirim ke layanan AI, dan jangan masukkan data pribadi atau klien. Lebih baik lagi, buat agar data itu tidak dibutuhkan.',
  },
  q: [
    ['Catatan privasi harus menyebut', 'nasib ketikan pengguna', 'model favoritmu', 'lama kamu belajar', 'Orang perlu itu untuk memutuskan.', 1],
    ['Keluhan yang disertai contoh sebaiknya jadi', 'test case baru', 'pesan yang dihapus', 'iklan', 'Kegagalan yang sama tertangkap nanti.', 2],
    ['Sebelum rilis, atur', 'batas belanja', 'anggaran tanpa batas', 'password di halaman', 'Membatasi biaya sebuah kesalahan.', 0],
  ],
  real: {
    s: 'Lima orang akan mencoba proyekmu minggu ini.',
    steps: ['Jalankan checklist bersama AI.', 'Undang mereka dan amati satu orang memakainya.', 'Setelah tiga hari, perbaiki masalah terbesar.'],
    prompt: 'Buat checklist rilis untuk aplikasi ini: [jelaskan]. Sebutkan hal paling berbahaya yang bisa terjadi, cara saya mengetahuinya, dan catatan tiga baris untuk layar pertama dengan bahasa sederhana.',
    free: 'Paket hosting gratis, atau bagikan prototipe yang dibuat di chat.',
    paid: 'Kredit API.',
  },
  hw: {
    task: 'Bagikan proyekmu ke tiga orang, catat satu perbaikan, dan tambahkan link-nya di Proyek.',
    check: ['Ada link atau demo', 'Masukan dari tiga orang', 'Satu perbaikan berasal dari mereka'],
    model: 'Tiga teman kelas mencoba. Dua tidak tahu ini hanya untuk foto produk, jadi kalimat itu saya tambahkan di layar pertama.',
  },
},
];
