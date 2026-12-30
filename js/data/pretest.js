// 36 placement questions: 3 levels, 2 sets each, 6 per set. The first option is the right one; the app shuffles.
// Each row holds the English question and options, then the Indonesian ones.
import { LANG } from '../i18n.js';

const set = (level, n, rows) => rows.map(([skill, en, id]) => ({ level, set: n, skill, en, id }));

const ROWS = [
  ...set('beginner', 0, [
    ['concepts', ['What does a chatbot like Claude mainly do when it answers?', 'Writes a new reply from patterns it learned', 'Looks up the reply in a list of saved answers', 'Asks a person to type it'],
      ['Apa yang terutama dilakukan chatbot seperti Claude saat menjawab?', 'Menulis balasan baru dari pola yang dipelajarinya', 'Mencari balasan itu di daftar jawaban yang sudah tersimpan', 'Meminta seseorang di belakang layar untuk mengetikkannya']],
    ['concepts', ['You start a new chat. What does the model know about yesterday’s chat?', 'Nothing, unless a memory or project feature adds it', 'Everything, because it remembers every earlier chat', 'Only the first message'],
      ['Kamu memulai chat baru. Apa yang model tahu soal chat kemarin?', 'Tidak ada, kecuali fitur memory atau Project menambahkannya', 'Semuanya, karena ia mengingat setiap chat yang pernah terjadi', 'Hanya pesan pertama dari chat kemarin itu']],
    ['prompting', ['Which request will most likely get a useful email?', 'Ask my landlord to fix the tap by Friday, polite, under 80 words', 'Please write me a really good, clear and very professional email', 'Email'],
      ['Permintaan mana yang paling mungkin menghasilkan email yang berguna?', 'Minta pemilik kos memperbaiki keran sebelum Jumat, sopan, di bawah 80 kata', 'Tolong buatkan saya email yang benar-benar bagus, jelas, dan sangat profesional sekali', 'Email']],
    ['agents', ['An AI that searches the web, reads pages and then answers is', 'using tools', 'guessing from memory only', 'training a new model'],
      ['AI yang mencari di web, membaca halaman, lalu menjawab itu sedang', 'memakai alat', 'menebak hanya dari ingatan', 'melatih sebuah model baru']],
    ['building', ['You want AI to make a small calculator page. Best first step:', 'Describe who uses it and what it must do', 'Ask it for the biggest app with every feature', 'Learn all of programming first'],
      ['Kamu ingin AI membuat halaman kalkulator kecil. Langkah pertama terbaik:', 'Jelaskan siapa pemakainya dan apa yang harus dilakukan', 'Minta aplikasi sebesar mungkin dengan semua fitur yang ada', 'Pelajari seluruh ilmu pemrograman lebih dulu']],
    ['judgement', ['A chatbot gives a precise statistic with no source. You', 'check it before using it', 'use it, precise numbers are reliable', 'ask it to say it again'],
      ['Chatbot memberi statistik yang sangat persis tanpa sumber. Kamu', 'mengeceknya sebelum dipakai', 'langsung memakainya, angka yang persis pasti bisa diandalkan', 'memintanya mengulang angka itu sekali lagi']],
  ]),
  ...set('beginner', 1, [
    ['concepts', ['In AI, what is a token?', 'a small chunk of text the model reads or writes', 'a secret password used to open the app', 'one whole conversation'],
      ['Dalam AI, apa itu token?', 'potongan kecil teks yang dibaca atau ditulis model', 'password rahasia yang dipakai untuk membuka aplikasinya', 'satu percakapan utuh']],
    ['concepts', ['A “hallucination” is when a model', 'states something false as if it were true', 'refuses to answer', 'answers slowly'],
      ['“Halusinasi” terjadi saat model', 'menyatakan hal yang salah seolah benar', 'menolak untuk menjawab', 'menjawab dengan lambat']],
    ['prompting', ['The answer is too formal. The best follow-up is', 'Make it sound like a message to a classmate', 'That is wrong, so please try it again', 'Do better'],
      ['Jawabannya terlalu formal. Balasan lanjutan terbaik:', 'Buat terdengar seperti pesan ke teman sekelas', 'Itu salah, jadi tolong dicoba dikerjakan sekali lagi ya', 'Yang lebih bagus']],
    ['agents', ['A Project (or workspace) in a chat app is for', 'keeping files and instructions across chats', 'making the model faster', 'paying for more messages'],
      ['Project (ruang kerja) di aplikasi chat berguna untuk', 'menyimpan berkas dan instruksi lintas chat', 'membuat model bekerja lebih cepat', 'membayar supaya bisa mengirim lebih banyak pesan']],
    ['building', ['AI-made code or a web page should be', 'tried out by you before you rely on it', 'trusted as it is, because a model wrote it', 'never changed'],
      ['Kode atau halaman web buatan AI sebaiknya', 'kamu coba dulu sebelum diandalkan', 'dipercaya apa adanya, karena yang menulisnya adalah model', 'tidak pernah diubah']],
    ['judgement', ['Which should you keep out of a chatbot?', 'A friend’s ID number', 'A recipe', 'Your own draft poem'],
      ['Mana yang sebaiknya tidak dimasukkan ke chatbot?', 'Nomor identitas temanmu', 'Sebuah resep masakan', 'Draf puisi buatanmu sendiri']],
  ]),
  ...set('intermediate', 0, [
    ['concepts', ['The context window is', 'everything the model can read while answering', 'the size of the app window on your screen', 'the date training ended'],
      ['Context window adalah', 'semua yang bisa dibaca model saat menjawab', 'ukuran jendela aplikasi yang tampil di layarmu', 'tanggal saat training berakhir']],
    ['prompting', ['When giving an example to copy a style, you should also', 'say which parts must change', 'ask for an exact copy', 'remove all other instructions'],
      ['Saat memberi contoh untuk ditiru gayanya, kamu juga sebaiknya', 'menyebut bagian mana yang harus diubah', 'meminta salinan yang persis sama', 'menghapus semua instruksi lainnya']],
    ['agents', ['What is MCP, the Model Context Protocol?', 'an open standard that connects AI apps to tools', 'a kind of prompt that is written in capital letters', 'a model made only for coding'],
      ['Apa itu MCP (Model Context Protocol)?', 'standar terbuka yang menyambungkan aplikasi AI ke alat', 'jenis prompt yang seluruhnya ditulis dengan huruf kapital', 'model yang dibuat hanya untuk menulis kode']],
    ['agents', ['What makes something an agent rather than a chat?', 'It acts with tools and reacts to the results in a loop', 'It writes much longer and more detailed answers every time', 'It has a friendlier name'],
      ['Apa yang membuat sesuatu disebut agent, bukan sekadar chat?', 'Ia bertindak dengan alat dan menanggapi hasilnya secara berulang', 'Ia menulis jawaban yang jauh lebih panjang dan jauh lebih rinci setiap kali', 'Ia punya nama yang lebih ramah']],
    ['building', ['Where should an API key be stored?', 'In an environment variable or secret store', 'In the web page’s JavaScript, out of sight', 'In the README'],
      ['API key sebaiknya disimpan di mana?', 'Di environment variable atau penyimpanan rahasia', 'Di JavaScript halaman web, asal tidak kelihatan', 'Di berkas README']],
    ['judgement', ['An agent wants to delete files to tidy up. A good setup', 'asks a person to approve first', 'lets it delete to save time', 'hides the action in a log nobody reads'],
      ['Sebuah agent mau menghapus berkas untuk merapikan. Pengaturan yang baik', 'meminta persetujuan manusia dulu', 'membiarkannya menghapus supaya hemat waktu', 'menyembunyikan tindakannya di log yang tidak dibaca siapa pun']],
  ]),
  ...set('intermediate', 1, [
    ['concepts', ['RAG means', 'finding relevant passages, then answering with them', 'training a model on your files', 'compressing a model so that it can run on a phone'],
      ['RAG artinya', 'mencari bagian yang relevan, lalu menjawab dengannya', 'melatih ulang sebuah model memakai berkas-berkasmu', 'memampatkan model supaya bisa jalan di ponsel']],
    ['prompting', ['A long chat keeps mixing up old and new versions. Best:', 'get a handover summary and start a new chat', 'write in capitals', 'repeat the same message'],
      ['Chat panjang terus mencampur versi lama dan baru. Sebaiknya:', 'minta ringkasan serah terima lalu mulai chat baru', 'tulis dengan huruf kapital semua', 'ulangi pesan yang sama']],
    ['agents', ['A subagent is useful because it', 'does side work in its own context and reports back', 'is free of any cost', 'never needs any instructions from you'],
      ['Subagent berguna karena ia', 'mengerjakan tugas samping di context sendiri lalu melapor', 'sama sekali bebas dari biaya apa pun', 'tidak pernah butuh instruksi apa pun darimu']],
    ['building', ['In the API, to continue a conversation you', 'send the earlier messages again', 'send only the newest one', 'wait for the model to remember'],
      ['Di API, untuk melanjutkan percakapan kamu', 'mengirim lagi pesan-pesan sebelumnya', 'mengirim hanya pesan yang paling baru', 'menunggu modelnya mengingat sendiri']],
    ['building', ['A structured output schema guarantees', 'the shape of the reply', 'that the facts are correct', 'a lower price'],
      ['Schema structured output menjamin', 'bentuk balasannya', 'bahwa semua faktanya benar', 'harga yang lebih murah']],
    ['judgement', ['A CLAUDE.md or instruction file is best filled with', 'facts such as how to run and test the project', 'general praise and reminders to write good code', 'every chat you ever had'],
      ['CLAUDE.md atau berkas instruksi paling baik diisi dengan', 'fakta seperti cara menjalankan dan menguji proyek', 'pujian umum dan pengingat untuk menulis kode yang bagus', 'semua chat yang pernah kamu lakukan']],
  ]),
  ...set('advanced', 0, [
    ['concepts', ['Which problem is fine-tuning worst at solving?', 'Facts that change every week', 'A consistent output style at scale', 'A fixed label format'],
      ['Masalah mana yang paling buruk diselesaikan dengan fine-tuning?', 'Fakta yang berubah setiap minggu', 'Gaya keluaran yang konsisten dalam skala besar', 'Format label yang tetap']],
    ['prompting', ['For prompt caching to work, put', 'unchanging material first and changing material last', 'the timestamp first', 'the user’s own question right at the very top'],
      ['Supaya prompt caching bekerja, taruh', 'bahan yang tetap di awal dan yang berubah di akhir', 'cap waktu di urutan paling pertama', 'pertanyaan milik pengguna di bagian paling atas']],
    ['agents', ['A tool returns thousands of rows to an agent. Improve it by', 'returning fewer, filtered results', 'raising the reply length', 'removing the tool description'],
      ['Sebuah alat mengembalikan ribuan baris ke agent. Perbaikannya:', 'kembalikan hasil yang lebih sedikit dan sudah disaring', 'naikkan batas panjang balasannya', 'hapus deskripsi alatnya']],
    ['building', ['You change the prompt and the model together and scores rise. You', 'cannot tell which change helped', 'know the prompt did it', 'know the model did it'],
      ['Kamu mengubah prompt dan model sekaligus lalu skor naik. Kamu', 'tidak bisa tahu perubahan mana yang membantu', 'tahu bahwa promptnya yang membuat naik', 'tahu bahwa modelnya yang membuat naik']],
    ['building', ['A reply ends with stop_reason "max_tokens". It was', 'cut off', 'refused', 'complete'],
      ['Balasan berakhir dengan stop_reason "max_tokens". Artinya balasan itu', 'terpotong', 'ditolak', 'sudah lengkap']],
    ['judgement', ['The riskiest combination for prompt injection is', 'private data, untrusted content and a way to send it out', 'a very long system prompt and a small, cheap model', 'a slow network and a large file'],
      ['Kombinasi paling berisiko untuk prompt injection adalah', 'data pribadi, konten tak tepercaya, dan jalan untuk mengirim keluar', 'system prompt yang sangat panjang dan model kecil yang murah', 'jaringan yang lambat dan berkas yang besar']],
  ]),
  ...set('advanced', 1, [
    ['concepts', ['Embeddings let you', 'search text by closeness of meaning', 'encrypt documents', 'count tokens exactly'],
      ['Embeddings membuatmu bisa', 'mencari teks berdasarkan kedekatan makna', 'mengenkripsi dokumen', 'menghitung token dengan persis']],
    ['prompting', ['Your LLM judge often disagrees with your own grading. You', 'sharpen the rubric and compare again', 'trust the judge', 'keep it and grade only the easy cases'],
      ['Penilai LLM-mu sering tidak sepakat dengan penilaianmu. Kamu', 'mempertajam rubrik lalu membandingkan lagi', 'langsung percaya pada penilai itu', 'tetap memakainya dan hanya menilai kasus yang mudah']],
    ['agents', ['For a task that outlasts one context window, the agent should', 'keep notes and progress in files', 'be told to remember harder', 'start the whole task again from zero each time'],
      ['Untuk tugas yang lebih panjang dari satu context window, agent harus', 'menyimpan catatan dan progres di berkas', 'disuruh mengingat lebih keras', 'memulai seluruh tugas lagi dari nol setiap kali']],
    ['building', ['In a local stdio MCP server you must not', 'print to standard output', 'use type hints', 'describe your tools'],
      ['Di server MCP lokal berbasis stdio, kamu tidak boleh', 'mencetak ke standard output', 'memakai type hint', 'menjelaskan alat-alatmu']],
    ['building', ['Grading 10,000 items overnight at lower cost suits', 'batch processing', 'streaming', 'a higher effort setting'],
      ['Menilai 10.000 item semalaman dengan biaya lebih rendah cocok memakai', 'batch processing', 'streaming', 'setelan effort yang lebih tinggi']],
    ['judgement', ['A held-out test set exists to', 'catch tuning that only fits the known cases', 'make the score look higher', 'save disk space'],
      ['Test set yang disisihkan ada untuk', 'menangkap penyetelan yang hanya cocok di kasus yang sudah dikenal', 'membuat skornya terlihat lebih tinggi', 'menghemat ruang penyimpanan']],
  ]),
];

export const pretest = (lang) => ROWS.map(({ en, id, ...row }) => {
  const [q, ...options] = lang === 'id' ? id : en;
  return { ...row, q, options };
});

export default pretest(LANG);
