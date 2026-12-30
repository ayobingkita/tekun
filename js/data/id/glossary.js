// Kata yang bisa diketuk. Tiap baris: [arti, bentuk, bentuk lain...]; dicocokkan utuh, huruf besar atau kecil.
export default [
  ['Ujian yang dijalankan berulang pada AI: soal yang sama, cara menilai yang sama, satu nilai.', 'eval', 'evals'],
  ['Apa yang kamu ketik ke AI: pertanyaan atau perintahmu.', 'prompt'],
  ['Bagian dari produk AI yang menulis jawaban. Claude Sonnet adalah salah satu model.', 'model'],
  ['Satu situasi yang diuji: apa yang masuk, dan apa yang harus dipenuhi jawaban yang baik.', 'test case', 'kasus uji'],
  ['Nilai pertamamu, dicatat sebelum mengubah apa pun, supaya ada pembanding.', 'baseline', 'nilai awal'],
  ['Apa pun yang menentukan jawaban lulus atau gagal: aturan sederhana, AI, atau orang.', 'grader', 'penilai'],
  ['AI kedua yang kamu minta menilai jawaban AI pertama.', 'juri'],
  ['Daftar pendek berisi apa yang harus ada di jawaban yang baik, ditulis supaya dua orang menilainya sama.', 'rubric', 'rubrik'],
  ['Potongan kecil teks, sering kali sebagian dari kata. Batas dan harga AI dihitung per token.', 'token'],
  ['Pintu yang membuat satu program bisa bicara dengan program lain. Lewat API, aplikasimu bisa bertanya ke Claude tanpa jendela chat.', 'API'],
  ['Bentuk colokan standar supaya asisten AI bisa memakai alat dan data dari luar. Singkatan dari Model Context Protocol.', 'MCP'],
  ['AI yang mengerjakan beberapa langkah sendiri sampai tugas selesai, sambil memakai alat.', 'agent'],
  ['Format teks rapi yang bisa dibaca program, isinya pasangan nama dan nilai.', 'JSON'],
  ['Seberapa keras model diminta berpikir sebelum menjawab. Makin tinggi makin lambat dan mahal.', 'effort'],
  ['Semua yang bisa dilihat model saat ini: pesanmu, berkas, dan isi chat sejauh ini.', 'context', 'konteks'],
];
