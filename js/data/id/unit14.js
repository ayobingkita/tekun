// Unit 14, sesi 53-56: Agent dan MCP. Satu cerita: Sari, desainer, dan asisten booking studio fotonya.
export default [
{
  t: 'Merancang alat yang mudah dipakai agent', f: 'agents',
  goal: 'Menjelaskan alat sejelas mungkin supaya AI memilih yang benar.',
  cards: [
    { h: 'Salah buka laci', p: [
      'Sari memotret produk di studio kecil. Dia membiarkan agent AI membalas pesan booking. Agent itu punya dua alat: satu bernama “data”, satu lagi “info”.',
      'Pelanggan minta jadwal kosong hari Jumat. Agent malah membuka daftar harga, minta maaf, lalu mencoba lagi.',
      'Agent-nya tidak bodoh. Bayangkan anak magang baru menghadapi dua laci yang sama-sama berlabel “barang”. Dia juga akan menebak.',
    ], next: 'Lalu label yang baik harus berbunyi apa?' },
    { h: 'Beri label untuk orang baru', p: [
      'Alat (tool) adalah satu tindakan yang kamu izinkan dilakukan AI, misalnya “lihat jadwal kosong”. AI tidak melihat isinya. Ia hanya membaca nama, deskripsi, dan apa yang harus diisi.',
      'Sari mengganti namanya jadi list_free_slots dan menulis: “Menampilkan jam studio yang kosong untuk satu tanggal. Pakai saat pelanggan bertanya kapan bisa datang.” Sekarang pilihannya jelas.',
      'Sama seperti memberi nama layer supaya rekanmu bisa menemukannya.',
    ], pic: true, next: 'Alat yang benar sekarang terbuka. Apa yang sebaiknya ia kembalikan?' },
    { h: 'Kembalikan yang berguna saja', p: [
      'Versi pertamanya mengembalikan seluruh kalender, lima tahun. Agent harus mencari jarum di tumpukan jerami, dan semua baris itu memenuhi ruang ingatannya.',
      'Dia mengubahnya supaya hanya mengembalikan jam kosong di hari itu, beberapa baris pendek.',
      'Pikirkan mood board. Sepuluh gambar pilihan membantu klien. Folder berisi empat ribu gambar tidak.',
    ], next: 'Dan kalau ada yang salah?' },
    { h: 'Biarkan kesalahan menjelaskan dirinya', p: [
      'Agent mengirim tanggal sebagai “Jumat depan”. Alat tidak bisa membacanya dan menjawab “Error 1”. Agent tidak punya petunjuk, jadi mencoba hal yang sama lagi.',
      'Sari mengubah pesannya: “Tanggal harus seperti 2027-01-15.” Di percobaan berikutnya, agent membetulkannya sendiri.',
      'Error yang baik menyebut apa yang salah dan apa yang seharusnya dikirim. Seperti catatan ramah, bukan pintu yang dibanting.',
    ], next: 'Ada jalan pintas yang tampak pintar tapi berisiko.' },
  ],
  pic: ['flow', 'Nama jelas', 'Isian sedikit', 'Hasil ringkas', 'Error membantu'],
  slip: { p: [
    'Supaya cepat, Sari tergoda memberi agent satu alat yang bisa melakukan apa saja pada berkas booking-nya.',
    'Satu pesan yang membingungkan bisa menghapus semua booking. Alat kecil dengan satu tugas membatasi seberapa jauh satu kesalahan merusak.',
  ] },
  recap: [
    'AI memilih alat dari nama, deskripsi, dan isiannya.',
    'Kembalikan hasil yang pendek dan relevan.',
    'Error harus menjelaskan cara memperbaikinya.',
  ],
  example: {
    q: 'Sari punya “get_booking” dan “find_booking”, dan agent terus tertukar. Apa yang kamu ubah?',
    a: 'Kalau tugasnya sama, hapus satu. Kalau beda, tunjukkan bedanya di nama dan deskripsi, misalnya find_booking_by_phone dan get_booking_by_number, lalu tulis kapan masing-masing dipakai.',
  },
  q: [
    ['Alat paling aman untuk cek pesanan adalah', 'get_order_status', 'run_any_command', 'do_anything', 'Alat yang sempit membatasi apa yang bisa salah.', 1],
    ['Alat pencarian mengembalikan 5.000 baris. Sebaiknya', 'beri beberapa teratas dan filter', 'minta AI membaca lebih cepat', 'hapus deskripsinya', 'Hasil panjang mendesak keluar hal lain.', 2],
    ['Error yang membantu menyebutkan', 'apa yang salah dan harus dikirim apa', 'hanya kode angka', 'tidak ada apa-apa', 'Dengan begitu agent bisa membetulkan sendiri.', 3],
  ],
  real: {
    s: 'Jelaskan tiga alat untuk pekerjaan yang kamu kenal, lalu cek apakah AI bisa membedakannya.',
    steps: ['Pilih layanan: salon, kelas, atau booking freelance-mu.', 'Tulis nama dan dua kalimat untuk tiga alat.', 'Tempel prompt-nya bersama sepuluh pesan pelanggan.'],
    prompt: 'Saya bukan programmer. Ini deskripsi alat yang bisa dipakai AI: [tempel]. Untuk tiap pesan pelanggan di bawah, alat mana yang kamu pakai, dan apa isinya? Katakan dengan bahasa sehari-hari di bagian mana deskripsinya membuatmu ragu.\n\n[10 pesan]',
    free: 'Chat AI gratis mana saja.',
  },
  hw: {
    task: 'Tulis tiga kartu alat untuk layanan nyata: nama, kapan dipakai, apa yang diisi, dan pesan error-nya.',
    check: ['Tiap alat punya satu tugas', 'Tiap alat menyebut kapan dipakai', 'Tiap error menjelaskan perbaikannya'],
    model: 'find_booking(phone), list_free_slots(date), request_booking(slot, name). Yang terakhir hanya membuat permintaan yang dikonfirmasi orang.',
  },
},
{
  t: 'Membuat MCP server', f: 'building',
  goal: 'Memberi asisten AI-mu satu alat yang kamu minta, dibuat dengan bantuan AI.',
  cards: [
    { h: 'Salin, tempel, ulangi', p: [
      'Setiap pagi Sari membuka berkas tugasnya, menyalinnya, menempel ke Claude, lalu bertanya mana yang mendesak. Setiap pagi.',
      'Dia berharap Claude bisa melihatnya sendiri. Ada cara standar untuk mengizinkan itu, namanya MCP.',
      'Ingat USB. Satu bentuk colokan, dan alat apa pun cocok di komputer mana pun. MCP melakukan itu untuk AI dan alat-alatmu.',
    ], next: 'Apa dua ujung colokan itu?' },
    { h: 'Server dan client', p: [
      'Program kecil yang menyediakan alat disebut MCP server. Aplikasi yang memakainya, misalnya Claude, disebut client.',
      'Kamu tidak butuh komputer besar. Server milik Sari cuma berkas pendek di laptopnya, dengan satu tugas: membaca daftar tugas dan menyerahkannya.',
    ], pic: true, next: 'Apakah Sari harus menulis berkas itu sendiri?' },
    { h: 'Biarkan AI yang menulis', p: [
      'Tidak perlu. Dia bilang ke Claude dengan bahasa biasa: “Buat MCP server yang menampilkan tugas saya yang belum selesai dari tasks.txt. Hanya boleh membaca.”',
      'Claude menulis berkasnya beserta langkah pemasangan. Bagian Sari adalah mencobanya: tanya “apa yang tersisa hari ini?” lalu bandingkan dengan daftar aslinya.',
      'Desainer juga begitu saat memberi brief ke developer, lalu mengetes hasilnya.',
    ], next: 'Ada dua aturan aman sebelum menjalankannya.' },
    { h: 'Baca dulu, dan jangan berisik', p: [
      'Pertama, mulai dari alat yang hanya membaca. Alat baca tidak bisa menghapus pekerjaanmu selagi kamu masih mengenal perilakunya.',
      'Kedua, server di komputermu berbicara ke Claude lewat keluaran teks biasanya. Kalau kodenya mencetak pesan tambahan di sana, percakapannya rusak. Minta AI menulis catatan ke log saja.',
      'Anggap apa pun yang masuk ke alatmu bisa saja keliru.',
    ], next: 'Ini kesalahan yang benar-benar merusak.' },
  ],
  pic: ['flow', 'Asisten', 'MCP', 'Server-mu', 'Datamu'],
  slip: { p: [
    'Sari terlalu semangat, jadi menambah “hapus tugas” dan “ubah tugas” sebelum memastikan baca sudah jalan.',
    'Alat hapus yang setengah diuji adalah cara daftar tugas lenyap. Pastikan baca sudah andal, baru tambah tindakan yang mengubah, satu per satu, dengan persetujuanmu.',
  ] },
  recap: [
    'MCP adalah colokan standar antara aplikasi AI dan alatmu.',
    'Kamu bisa minta AI menulis server-nya, lalu mengujinya sendiri.',
    'Mulai dengan satu alat yang hanya membaca.',
  ],
  example: {
    q: 'Sari bertanya “apa yang tersisa hari ini?” dan Claude bilang tidak melihat tugas apa pun. Apa yang kamu cek dulu?',
    a: 'Cek apakah server sudah tersambung di aplikasi, dan apakah tasks.txt ada di tempat yang dicari program. Lalu tempel pesan error ke AI dan minta dijelaskan dengan bahasa sederhana. Kamu tidak perlu membaca kode untuk melaporkan apa yang kamu lihat.',
  },
  q: [
    ['MCP pada dasarnya adalah', 'colokan standar untuk alat AI', 'model jenis baru', 'aplikasi desain', 'Asisten apa pun yang cocok bisa memakai alatmu.', 0],
    ['AI tahu fungsi alatmu dari', 'nama, deskripsi, dan isiannya', 'warna laptopmu', 'nama foldernya', 'Itulah yang diperlihatkan kepadanya.', 1],
    ['Alat pertamamu sebaiknya', 'hanya membaca', 'menghapus berkas lama', 'mengirim email', 'Membaca tidak bisa merusak apa pun.', 3],
  ],
  real: {
    s: 'Kamu ingin asistenmu bisa melihat daftar tugasmu.',
    steps: ['Buat berkas tasks.txt berisi beberapa tugas.', 'Tempel prompt dan ikuti langkah yang diberikan AI.', 'Tanya “apa yang tersisa hari ini?” lalu cocokkan dengan berkas.'],
    prompt: 'Saya desainer, bukan programmer. Bantu saya membuat MCP server kecil di komputer saya dengan satu alat yang hanya membaca, untuk menampilkan tugas yang belum selesai dari tasks.txt. Beri satu langkah setiap kali, sebutkan apa yang seharusnya saya lihat, dan tunggu saya sebelum lanjut.',
    free: 'Perangkat MCP gratis. Aplikasi apa pun yang mendukung MCP dan punya paket gratis bisa dipakai mengetes.',
    paid: 'Claude Code.',
    code: 'from mcp.server import MCPServer\n\nmcp = MCPServer("tasks")\n\n@mcp.tool()\ndef open_tasks() -> str:\n    """List the tasks I have not finished, one per line."""\n    with open("tasks.txt", encoding="utf-8") as f:\n        return f.read() or "No open tasks."\n\nif __name__ == "__main__":\n    mcp.run(transport="stdio")',
    codeNote: 'Nama alat, kalimat di dalam tanda kutip tiga, dan baris di atas fungsi adalah semua yang diketahui AI tentang alat ini. Di Claude Code kamu menyambungkannya dengan: claude mcp add tasks -- uv run server.py',
  },
  hw: {
    task: 'Jalankan satu alat baca bersama asistenmu, atau, tanpa memasang apa pun, tulis brief lengkap untuk membuatnya.',
    check: ['Satu tugas, dijelaskan dengan jelas', 'Hanya membaca', 'Kamu menulis cara mengujinya'],
    model: 'Brief: tampilkan tugas belum selesai dari tasks.txt, hanya baca. Uji: tanya “apa yang tersisa hari ini” lalu bandingkan baris demi baris.',
  },
},
{
  t: 'Tugas panjang: context, memory, dan subagent', f: 'agents',
  goal: 'Membantu agent tetap di jalur selama pekerjaan panjang.',
  cards: [
    { h: 'Di tengah jalan, lupa', p: [
      'Sari meminta agent menulis caption untuk 200 foto produk. Lima puluh pertama bagus. Sekitar foto ke-130, ia mulai memakai gaya bahasa yang sudah dilarang sejak awal.',
      'Kamu pasti pernah: setelah seharian revisi, masukan pertama terlupakan.',
      'Agent juga punya batas. Apa yang bisa dilihatnya sekaligus disebut context, dan itu bisa penuh.',
    ], next: 'Apa yang terjadi saat penuh?' },
    { h: 'Ringkasan membuang detail', p: [
      'Sebagian alat membersihkan hasil lama. Ada juga yang memadatkan percakapan sebelumnya jadi ringkasan pendek, disebut compaction.',
      'Ringkasan menyimpan intinya dan membuang hal kecil. “Jangan pakai tanda seru” persis jenis hal kecil yang hilang.',
    ], next: 'Jadi aturan penting sebaiknya disimpan di mana?' },
    { h: 'Tulis di luar kepalanya', p: [
      'Sari meminta agent menjaga berkas progress.md: tujuan, aturan, dan daftar centang foto, diperbarui setelah setiap foto.',
      'Sekarang chat baru pun bisa membaca berkas itu dan lanjut dari foto ke-131 dengan gaya yang sama.',
      'Seperti brief proyek yang ditempel di dinding. Tidak perlu diingat siapa pun, karena semua bisa membacanya.',
    ], pic: true, next: 'Ada pekerjaan sampingan yang berisik. Siapa yang mengerjakan?' },
    { h: 'Serahkan ke asisten kecil', p: [
      'Untuk memeriksa ukuran 200 berkas, agent bisa memanggil pembantu, disebut subagent, yang menggali lalu melapor hasilnya saja.',
      'Pembantu itu mulai dengan kepala kosong. Ia tidak melihat percakapanmu, jadi instruksinya harus lengkap, seperti brief untuk freelancer yang baru gabung hari ini.',
    ], next: 'Satu anggapan ini penyebab sebagian besar masalah tugas panjang.' },
  ],
  pic: ['flow', 'Kerja', 'Simpan catatan', 'Bersihkan context', 'Lanjutkan'],
  slip: { p: [
    'Sari menyebut aturan sekali di pesan pertama, lalu percaya itu akan diingat berjam-jam.',
    'Setelah diringkas, bisa hilang. Taruh aturan tetap di instruksi atau di berkas yang dibaca ulang agent.',
  ] },
  recap: [
    'Yang bisa dilihat AI sekaligus itu terbatas.',
    'Simpan aturan dan kemajuan di berkas.',
    'Pembantu butuh brief yang lengkap.',
  ],
  example: {
    q: 'Agent berhenti di foto ke-80 karena laptop tidur. Bagaimana agar 80 pertama tidak diulang?',
    a: 'Simpan daftar centang di berkas dan perbarui setiap selesai satu foto. Lalu bilang ke chat baru: “Baca progress.md dan lanjutkan yang belum dicentang.”',
  },
  q: [
    ['Kemajuan bertahan di chat baru kalau', 'disimpan di berkas', 'hanya di kepala AI', 'diucapkan keras-keras', 'Berkasnya masih bisa dibaca.', 2],
    ['Compaction artinya', 'meringkas riwayat sebelumnya', 'membeli ruang tambahan', 'menghapus proyek', 'Memberi ruang dan menyimpan intinya.', 1],
    ['Pembantu butuh brief lengkap karena', 'tidak melihat chat-mu', 'selalu lebih lemah', 'tidak bisa pakai alat', 'Ia mulai dari nol.', 3],
  ],
  real: {
    s: 'Pekerjaan berisi banyak item selalu melenceng di tengah.',
    steps: ['Tulis tujuan dan aturan di bagian atas dokumen.', 'Tambahkan daftar centang item.', 'Berhenti di tengah, buka chat baru, tempel dokumennya, lanjutkan.'],
    prompt: 'Ini tugas panjang. Sebelum mulai, buat catatan kemajuan berisi tujuan, aturan saya, dan daftar centang. Setelah tiap item, tampilkan catatan yang diperbarui. Kalau saya tempel catatan di chat baru, lanjutkan dari situ dan jangan ulangi yang sudah selesai.',
    free: 'Chat gratis mana saja: catatannya kamu yang simpan.',
    paid: 'Claude Code bisa menyimpan berkasnya untukmu.',
  },
  hw: {
    task: 'Jalankan tugas minimal 10 item, berhenti di tengah, lalu lanjutkan di chat baru memakai catatanmu.',
    check: ['Ada catatan kemajuan', 'Tidak ada yang dikerjakan dua kali', 'Aturan tetap tertulis'],
    model: 'Berhenti setelah 6 dari 12 caption. Chat baru membaca catatan dan mulai dari 7. Saya harus menambah aturan soal emoji.',
  },
},
{
  t: 'Proyek: MCP server yang benar-benar dipakai', f: 'building',
  goal: 'Membuat alat yang dipakai orang sungguhan selama seminggu.',
  cards: [
    { h: 'Untuk siapa?', p: [
      'Ibu Sari punya lapak kecil dan mencatat stok di buku. Setiap sore dia bertanya, “Apa yang hampir habis?”',
      'Pertanyaan yang diulang terus itu tanda proyek yang bagus. Bukan yang keren, cukup yang berguna.',
      'Sebelum membuat, minta orangnya tiga pertanyaan yang benar-benar ingin dijawab.',
    ], next: 'Alat itu boleh menyentuh apa untuk menjawabnya?' },
    { h: 'Beri hanya yang dibutuhkan', p: [
      'Sari mengizinkan alat membaca daftar stok. Ia tidak bisa mengubah angka, dan tidak pernah mengeluarkan password atau catatan pribadi.',
      'Kalau suatu saat perlu mengubah sesuatu, orangnya mengonfirmasi dulu.',
      'Asisten baru kamu beri kunci gudang, bukan kunci brankas.',
    ], pic: true, next: 'Di laptop Sari sudah jalan. Apa itu cukup?' },
    { h: 'Amati seminggu pemakaian', p: [
      'Ibunya bertanya soal “yang merah”, bukan kode produk. Alatnya tidak menemukan apa-apa.',
      'Sari mencatat sederhana apa yang ditanya dan apa jawabannya. Setelah seminggu, catatan itu menunjukkan persis apa yang harus diperbaiki.',
      'Ini user testing. Kamu tahu orang memakai desain dengan cara yang tidak pernah kamu gambar.',
    ], next: 'Lalu temuan itu diapakan?' },
    { h: 'Perbaiki, lalu ceritakan', p: [
      'Dia menambah pencarian berdasarkan warna dan menulis ulang satu deskripsi. Lalu menulis catatan pendek: kebutuhannya, yang bisa dan tidak bisa dilakukan alat, serta yang berubah setelah dipakai.',
      'Catatan itu bahan portofolio. Ia menunjukkan kamu mendengarkan orang, sama pentingnya dengan membuat.',
    ], next: 'Satu klaim yang harus dihindari sebelum dipamerkan.' },
  ],
  pic: ['flow', 'Kebutuhan', 'Server', 'Seminggu dipakai', 'Perbaiki'],
  slip: { p: [
    'Sekali menjawab saat demo, Sari menganggapnya selesai.',
    'Satu jawaban bagus baru sketsa pertama. Seminggu pertanyaan nyata adalah buktinya.',
  ] },
  recap: [
    'Mulai dari pertanyaan yang ditanyakan orang berulang-ulang.',
    'Izinkan baca saja, dan jauhkan data pribadi.',
    'Pakai catatan seminggu untuk memperbaikinya.',
  ],
  example: {
    q: 'Penggunamu meminta alat “tambah 10 sabun batang”. Alat hanya bisa membaca. Apa yang seharusnya terjadi?',
    a: 'Asisten bilang tidak bisa mengubah daftar dan menunjukkan di mana mengubahnya. Kalau sering diminta, pertimbangkan alat ubah yang meminta konfirmasi dulu.',
  },
  q: [
    ['Akses bawaan sebaiknya', 'hanya baca', 'baca dan ubah', 'kendali penuh', 'Kesalahan jadi paling sedikit merusak.', 1],
    ['Catatan log membantu menemukan', 'jawaban yang salah atau kosong', 'password pengguna', 'rilis model baru', 'Ia menunjukkan apa yang diperbaiki.', 2],
    ['Hasil alat tidak boleh berisi', 'password atau kunci', 'jumlah stok', 'error pendek', 'AI dan pembacanya bisa melihatnya.', 1],
  ],
  real: {
    s: 'Ada orang di dekatmu yang menanyakan hal sama soal sebuah daftar tiap minggu.',
    steps: ['Minta tiga pertanyaan darinya.', 'Buat daftarnya dan sambungkan alat, atau latihan dulu dengan menempel daftar ke chat.', 'Catat tiap pertanyaan seminggu dan perbaiki yang gagal.'],
    prompt: 'Saya ingin alat kecil yang hanya membaca dan menjawab pertanyaan tentang daftar ini: [jelaskan]. Penggunanya biasa berkata: [contoh]. Sebelum membuat, sebutkan apa yang bisa salah, data pribadi apa yang harus dikeluarkan, dan cara saya mengujinya. Pakai bahasa sederhana.',
    free: 'Chat gratis untuk latihan, dan perangkat MCP yang gratis.',
    paid: 'Claude Code untuk membuatnya.',
  },
  hw: {
    task: 'Tulis studi kasus satu halaman: kebutuhan, batas akses, seminggu pertanyaan, dan satu perubahan yang kamu buat.',
    check: ['Orang sungguhan mencobanya', 'Disebutkan apa yang tidak boleh dilakukan alat', 'Satu perubahan berasal dari pemakaian nyata'],
    model: 'Asisten stok, hanya baca. Orang bertanya berdasarkan warna, yang belum bisa. Ditambah pencarian warna. Jumlah tidak bisa diubah.',
  },
},
];
