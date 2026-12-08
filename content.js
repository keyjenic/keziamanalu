/* =====================================================================
   ISI PORTOFOLIO: edit file ini saja untuk mengganti teks, link & gambar.
   ---------------------------------------------------------------------
   • Teks yang diawali "TODO:" tampil sebagai kotak kuning "Lengkapi".
     Ganti dengan data asli kamu (hapus juga kata TODO:).
   • Gambar: simpan di assets/projects/ atau assets/articles/, lalu
     tulis path-nya. Gambar boleh ditulis sebagai teks biasa
     ("assets/projects/a.jpg") atau dengan keterangan:
     { src: "assets/projects/a.jpg", caption: "Keterangan foto" }
   • Jangan tulis angka/hasil yang tidak bisa kamu buktikan.
   ===================================================================== */

window.PORTFOLIO = {
  name: "Kezia Anatasya Caroline Manalu",
  shortName: "Kezia",
  role: "Social Media Specialist & Content Creator",
  location: "Surabaya, Indonesia",
  photo: "assets/foto-profil.jpg",
  status: "Open to work",
  intro:
    "Lulusan Bisnis Digital UNESA yang magang di Pansus Studio dan PT Simetrie Digital Agency. Aku bikin konten LinkedIn, bantu content plan dan copywriting Instagram & TikTok, dan jadi host live untuk brand klien.",
  about: [
    "Lulusan S1 Bisnis Digital Universitas Negeri Surabaya dengan pengalaman magang di bidang media sosial dan konten di Pansus Studio dan PT Simetrie Digital Agency.",
    "Selain konten, aku terbiasa di depan audiens sebagai MC, moderator, dan host live, serta punya latar riset pengguna dari skripsi UI/UX yang sudah terbit di jurnal ilmiah.",
    "Saat ini aku terbuka untuk posisi Social Media Specialist, Content Creator, atau Content Creative, baik di agency maupun di tim in-house brand."
  ],
  // Fakta singkat (semua dari CV)
  facts: [
    { big: "3,72", small: "IPK S1 Bisnis Digital UNESA" },
    { big: "2", small: "magang media sosial & konten" },
    { big: "1", small: "publikasi jurnal, penulis pertama" }
  ],
  ticker: ["Content planning", "Copywriting", "LinkedIn", "Instagram", "TikTok", "Live host", "Podcast", "MC & moderator", "UX research"],
  skills: [
    "Social media management",
    "Content planning",
    "Copywriting",
    "Audience engagement",
    "Branding",
    "Market research",
    "Live hosting",
    "Public speaking",
    "User research",
    "Evaluasi usability (SUS)"
  ],
  tools: "Canva, CapCut, Figma (menengah), Microsoft Office, Google Workspace · Platform: Instagram, TikTok, LinkedIn · Bahasa: Indonesia, Inggris",

  contact: {
    email: "keziaanatasya51@gmail.com",
    linkedin: "https://www.linkedin.com/in/kezia-anatasya",
    instagram: "", // opsional
    cv: "assets/CV-Kezia-Manalu.pdf",
    oldPortfolio: "" // link folder Drive portofolio lama (opsional), harus dibagikan publik
  },

  experience: [
    {
      id: "pansus",
      org: "Pansus Studio",
      role: "Social Media Specialist Intern",
      period: "Jun 2026 – Agu 2026",
      tags: ["LinkedIn", "Agency"],
      points: [
        "Mengelola konten LinkedIn, mulai dari penyiapan materi hingga unggah dan publikasi.",
        "Membuat konten LinkedIn dan menyiapkan materi sesuai tujuan konten yang telah ditentukan.",
        "Menyusun konten berorientasi engagement untuk mendorong interaksi audiens."
      ]
    },
    {
      id: "simetrie",
      org: "PT Simetrie Digital Agency",
      role: "Content Creative Intern",
      period: "Jan 2026 – Jun 2026",
      tags: ["Instagram", "TikTok", "Live host", "Agency"],
      points: [
        "Membantu tim mengembangkan ide konten kreatif dan strategi media sosial untuk branding dan digital marketing klien, termasuk klien skincare.",
        "Membantu perencanaan konten dan penulisan copywriting untuk Instagram dan TikTok klien.",
        "Berkolaborasi dengan tim kreatif mengembangkan konten promosi dan kampanye sesuai kebutuhan klien.",
        "Menjadi host live untuk brand klien dan mendukung aktivitas engagement audiens."
      ]
    },
    {
      id: "nabasa",
      org: "NABASA (Naposo Batak Unesa)",
      role: "Staf Internal · Podcast Production",
      period: "Feb 2024 – Feb 2025",
      tags: ["Podcast", "Spotify"],
      points: [
        "Merencanakan konten dan konsep episode podcast, ikut rekaman, serta mempublikasikan episode di Spotify."
      ]
    },
    {
      id: "event",
      org: "NABASA dan kegiatan mahasiswa lainnya",
      role: "MC, Moderator & Sponsorship Coordinator",
      period: "Agu 2024 – Des 2024",
      tags: ["Public speaking", "Event"],
      points: [
        "Menjadi koordinator acara sekaligus MC pada Makrab dan Welcome Party NABASA.",
        "Membawakan dan memoderatori acara akademik, organisasi, dan seminar serta menjaga keterlibatan audiens.",
        "Sponsorship coordinator: mencari sponsor untuk acara Natal."
      ]
    }
  ],

  /* kind menentukan gaya kartu: post | reels | audio | stage | research */
  projects: [
    {
      id: "simetrie",
      kind: "reels",
      title: "PT Simetrie Digital Agency",
      subtitle: "Content Creative Intern · Jan – Jun 2026",
      category: "Content Creation",
      sticker: "Pinned reels · viral",
      tone: "b",
      summary: "Ide konten, copywriting, dan live hosting untuk klien agency, termasuk reels @simetrie.id yang viral dan disematkan di profil.",
      context: "Magang di digital agency yang menangani branding dan digital marketing klien, termasuk klien skincare, di Instagram dan TikTok.",
      did: [
        "Mengembangkan ide konten kreatif dan strategi media sosial bersama tim.",
        "Membantu content planning dan menulis copywriting untuk Instagram dan TikTok klien.",
        "Mengembangkan konten promosi dan kampanye bersama tim kreatif.",
        "Menjadi host live untuk brand klien."
      ],
      result: "", // isi nanti, mis. "Reels ditonton 120 rb kali (insight Instagram)". Hanya angka yang ada buktinya.
      images: [], // screenshot reels/insight: "assets/projects/simetrie-reels.jpg"
      links: [
        { label: "Tonton reels yang viral", url: "https://www.instagram.com/reel/DYKDSklJ3hd/" },
        { label: "Profil @simetrie.id", url: "https://www.instagram.com/simetrie.id/reels/" }
      ]
    },
    {
      id: "pansus",
      kind: "post",
      title: "Pansus Studio",
      subtitle: "Social Media Specialist Intern · Jun – Agu 2026",
      category: "Social Media · LinkedIn",
      sticker: "Agency internship",
      tone: "a",
      summary: "Mengelola konten LinkedIn Pansus Studio dari penyiapan materi sampai publikasi.",
      context: "Konten LinkedIn yang disusun sesuai tujuan konten yang sudah ditentukan, dengan fokus mendorong interaksi audiens.",
      did: [
        "Menyiapkan materi dan membuat konten LinkedIn.",
        "Mengunggah dan mempublikasikan konten.",
        "Menyusun konten berorientasi engagement."
      ],
      result: "", // isi nanti jika ada bukti hasil
      images: [
        { src: "assets/projects/pansus-hut-ri-81.png", caption: "Postingan LinkedIn Pansus Studio: HUT ke-81 RI" }
      ],
      links: [{ label: "Lihat contoh postingan", url: "https://lnkd.in/p/dApDQHGX" }]
    },
    {
      id: "event",
      kind: "stage",
      title: "MC & Moderator",
      subtitle: "Plus koordinator acara & sponsorship",
      category: "Event & Public Speaking",
      sticker: "On stage",
      tone: "d",
      summary: "Membawakan dan memoderatori acara akademik, organisasi, rohani, dan seminar, dari rapat kerja sampai kompetisi seni dan olahraga. Juga mencari sponsor untuk acara Natal.",
      context: "Aktif sebagai MC dan moderator di NABASA dan kegiatan mahasiswa lainnya (Agu – Des 2024).",
      did: [
        "Koordinator acara sekaligus MC di Makrab dan Welcome Party NABASA.",
        "MC di Rapat Kerja dan DB Art and Sport Competition.",
        "Memoderatori acara akademik dan seminar serta menjaga keterlibatan audiens.",
        "MC di Retret UK3P, acara rohani.",
        "Sponsorship coordinator: mencari sponsor untuk acara Natal."
      ],
      result: "",
      images: [
        { src: "assets/projects/mc-db-art-sport.webp", caption: "MC di DB Art and Sport Competition, 5–6 Oktober" },
        { src: "assets/projects/mc-rapat-kerja.webp", caption: "MC di Rapat Kerja" },
        { src: "assets/projects/mc-acara.webp", caption: "MC di Retret UK3P (acara rohani)" }
      ],
      links: []
    },
    {
      id: "nabasa",
      kind: "audio",
      title: "SHASA Podcast · NABASA",
      subtitle: "Staf Internal · Feb 2024 – Feb 2025",
      category: "Podcast",
      sticker: "Now on Spotify",
      tone: "c",
      summary: "Podcaster di Eps. 3 \"Gemilang di Tanah Rantau\", sekaligus merencanakan konsep episode dan mempublikasikannya di Spotify.",
      context: "Podcast organisasi NABASA (Naposo Batak Unesa).",
      did: [
        "Menjadi podcaster (host) di Eps. 3: Gemilang di Tanah Rantau.",
        "Merencanakan konten dan konsep episode podcast.",
        "Ikut proses rekaman.",
        "Mempublikasikan episode di Spotify."
      ],
      result: "",
      images: [
        { src: "assets/projects/nabasa-cover.jpg", caption: "Cover Eps. 3: Gemilang di Tanah Rantau" }
      ],
      links: [{ label: "Dengarkan Eps. 3 di Spotify", url: "https://open.spotify.com/episode/5QxFWJTfezM3GOrUUG6QjZ" }]
    },
    {
      id: "cis",
      kind: "research",
      title: "Riset UI/UX Aplikasi CIS",
      subtitle: "Perumda Air Minum Surya Sembada Surabaya · Skripsi tim, Jun – Des 2025",
      category: "UI/UX Research · Publikasi",
      sticker: "Terbit di jurnal",
      tone: "e",
      summary: "Evaluasi kegunaan desain antarmuka aplikasi Sistem Informasi Pelanggan (CIS) dengan metode SUS, terbit di Sisfo: Jurnal Ilmiah Sistem Informasi.",
      context: "Skripsi tim: Evaluasi Kegunaan Desain Antarmuka Aplikasi Sistem Informasi Pelanggan Menggunakan Metode SUS.",
      did: [
        "Menganalisis ulasan Google Play dan mewawancarai pengguna CIS untuk mengidentifikasi masalah dan kebutuhan pengguna.",
        "Membuat prototipe high-fidelity di Figma dengan metode Design Thinking.",
        "Mengevaluasi prototipe dengan kuesioner SUS dan menyusun rekomendasi perbaikan antarmuka.",
        "Penulis pertama di publikasi jurnalnya."
      ],
      result: "Terbit sebagai: Manalu, K. A. C., Rahman, M. F. W., Syahputra, M. F. D., & Dhenabayu, R. (2026). Sisfo: Jurnal Ilmiah Sistem Informasi, 10(2), 544–554.",
      images: [
        { src: "assets/articles/jurnal-sisfo.png", caption: "Halaman artikel di Sisfo: Jurnal Ilmiah Sistem Informasi, Vol. 10 No. 2, Oktober 2026" }
      ], // tambahkan screenshot prototipe Figma jika ada
      links: [
        { label: "Baca di jurnal Sisfo", url: "https://ojs.unimal.ac.id/sisfo/article/view/28340" },
        { label: "DOI", url: "https://doi.org/10.29103/sisfo.v10i2.28340" }
      ]
    }
  ],

  /* Artikel/publikasi yang sudah terbit. Screenshot simpan di assets/articles/ */
  articles: [
    {
      title: "Usability Evaluation of Customer Information System Application Interface Design Using System Usability Scale (SUS) Method",
      outlet: "Sisfo: Jurnal Ilmiah Sistem Informasi · 10(2), 544–554",
      date: "Oktober 2026 · Penulis pertama · Jurnal terakreditasi SINTA 3",
      url: "https://ojs.unimal.ac.id/sisfo/article/view/28340",
      image: "assets/articles/jurnal-sisfo.png"
    }
  ]
};
