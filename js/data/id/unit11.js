// Unit 11, sesi 41-44: Membangun dengan API. Satu cerita: Arif, desainer, dan alat kecil untuk pesan percetakannya.
export default [
{
  t: 'Panggilan API pertamamu', f: 'building',
  goal: 'Tahu apa yang terjadi saat aplikasi bertanya ke model.',
  cards: [
    { h: 'Empat puluh pesan, satu-satu', p: [
      'Arif mendesain untuk sebuah percetakan. Setiap hari dia menempel empat puluh catatan pelanggan yang asal-asalan ke chat, satu per satu, untuk dijadikan balasan sopan.',
      'Pergelangannya pegal dan sabarnya habis. Pasti ada program yang bisa menempelkan semua itu untuknya.',
    ], next: 'Bagaimana program berbicara dengan model?' },
    { h: 'API itu pintu belakang', p: [
      'API adalah cara satu program mengirim permintaan ke program lain. Program kecil Arif mengirim catatan ke model lalu menerima balasannya.',
      'Biayanya dihitung sesuai pemakaian, terpisah dari langganan chat. Seperti bayar per lembar cetak, bukan paket bulanan.',
    ], next: 'Isi satu permintaan apa saja?' },
    { h: 'Tiga hal yang masuk', p: [
      'Model yang mana, sepanjang apa balasannya boleh, dan pesannya. Yang kembali adalah teks, plus hitungan pemakaian.',
      'Kamu tidak perlu menulisnya sendiri. Minta AI membuatnya, jalankan, lalu bandingkan balasannya dengan yang kamu harapkan. Selebihnya pengaturan tambahan.',
    ], pic: true, next: 'Bagaimana layanannya tahu itu kamu?' },
    { h: 'Kuncinya sama dengan uang', p: [
      'Kamu mendapat API key rahasia dari Console. Siapa pun yang memegangnya bisa menghabiskan kreditmu.',
      'Jadi ia disimpan di pengaturan terlindung di komputermu, tidak pernah di dalam kode, apalagi di halaman web. Jaga seperti kartu bank.',
    ], next: 'Satu jalan pintas membagikan uangmu.' },
  ],
  pic: ['flow', 'Programmu', 'Permintaan', 'Model', 'Balasan'],
  slip: { p: [
    'Arif menaruh kuncinya langsung di halaman web supaya cepat jalan.',
    'Siapa pun yang membuka halaman itu bisa membacanya. Panggilan pakai kunci tempatnya di server atau komputermu sendiri.',
  ] },
  recap: [
    'API membuat programmu bisa bertanya ke model.',
    'Kirim model, batas panjang, dan pesan.',
    'Rahasiakan kuncinya; pemakaian ditagih.',
  ],
  example: {
    q: 'Balasannya berhenti di tengah kalimat. Dari tiga hal tadi, mana yang kamu lihat?',
    a: 'Batas panjangnya. Naikkan, atau minta balasan lebih pendek. Respons juga memberi tahu kenapa berhenti.',
  },
  q: [
    ['API key sebaiknya disimpan di', 'pengaturan terlindung', 'dalam halaman web', 'catatan publik', 'Rahasia jangan masuk kode.', 3],
    ['Pemakaian API ditagih', 'sesuai banyaknya dipakai', 'sekali untuk selamanya', 'hanya jawaban yang benar', 'Masukan dan keluaran dihitung.', 1],
    ['Pengaturan panjang menentukan', 'sepanjang apa balasan boleh', 'berapa pengguna', 'jumlah berkas', 'Ia membatasi keluaran.', 2],
  ],
  real: {
    s: 'Kamu ingin alat yang mengubah catatan kasar jadi pesan sopan.',
    steps: ['Minta AI membuat programnya dan cara menyimpan kuncinya.', 'Jalankan pada tiga catatan nyata.', 'Lihat angka pemakaian yang dicetak.'],
    prompt: 'Saya desainer, bukan programmer. Bantu saya membuat program Python kecil yang memakai Claude API untuk mengubah catatan kasar jadi pesan pendek dan sopan. Kunci jangan ada di kode, beri tahu tiap langkah, dan jelaskan angka pemakaian dengan bahasa sehari-hari.',
    free: 'Tanpa kredit: baca kodenya bersama chat sampai bisa kamu jelaskan, atau coba idenya dengan model lokal di Ollama.',
    paid: 'Beberapa dolar kredit Console cukup untuk seluruh unit ini dengan model kecil.',
    code: 'import anthropic\n\nclient = anthropic.Anthropic()\nresponse = client.messages.create(\n    model="claude-haiku-5-5",\n    max_tokens=1000,\n    messages=[{"role": "user", "content": "Make this polite and short: send the file now"}],\n)\nfor block in response.content:\n    if block.type == "text":\n        print(block.text)\nprint(response.usage)',
    codeNote: 'model memilih modelnya, max_tokens membatasi balasan, messages berisi catatanmu. Baris terakhir menampilkan pemakaian.',
  },
  hw: {
    task: 'Jalankan pada catatanmu sendiri dengan satu instruksi tetap, atau tulis isi permintaannya dan balasan yang kamu harapkan.',
    check: ['Ada instruksi tetap', 'Tiga catatan dicoba atau direncanakan', 'Tidak ada kunci di kode'],
    model: 'Instruksi: tulis ulang pendek dan sopan, pertahankan semua fakta. “kirim file skrg” jadi permintaan ramah dua baris.',
  },
},
{
  t: 'Pilih model, token, dan biaya', f: 'building', lab: 'model',
  goal: 'Memperkirakan tagihan sebelum membangun.',
  cards: [
    { h: '“Bakal mahal banget nggak?”', p: [
      'Bos Arif bertanya berapa biaya alat itu per bulan. Arif blank. Terbayang tagihan mengejutkan dengan namanya di situ.',
      'Ini bisa dijawab dengan perkalian sederhana. Tidak ada yang misterius. Kamu cuma butuh tiga angka. Sisanya hitungan sederhana.',
    ], next: 'Apa sebenarnya yang dihitung?' },
    { h: 'Token, si meteran', p: [
      'Model menghitung teks dalam token, potongan kecil kata. Kamu membayar yang masuk dan yang keluar, masing-masing dengan harga per juta sendiri.',
      'Keluaran biasanya lebih mahal. Mirip penawaran cetak: bahan masuk dan hasil jadi dihargai berbeda.',
    ], next: 'Bagaimana mengubahnya jadi angka bulanan?' },
    { h: 'Hitungannya', p: [
      'Permintaan per bulan, dikali token tiap permintaan, dikali harga. Lakukan untuk masukan dan keluaran, lalu jumlahkan.',
      'Geser slider di bawah dan lihat mana yang paling mengubah tagihan. Sering bukan yang kamu duga. Anggap hasilnya perkiraan.',
    ], pic: true, lab: 'Ubah satu slider setiap kali dan bandingkan keempat model.', next: 'Jadi Arif pilih model yang mana?' },
    { h: 'Pilih lewat tes', p: [
      'Claude punya model besar untuk penalaran sulit dan model kecil yang cepat dan murah. Lebih besar tidak otomatis lebih tepat.',
      'Arif mencoba yang terkecil pada dua puluh catatan nyata. Kalau lulus, selesai. Kalau tidak, naik satu ukuran.',
    ], next: 'Ada perkiraan yang sering sekali meleset.' },
  ],
  pic: ['flow', 'Token masuk dan keluar', 'Kali harga', 'Kali permintaan', 'Biaya bulanan'],
  slip: { p: [
    'Arif memperkirakan dari satu catatan uji yang pendek.',
    'Catatan asli sepuluh kali lebih panjang. Ukur beberapa yang nyata dan beri cadangan.',
  ] },
  recap: [
    'Teks dihitung dalam token, masuk dan keluar.',
    'Biaya adalah permintaan × token × harga.',
    'Mulai dari model terkecil yang lulus tesmu.',
  ],
  example: {
    q: 'Dengan $2 per juta token masukan, 2 juta token masukan berapa?',
    a: '2 juta × $2 per juta = $4. Lalu tambahkan keluaran dengan cara sama, dengan harganya sendiri.',
  },
  q: [
    ['Dengan $0.1 per juta, 2 juta token', '$0.20', '$2', '$10', 'Harga per juta kali jumlah juta.', 2],
    ['Per token biasanya lebih mahal', 'keluaran', 'masukan', 'selalu sama', 'Cek daftar harga.', 1],
    ['Cara terbaik memilih model', 'uji contohmu di dua ukuran', 'selalu yang terbesar', 'selalu yang termurah', 'Mutu dan biaya tergantung tugas.', 3],
  ],
  real: {
    s: 'Sebuah toko ingin menyortir 3.000 pesan sebulan dan menanyakan biayanya.',
    steps: ['Ukur beberapa pesan nyata.', 'Hitung dengan dua model.', 'Beri cadangan dan sebutkan asumsimu.'],
    prompt: 'Bantu saya memperkirakan biaya API dengan bahasa sederhana. Permintaan per bulan: [n]. Contoh masukan: [tempel]. Contoh keluaran: [tempel]. Harga per juta token: masukan $[x], keluaran $[y]. Tunjukkan tiap langkah dan sebutkan angka mana yang masih tebakan.',
    free: 'Kalkulator di pelajaran ini plus chat gratis mana saja.',
  },
  hw: {
    task: 'Perkirakan biaya bulanan idemu dengan dua model, lalu pilih satu.',
    check: ['Asumsinya tertulis', 'Dua model dihitung', 'Pilihannya dijelaskan'],
    model: '3.000 pesan, 300 token masuk, 50 keluar. Model kecil: sekitar $0.17 sebulan; model sedang sekitar $3.30. Keduanya lulus 20 contoh, jadi pilih yang kecil.',
  },
},
{
  t: 'Keluaran terstruktur dan tool', f: 'building',
  goal: 'Mendapat data rapi, dan membiarkan model meminta tindakan.',
  cards: [
    { h: 'Balasan yang berantakan', p: [
      'Arif minta model mengambil nama barang dan harga dari pesanan. Kadang dijawab “Tentu! Barangnya adalah…”, kadang berupa daftar.',
      'Spreadsheet-nya tidak bisa membaca teks cerewet. Ia butuh kotak yang sama setiap kali. Kalau bentuknya berubah-ubah, spreadsheet-nya kacau.',
    ], next: 'Bagaimana supaya bentuknya selalu sama?' },
    { h: 'Isi formulir', p: [
      'Dia memberi model sebuah formulir: barang, jumlah, harga. Ini disebut structured output, dan balasan harus pas dengan formulirnya.',
      'Yang dijamin bentuknya, bukan kebenarannya. Angka salah bisa duduk rapi di kotak yang benar, jadi tetap dicek.',
    ], next: 'Kalau model perlu mencari sesuatu?' },
    { h: 'Tool: ia minta, kamu kerjakan', p: [
      'Dia bisa menjelaskan sebuah tindakan, misalnya “ambil harga kertas hari ini”. Model memintanya, programnya menjalankan dan menyerahkan hasilnya.',
      'Model hanya meminta. Program yang memutuskan dikerjakan atau tidak, seperti anak magang yang izin dulu sebelum memakai mesin potong besar.',
    ], pic: true, next: 'Apa yang harus dicek programnya?' },
    { h: 'Cek sebelum bertindak', p: [
      'Jumlah minus lima atau satu juta harus dicegat aturan biasa, bukan dipercaya hanya karena keluar dari AI.',
      'Dia juga menulis fungsi tiap tool dan kapan dipakai, supaya model memilih yang benar. Itu pagar pengaman yang murah.',
    ], next: 'Percaya pada semua permintaan itu kesalahan.' },
  ],
  pic: ['cycle', 'Model meminta', 'Programmu jalan', 'Hasil kembali', 'Model menjawab'],
  slip: { p: [
    'Arif membiarkan program menjalankan apa pun yang diminta model tanpa pengecekan.',
    'Satu pesan aneh bisa memesan seribu rim. Cek nilainya dan minta persetujuan untuk yang berbiaya.',
  ] },
  recap: [
    'Structured output memberi kotak yang sama terus.',
    'Bentuknya dijamin, faktanya tidak.',
    'Model meminta tool; programmu yang memutuskan.',
  ],
  example: {
    q: '“Dua ratus” tanpa “ribu” dibaca 200. Apa yang kamu lakukan?',
    a: 'Beri tahu model: kalau satuannya tidak jelas, tandai untuk dicek. Dan biar program menandai harga yang jauh di luar wajar.',
  },
  q: [
    ['Siapa yang sebenarnya menjalankan tool?', 'programmu', 'model itu sendiri', 'mesin cetak', 'Model hanya mengirim permintaan.', 2],
    ['Structured output menjamin', 'bentuk balasannya', 'faktanya benar', 'gratis', 'Nilainya tetap dicek.', 1],
    ['Deskripsi tool yang baik menyebut', 'fungsinya dan kapan dipakai', 'nama pembuatnya saja', 'sesedikit mungkin', 'Model membacanya untuk memilih.', 3],
  ],
  real: {
    s: 'Pesanan yang diketik bebas harus menjadi baris data.',
    steps: ['Tentukan kotak yang kamu butuhkan.', 'Minta AI membuat programnya.', 'Coba lima masukan berantakan, termasuk yang membingungkan.'],
    prompt: 'Saya bukan programmer. Bantu saya mengubah pesan seperti “beli beras 5kg tujuh puluh ribu” menjadi barang dan nominal, pakai structured output. Sertakan pengecekan nilai yang mustahil, dan beri tahu cara menguji lima pesan berantakan.',
    free: 'Tanpa kredit, tulis kotak dan pesan ujinya lalu coba manual di chat.',
    paid: 'Kredit Console.',
    code: 'import anthropic\nfrom pydantic import BaseModel\n\nclass Expense(BaseModel):\n    item: str\n    amount_idr: int\n\nclient = anthropic.Anthropic()\nresponse = client.messages.parse(\n    model="claude-haiku-5-5",\n    max_tokens=1000,\n    messages=[{"role": "user", "content": "beli beras 5kg tujuh puluh ribu"}],\n    output_format=Expense,\n)\nprint(response.parsed_output)',
    codeNote: 'class Expense adalah formulirnya: dua kotak. output_format menyuruh model mengisinya.',
  },
  hw: {
    task: 'Rancang formulirnya dan uji lima masukan berantakan, lewat program atau manual.',
    check: ['Kotaknya ditentukan', 'Lima masukan dicoba', 'Yang salah dicatat'],
    model: '4 dari 5 benar. “Dua ratus” tanpa “ribu” jadi 200; saya tambah aturan untuk menandai nominal yang tidak jelas.',
  },
},
{
  t: 'Proyek: asisten di terminal', f: 'building',
  goal: 'Membuat asisten kecil yang ingat percakapan dan memakai satu tool.',
  cards: [
    { h: '“Tadi aku bilang apa?”', p: [
      'Program Arif menjawab satu pertanyaan dengan baik. Dia bertanya lanjutan, “Kalau bulan lalu?”, dan programnya tidak paham maksudnya.',
      'Dia kira akan ingat, seperti aplikasi chat. Ternyata tidak. Banyak orang juga kaget soal ini. Banyak orang kaget di bagian ini.',
    ], next: 'Siapa yang seharusnya mengingat?' },
    { h: 'Kamu yang menyimpan riwayat', p: [
      'API melupakan semuanya di antara permintaan. Programnya harus mengirim ulang pesan-pesan sebelumnya setiap kali.',
      'Seperti memberi freelancer seluruh utas email di tiap pertanyaan baru, bukan cuma baris terakhir. Kalau tidak dikirim, ia tidak tahu.',
    ], next: 'Bisakah ia juga melihat datanya sendiri?' },
    { h: 'Beri satu tool', p: [
      'Dia menambah satu tool yang membaca daftar pengeluarannya. Ada bantuan di perangkat pengembangnya yang mengurus bolak-baliknya: model meminta, tool jalan, jawaban berlanjut.',
      'Satu tool sudah cukup untuk versi pertama. Tambah yang lain nanti saja. Tool lain menyusul.',
    ], pic: true, next: 'Bagaimana supaya biayanya tidak membengkak?' },
    { h: 'Pantau meterannya', p: [
      'Riwayat panjang dikirim ulang setiap kali, jadi harganya ikut naik. Dia membatasi panjang balasan, menyediakan cara mengosongkan chat, dan mencetak pemakaian.',
      'Lalu dia mengecek satu jawaban dengan tangan, terutama hitungan. Angka kecil cepat menumpuk kalau tidak dipantau.',
    ], next: 'Bug klasiknya adalah lupa.' },
  ],
  pic: ['cycle', 'Kamu mengetik', 'Kirim riwayat', 'Tool jalan', 'Jawaban muncul'],
  slip: { p: [
    'Arif hanya mengirim pesan terbaru lalu heran kenapa lupa.',
    'Model hanya melihat isi permintaan ini. Kirim juga giliran sebelumnya.',
  ] },
  recap: [
    'API tidak mengingat apa pun; kamu kirim riwayatnya.',
    'Satu tool bisa membaca datamu sendiri.',
    'Batasi balasan dan pantau pemakaian.',
  ],
  example: {
    q: 'Penjumlahan pengeluarannya salah. Apa yang kamu ubah?',
    a: 'Biar program yang menjumlah lalu beri totalnya ke model, atau sediakan tool penjumlah. Kemudian cek lagi dengan tangan.',
  },
  q: [
    ['Ia lupa pesan pertamamu. Kemungkinan', 'riwayatnya tidak dikirim', 'modelnya kekecilan', 'layarmu sudah tua', 'API tidak menyimpan apa pun.', 1],
    ['Bantuan tool menghemat dari', 'menulis bolak-baliknya sendiri', 'membayar pemakaian', 'memilih model', 'Ia berulang sampai ada jawaban.', 2],
    ['Mencetak pemakaian membantu', 'memantau biaya sambil jalan', 'mempercepat jaringan', 'menyembunyikan error', 'Kenaikan terlihat sejak awal.', 3],
  ],
  real: {
    s: 'Kamu ingin bertanya tentang daftar pengeluaranmu sendiri.',
    steps: ['Buat daftar kecil.', 'Minta AI membuat asistennya.', 'Ajukan tiga pertanyaan dan cek hitungannya.'],
    prompt: 'Saya desainer. Bantu saya membuat program kecil yang mengobrol soal daftar pengeluaran saya, mengingat percakapan kita, dan punya satu tool untuk membaca daftarnya. Cetak pemakaian setelah tiap jawaban dan tuntun saya langkah demi langkah.',
    free: 'Pakai model lokal yang mendukung tool, atau minta chat menjelaskan kodenya baris demi baris.',
    paid: 'Kredit Console.',
    code: 'from anthropic import Anthropic, beta_tool\n\n@beta_tool\ndef get_expenses() -> str:\n    """Return this month\'s expenses, one per line: item, amount in IDR."""\n    return "rice, 70000\\ngas, 25000\\nbooks, 120000"\n\nclient = Anthropic()\nrunner = client.beta.messages.tool_runner(\n    model="claude-sonnet-5-6",\n    max_tokens=2000,\n    tools=[get_expenses],\n    messages=[{"role": "user", "content": "What did I spend the most on?"}],\n)\nmessage = runner.until_done()\nfor block in message.content:\n    if block.type == "text":\n        print(block.text)',
    codeNote: 'get_expenses adalah tool-nya; deskripsinya memberi tahu model apa yang dikembalikan. tool_runner mengurus tanya-jawabnya.',
  },
  hw: {
    task: 'Terbitkan asistennya dengan langkah pasang dan contoh obrolan, atau tulis contoh obrolan dan rancangannya.',
    check: ['Riwayat disimpan', 'Satu tool jalan atau dirancang', 'Tidak ada kunci yang terbit'],
    model: 'Asisten pengeluaran: mengobrol berulang, membaca expenses.csv dengan tool, mencetak token terpakai setelah tiap jawaban.',
  },
},
];
