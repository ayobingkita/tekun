// Tools and free courses. Run node tools/check-links.mjs after editing.
import { t } from '../i18n.js';

export default [
  [t('Chat and research', 'Chat dan riset'), [
    ['Claude', 'https://claude.ai', t('The course’s main assistant: writing, analysis, code, Projects', 'Asisten utama di kursus ini: menulis, analisis, kode, Projects'), t('Free plan', 'Ada paket gratis')],
    ['ChatGPT', 'https://chatgpt.com', t('Second opinion and image generation', 'Pendapat kedua dan pembuatan gambar'), t('Free plan', 'Ada paket gratis')],
    ['Gemini', 'https://gemini.google.com', t('Works closely with Google apps, makes images', 'Menyatu dengan aplikasi Google, bisa membuat gambar'), t('Free plan', 'Ada paket gratis')],
    ['NotebookLM', 'https://notebooklm.google.com', t('Answers only from the sources you add', 'Menjawab hanya dari sumber yang kamu masukkan'), t('Free plan', 'Ada paket gratis')],
    ['Perplexity', 'https://www.perplexity.ai', t('Quick web answers with links to open', 'Jawaban cepat dari web lengkap dengan tautan'), t('Free plan', 'Ada paket gratis')],
  ]],
  [t('Make things', 'Membuat karya'), [
    ['Canva', 'https://www.canva.com', t('Posters, slides and social posts from templates', 'Poster, slide, dan unggahan sosial dari template'), t('Free plan', 'Ada paket gratis')],
    ['Figma', 'https://www.figma.com', t('Sketch screens before building them', 'Merancang layar sebelum dibangun'), t('Free plan', 'Ada paket gratis')],
  ]],
  [t('Code', 'Kode'), [
    ['VS Code', 'https://code.visualstudio.com', t('The editor most tutorials use', 'Editor yang dipakai kebanyakan tutorial'), t('Free', 'Gratis')],
    ['Claude Code', 'https://code.claude.com/docs', t('An agent that edits and runs your project', 'Agent yang mengedit dan menjalankan proyekmu'), t('Paid plan or API', 'Paket berbayar atau API')],
    ['Google Colab', 'https://colab.research.google.com', t('Run Python in the browser, nothing to install', 'Menjalankan Python di browser, tanpa instal apa pun'), t('Free tier', 'Ada jatah gratis')],
    ['GitHub', 'https://github.com', t('Store code and show your work', 'Menyimpan kode dan memamerkan karyamu'), t('Free', 'Gratis')],
    ['GitHub Pages', 'https://pages.github.com', t('Put a static site online', 'Menayangkan situs statis'), t('Free', 'Gratis')],
    ['Replit', 'https://replit.com', t('Build and host small apps in the browser', 'Membangun dan menayangkan aplikasi kecil di browser'), t('Free tier', 'Ada jatah gratis')],
  ]],
  [t('Automate', 'Otomatisasi'), [
    ['n8n', 'https://n8n.io', t('Visual workflows, can be self-hosted', 'Alur kerja visual, bisa di-hosting sendiri'), t('Self-host free', 'Gratis kalau hosting sendiri')],
    ['Zapier', 'https://zapier.com', t('Fastest way to link two popular apps', 'Cara tercepat menyambungkan dua aplikasi populer'), t('Free tier', 'Ada jatah gratis')],
    ['Make', 'https://www.make.com', t('Visual workflows with branching', 'Alur kerja visual dengan percabangan'), t('Free tier', 'Ada jatah gratis')],
  ]],
  [t('Build AI apps', 'Membangun aplikasi AI'), [
    ['Claude API docs', 'https://platform.claude.com/docs', t('Official reference for models, tools and prices', 'Rujukan resmi soal model, alat, dan harga'), t('Free to read', 'Gratis dibaca')],
    ['Model Context Protocol', 'https://modelcontextprotocol.io', t('Connect assistants to your own tools', 'Menyambungkan asisten ke alatmu sendiri'), t('Open source', 'Open source')],
    ['Ollama', 'https://ollama.com', t('Run open models on your own computer', 'Menjalankan model terbuka di komputermu sendiri'), t('Free', 'Gratis')],
    ['Chroma', 'https://www.trychroma.com', t('Simple store for embeddings', 'Penyimpanan sederhana untuk embeddings'), t('Open source', 'Open source')],
    ['Supabase', 'https://supabase.com', t('Database and sign-in for small apps', 'Database dan login untuk aplikasi kecil'), t('Free tier', 'Ada jatah gratis')],
    ['Streamlit', 'https://streamlit.io', t('Turn a Python script into a web app', 'Mengubah skrip Python jadi aplikasi web'), t('Open source', 'Open source')],
    ['Hugging Face', 'https://huggingface.co', t('Open models, datasets and demo hosting', 'Model terbuka, dataset, dan hosting demo'), t('Free tier', 'Ada jatah gratis')],
    ['promptfoo', 'https://www.promptfoo.dev', t('Run evals from a config file', 'Menjalankan evals dari berkas konfigurasi'), t('Open source', 'Open source')],
    ['Langfuse', 'https://langfuse.com', t('Traces, costs and scores for LLM apps', 'Jejak, biaya, dan skor untuk aplikasi LLM'), t('Open source', 'Open source')],
  ]],
  [t('Free courses', 'Kursus gratis'), [
    ['Claude Academy', 'https://academy.claude.com', t('Anthropic’s own courses, from AI fluency to the API', 'Kursus buatan Anthropic, dari dasar AI sampai API'), t('Free', 'Gratis')],
    ['Elements of AI', 'https://www.elementsofai.com', t('A gentle introduction to the ideas', 'Pengantar yang santai soal konsepnya'), t('Free', 'Gratis')],
    ['CS50’s Python', 'https://cs50.harvard.edu/python/', t('A thorough first programming course', 'Kursus pemrograman pertama yang lengkap'), t('Free', 'Gratis')],
    ['Kaggle Learn', 'https://www.kaggle.com/learn', t('Short hands-on data and Python lessons', 'Pelajaran data dan Python singkat dengan praktik'), t('Free', 'Gratis')],
    ['Hugging Face courses', 'https://huggingface.co/learn', t('Open models, agents and fine-tuning', 'Model terbuka, agent, dan fine-tuning'), t('Free', 'Gratis')],
    ['fast.ai', 'https://course.fast.ai', t('Practical deep learning for coders', 'Deep learning praktis untuk yang bisa coding'), t('Free', 'Gratis')],
    ['AI for Beginners', 'https://microsoft.github.io/AI-For-Beginners/', t('Microsoft’s broad open curriculum', 'Kurikulum terbuka yang luas dari Microsoft'), t('Free', 'Gratis')],
    ['DeepLearning.AI', 'https://www.deeplearning.ai/short-courses/', t('Short courses on single topics', 'Kursus singkat per topik'), t('Free to watch', 'Gratis ditonton')],
  ]],
];
