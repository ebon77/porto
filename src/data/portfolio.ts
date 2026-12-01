export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface HeroMetric {
  value: LocalizedText;
  label: LocalizedText;
}

export interface ProjectItem {
  id: string;
  number: string;
  shortTitle: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  role: LocalizedText;
  context: LocalizedText;
  period: LocalizedText;
  previewImage: string;
  previewAlt: LocalizedText;
  summary: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
  responsibilities: {
    id: string[];
    en: string[];
  };
  deliverables: {
    id: string[];
    en: string[];
  };
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface OrganizationItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  category: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: {
    id: string[];
    en: string[];
  };
}

export interface LanguageProficiency {
  name: LocalizedText;
  level: LocalizedText;
  code: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    shortBrand: string;
    brandSublabel: string;
    /**
     * Path foto profil utama di folder public/images/
     */
    profileImage: string;
    profileImageAlt: LocalizedText;
    statusBadge: LocalizedText;
    roleHeadline: LocalizedText;
    heroDisplayAccent: LocalizedText;
    heroDisplayTitle: LocalizedText;
    heroSummary: LocalizedText;
    location: LocalizedText;
    phoneDisplay: string;
    phoneHref: string;
    whatsappHref: string;
    email: string;
    githubUrl: string;
    githubHandle: string;
    linkedinUrl: string;
    linkedinHandle: string;
    cvFiles: {
      id: {
        path: string;
        filename: string;
        label: string;
      };
      en: {
        path: string;
        filename: string;
        label: string;
      };
    };
    heroMetrics: HeroMetric[];
  };
  about: {
    kicker: LocalizedText;
    heading: LocalizedText;
    accentWord: LocalizedText;
    biography: LocalizedText;
    secondaryParagraph: LocalizedText;
    highlights: {
      id: string[];
      en: string[];
    };
  };
  education: {
    kicker: LocalizedText;
    heading: LocalizedText;
    institution: string;
    city: LocalizedText;
    degree: LocalizedText;
    period: LocalizedText;
    semesterLabel: LocalizedText;
    /**
     * Isi properti `gpa` jika ingin menampilkan IPK secara langsung,
     * misalnya: "3.85 / 4.00". Biarkan null untuk menampilkan slot siap-isi.
     */
    gpa: string | null;
    gpaPlaceholderLabel: LocalizedText;
    researchFocusTitle: LocalizedText;
    researchFocusDescription: LocalizedText;
    courseworkTitle: LocalizedText;
    coursework: {
      id: string[];
      en: string[];
    };
  };
  skills: {
    kicker: LocalizedText;
    heading: LocalizedText;
    accentWord: LocalizedText;
    intro: LocalizedText;
    coreCompetenciesTitle: LocalizedText;
    coreCompetencies: {
      id: string[];
      en: string[];
    };
    technicalGroups: SkillGroup[];
    languagesTitle: LocalizedText;
    languages: LanguageProficiency[];
  };
  projects: {
    kicker: LocalizedText;
    heading: LocalizedText;
    accentWord: LocalizedText;
    intro: LocalizedText;
    items: ProjectItem[];
  };
  organizations: {
    kicker: LocalizedText;
    heading: LocalizedText;
    accentWord: LocalizedText;
    intro: LocalizedText;
    periodRange: LocalizedText;
    items: OrganizationItem[];
  };
  contact: {
    kicker: LocalizedText;
    heading: LocalizedText;
    accentWord: LocalizedText;
    intro: LocalizedText;
    availabilityNote: LocalizedText;
  };
  ui: {
    nav: {
      about: LocalizedText;
      projects: LocalizedText;
      experience: LocalizedText;
      skills: LocalizedText;
      contact: LocalizedText;
      cvButton: LocalizedText;
      menuOpen: LocalizedText;
      menuClose: LocalizedText;
    };
    hero: {
      exploreProjects: LocalizedText;
      downloadCv: LocalizedText;
      replacePhotoHint: LocalizedText;
    };
    cvModal: {
      title: LocalizedText;
      subtitle: LocalizedText;
      chooseVersion: LocalizedText;
      previewPdf: LocalizedText;
      downloadPdf: LocalizedText;
      checking: LocalizedText;
      missingTitle: LocalizedText;
      missingDesc: LocalizedText;
      uploadPathLabel: LocalizedText;
      openAtsPreview: LocalizedText;
      printAtsCv: LocalizedText;
      close: LocalizedText;
      atsBadge: LocalizedText;
    };
    projects: {
      viewDetails: LocalizedText;
      visitLive: LocalizedText;
      roleLabel: LocalizedText;
      periodLabel: LocalizedText;
      techStackLabel: LocalizedText;
      keyHighlightsLabel: LocalizedText;
      responsibilitiesLabel: LocalizedText;
      deliverablesLabel: LocalizedText;
      closeModal: LocalizedText;
    };
    contact: {
      directChannels: LocalizedText;
      copy: LocalizedText;
      copied: LocalizedText;
      openLink: LocalizedText;
      chatWhatsapp: LocalizedText;
      sendEmail: LocalizedText;
      locationLabel: LocalizedText;
      phoneLabel: LocalizedText;
      emailLabel: LocalizedText;
      formTitle: LocalizedText;
      formSubtitle: LocalizedText;
      nameLabel: LocalizedText;
      namePlaceholder: LocalizedText;
      emailInputLabel: LocalizedText;
      emailPlaceholder: LocalizedText;
      subjectLabel: LocalizedText;
      subjectPlaceholder: LocalizedText;
      messageLabel: LocalizedText;
      messagePlaceholder: LocalizedText;
      submitButton: LocalizedText;
      successTitle: LocalizedText;
      successBody: LocalizedText;
      sendAnother: LocalizedText;
      openMailClient: LocalizedText;
      validationRequired: LocalizedText;
      validationEmail: LocalizedText;
    };
    footer: {
      tagline: LocalizedText;
      rights: LocalizedText;
      backToTop: LocalizedText;
    };
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Muhammad Shabran",
    shortBrand: "MUHAMMAD SHABRAN",
    brandSublabel: "D4 TI • POLINEMA",
    profileImage: "/images/porto_profile.png",
    profileImageAlt: {
      id: "Foto profil editorial Muhammad Shabran",
      en: "Editorial portrait of Muhammad Shabran",
    },
    statusBadge: {
      id: "Terbuka untuk Peluang Magang (Internship)",
      en: "Open to Internship Opportunities",
    },
    roleHeadline: {
      id: "Mahasiswa Sarjana Terapan (D4) Teknik Informatika — Politeknik Negeri Malang | Web & Mobile Developer, Machine Learning & Computer Vision Enthusiast",
      en: "Applied Bachelor (D4) Student in Informatics Engineering — Politeknik Negeri Malang | Web & Mobile Developer, Machine Learning & Computer Vision Enthusiast",
    },
    heroDisplayAccent: {
      id: "Informatics & AI",
      en: "Informatics & AI",
    },
    heroDisplayTitle: {
      id: "PORTOFOLIO",
      en: "PORTFOLIO",
    },
    heroSummary: {
      id: "Berfokus pada perancangan solusi perangkat lunak end-to-end, integrasi machine learning & computer vision, analisis sistem (SKPL/UML), serta kepemimpinan organisasi kemahasiswaan.",
      en: "Focused on designing end-to-end software solutions, integrating machine learning & computer vision models, authoring system analysis (SRS/UML), and leading student organizations.",
    },
    location: {
      id: "Malang, Jawa Timur, Indonesia",
      en: "Malang, East Java, Indonesia",
    },
    phoneDisplay: "+62 851-6263-2677",
    phoneHref: "tel:+6285162632677",
    whatsappHref: "https://wa.me/6285162632677",
    email: "muhammadshabran77@gmail.com",
    githubUrl: "https://github.com/ebon77",
    githubHandle: "github.com/ebon77",
    linkedinUrl: "https://www.linkedin.com/in/muhammad-shabran-6b77783b6",
    linkedinHandle: "linkedin.com/in/muhammad-shabran-6b77783b6",
    cvFiles: {
      id: {
        path: "/cv/CV_Muhammad_Shabran_ID.pdf",
        filename: "CV_Muhammad_Shabran_ID.pdf",
        label: "CV Bahasa Indonesia (PDF)",
      },
      en: {
        path: "/cv/CV_Muhammad_Shabran_EN.pdf",
        filename: "CV_Muhammad_Shabran_EN.pdf",
        label: "CV English Version (PDF)",
      },
    },
    heroMetrics: [
      {
        value: {
          id: "2024 – Sekarang",
          en: "2024 – Present",
        },
        label: {
          id: "Semester 5 • D4 Teknik Informatika",
          en: "Semester 5 • D4 Informatics Engineering",
        },
      },
      {
        value: {
          id: "2+ Proyek",
          en: "2+ Projects",
        },
        label: {
          id: "Sistem Web, Mobile & AI / CV",
          en: "Web, Mobile & AI / CV Systems",
        },
      },
      {
        value: {
          id: "3+ Peran",
          en: "3+ Roles",
        },
        label: {
          id: "Kepemimpinan Organisasi Kampus",
          en: "Campus Leadership & PR Roles",
        },
      },
      {
        value: {
          id: "Malang",
          en: "Malang",
        },
        label: {
          id: "Jawa Timur, Indonesia",
          en: "East Java, Indonesia",
        },
      },
    ],
  },
  about: {
    kicker: {
      id: "01 • PROFIL & LATAR BELAKANG",
      en: "01 • PROFILE & BACKGROUND",
    },
    heading: {
      id: "TENTANG SAYA",
      en: "ABOUT ME",
    },
    accentWord: {
      id: "Ringkasan",
      en: "Editorial",
    },
    biography: {
      id: "Muhammad Shabran adalah mahasiswa semester 5 Program Studi Sarjana Terapan (D4) Teknik Informatika di Politeknik Negeri Malang yang berpengalaman membangun aplikasi web dan mobile, mengintegrasikan model machine learning dan computer vision, menyusun dokumentasi analisis sistem (SKPL/UML), serta memimpin tim dan organisasi mahasiswa.",
      en: "Muhammad Shabran is a 5th-semester Applied Bachelor (D4) Informatics Engineering student at Politeknik Negeri Malang experienced in building web and mobile applications, integrating machine learning and computer vision models, authoring system analysis documentation (SRS/UML), and leading student teams and organizations.",
    },
    secondaryParagraph: {
      id: "Terbiasa bekerja secara terstruktur mulai dari perumusan spesifikasi kebutuhan perangkat lunak, perancangan antarmuka dan basis data, hingga implementasi aplikasi dan koordinasi lintas divisi.",
      en: "Accustomed to working systematically from software requirement specifications, interface and database design, to end-to-end implementation and cross-divisional team coordination.",
    },
    highlights: {
      id: [
        "Pengembangan aplikasi end-to-end berbasis Web (Laravel/Filament) & Mobile (Flutter/SQLite)",
        "Integrasi Machine Learning & Computer Vision (PCVK) ke dalam produk nyata",
        "Penyusunan dokumentasi SKPL/SRS, diagram UML, dan panduan pengguna berbasis peran",
        "Kepemimpinan aktif di organisasi kemahasiswaan & pengabdian masyarakat",
      ],
      en: [
        "End-to-end Web (Laravel/Filament) & Mobile (Flutter/SQLite) application development",
        "Integration of Machine Learning & Computer Vision (PCVK) into real-world products",
        "System documentation authoring (SRS/SKPL, UML diagrams, and role-based user guides)",
        "Active leadership across campus organizations & community outreach programs",
      ],
    },
  },
  education: {
    kicker: {
      id: "PENDIDIKAN TINGGI",
      en: "ACADEMIC EDUCATION",
    },
    heading: {
      id: "PENDIDIKAN",
      en: "EDUCATION",
    },
    institution: "Politeknik Negeri Malang (Polinema)",
    city: {
      id: "Malang, Jawa Timur",
      en: "Malang, East Java",
    },
    degree: {
      id: "Sarjana Terapan (D4) Teknik Informatika",
      en: "Applied Bachelor (D4) in Informatics Engineering",
    },
    period: {
      id: "2024 – Sekarang",
      en: "2024 – Present",
    },
    semesterLabel: {
      id: "Mahasiswa Aktif Semester 5",
      en: "Active 5th-Semester Student",
    },
    gpa: null,
    gpaPlaceholderLabel: {
      id: "Slot IPK tersedia (dapat diisi pada src/data/portfolio.ts)",
      en: "GPA slot ready (configurable in src/data/portfolio.ts)",
    },
    researchFocusTitle: {
      id: "Fokus Riset & Peminatan Akademik",
      en: "Academic & Research Focus",
    },
    researchFocusDescription: {
      id: "Ketertarikan dan pendalaman pada Sistem Pendukung Keputusan (SPK) serta riset di Laboratorium Teknologi Data (Lab DT), mencakup pengolahan data terstruktur, pemodelan analitik, dan pengembangan perangkat lunak berbasis kecerdasan komputasional.",
      en: "Focused interest and learning in Decision Support Systems (DSS) and the Data Technology Laboratory (Lab DT), spanning structured data pipelines, analytical modeling, and computationally intelligent software engineering.",
    },
    courseworkTitle: {
      id: "Mata Kuliah Relevan",
      en: "Relevant Coursework",
    },
    coursework: {
      id: [
        "Pemrograman Mobile",
        "Pengolahan Citra dan Visi Komputer (PCVK)",
        "Machine Learning",
        "Business Intelligence (BI)",
        "Penjaminan Mutu Perangkat Lunak",
        "Pemrograman Web Lanjut",
        "Analisis & Desain Berorientasi Objek",
        "Statistik Komputasi",
      ],
      en: [
        "Mobile Programming",
        "Image Processing & Computer Vision (PCVK)",
        "Machine Learning",
        "Business Intelligence (BI)",
        "Software Quality Assurance",
        "Advanced Web Programming",
        "Object-Oriented Analysis & Design",
        "Computational Statistics",
      ],
    },
  },
  skills: {
    kicker: {
      id: "02 • KOMPETENSI & TEKNOLOGI",
      en: "02 • COMPETENCIES & STACK",
    },
    heading: {
      id: "KEAHLIAN",
      en: "SKILLS",
    },
    accentWord: {
      id: "Core & Technical",
      en: "Core & Technical",
    },
    intro: {
      id: "Kombinasi kompetensi rekayasa perangkat lunak, pemodelan kecerdasan buatan, analisis sistem, serta kemampuan komunikasi dan koordinasi tim.",
      en: "A structured blend of software engineering, AI modeling, system analysis, and cross-functional team leadership.",
    },
    coreCompetenciesTitle: {
      id: "Kompetensi Utama (Core Competencies)",
      en: "Core Competencies",
    },
    coreCompetencies: {
      id: [
        "Pengembangan Perangkat Lunak",
        "Aplikasi Mobile & Web",
        "Machine Learning & Computer Vision",
        "Analisis Sistem (SKPL/UML)",
        "Kepemimpinan Tim",
        "Public Speaking",
        "Public Relations",
        "Koordinasi Proyek",
      ],
      en: [
        "Software Development",
        "Mobile & Web Applications",
        "Machine Learning & Computer Vision",
        "System Analysis (SRS/UML)",
        "Team Leadership",
        "Public Speaking",
        "Public Relations",
        "Project Coordination",
      ],
    },
    technicalGroups: [
      {
        id: "programming-languages",
        title: {
          id: "Bahasa Pemrograman",
          en: "Programming Languages",
        },
        subtitle: {
          id: "Fondasi pengembangan web, mobile, skrip data, dan query relasional.",
          en: "Core languages for web, mobile, data scripting, and relational queries.",
        },
        items: {
          id: ["Dart", "PHP", "Python", "SQL", "JavaScript", "HTML", "CSS"],
          en: ["Dart", "PHP", "Python", "SQL", "JavaScript", "HTML", "CSS"],
        },
      },
      {
        id: "web-mobile-data",
        title: {
          id: "Web, Mobile & Data",
          en: "Web, Mobile & Data",
        },
        subtitle: {
          id: "Framework aplikasi, AI/CV terapan, dan analitik teknologi data.",
          en: "Application frameworks, applied AI/CV, and data technology tooling.",
        },
        items: {
          id: [
            "Flutter",
            "Laravel",
            "Filament",
            "SQLite",
            "Machine Learning",
            "Computer Vision (PCVK)",
            "Sistem Pendukung Keputusan (SPK)",
            "Pentaho Data Integration",
            "Power BI",
          ],
          en: [
            "Flutter",
            "Laravel",
            "Filament",
            "SQLite",
            "Machine Learning",
            "Computer Vision (PCVK)",
            "Decision Support Systems (DSS)",
            "Pentaho Data Integration",
            "Power BI",
          ],
        },
      },
      {
        id: "tools-platforms",
        title: {
          id: "Tools & Platform",
          en: "Tools & Platforms",
        },
        subtitle: {
          id: "Lingkungan pengembangan, kolaborasi versi, desain UI, dan pemodelan sistem.",
          en: "Development environments, version control, UI design, and system modeling.",
        },
        items: {
          id: [
            "Git",
            "GitHub",
            "Android Studio",
            "Visual Studio Code",
            "Google Colab",
            "Draw.io",
            "Figma",
            "Canva",
          ],
          en: [
            "Git",
            "GitHub",
            "Android Studio",
            "Visual Studio Code",
            "Google Colab",
            "Draw.io",
            "Figma",
            "Canva",
          ],
        },
      },
    ],
    languagesTitle: {
      id: "Kemampuan Bahasa",
      en: "Languages",
    },
    languages: [
      {
        name: {
          id: "Bahasa Indonesia",
          en: "Indonesian",
        },
        level: {
          id: "Penutur Asli (Native)",
          en: "Native Speaker",
        },
        code: "ID",
      },
      {
        name: {
          id: "Bahasa Inggris",
          en: "English",
        },
        level: {
          id: "Menengah (Intermediate)",
          en: "Intermediate",
        },
        code: "EN",
      },
    ],
  },
  projects: {
    kicker: {
      id: "03 • KARYA & REKAYASA SISTEM",
      en: "03 • SELECTED ENGINEERING WORK",
    },
    heading: {
      id: "PROYEK",
      en: "PROJECTS",
    },
    accentWord: {
      id: "Featured",
      en: "Featured",
    },
    intro: {
      id: "Proyek pengembangan sistem nyata yang memadukan implementasi aplikasi web/mobile, integrasi model kecerdasan buatan, serta dokumentasi analisis perangkat lunak.",
      en: "Real-world engineering projects uniting web/mobile delivery, applied AI integration, and structured software analysis documentation.",
    },
    items: [
      {
        id: "roastmate",
        number: "01",
        shortTitle: "Roastmate",
        title: {
          id: "Roastmate — Aplikasi Klasifikasi Tingkat Sangrai Kopi & Rekomendasi Seduh",
          en: "Roastmate — Coffee Roast Level Classification & Brew Recommendation App",
        },
        subtitle: {
          id: "Aplikasi Mobile Flutter dengan Computer Vision & Machine Learning",
          en: "Flutter Mobile App Powered by Computer Vision & Machine Learning",
        },
        role: {
          id: "Mobile & Computer Vision Developer",
          en: "Mobile & Computer Vision Developer",
        },
        context: {
          id: "Proyek Tim, Politeknik Negeri Malang",
          en: "Team Project, Politeknik Negeri Malang",
        },
        period: {
          id: "Agustus – Desember 2026",
          en: "August – December 2026",
        },
        previewImage: "/images/porto_roasrmate.png",
        previewAlt: {
          id: "Pratinjau antarmuka aplikasi mobile Roastmate untuk klasifikasi sangrai kopi",
          en: "Roastmate mobile application UI preview for coffee roast level classification",
        },
        summary: {
          id: "Aplikasi mobile berbasis Flutter yang dirancang untuk mengklasifikasikan tingkat kematangan sangrai (roasting profile) biji kopi secara otomatis dan menyajikan rekomendasi parameter penyeduhan yang presisi.",
          en: "A Flutter-based mobile application designed to automatically classify coffee bean roasting profiles and deliver tailored brewing parameter recommendations.",
        },
        highlights: {
          id: [
            "Mengembangkan aplikasi mobile berbasis Flutter untuk mengklasifikasikan tingkat kematangan sangrai (roasting profile) biji kopi dan memberikan rekomendasi parameter penyeduhan secara otomatis.",
            "Mengintegrasikan model klasifikasi Machine Learning dan Computer Vision bersama tim ke dalam aplikasi mobile.",
            "Merancang dan mengimplementasikan basis data lokal SQLite, sistem autentikasi pengguna, fitur pembuatan resep seduh kustom, serta katalog varietas kopi dengan tipografi antarmuka yang terukur.",
          ],
          en: [
            "Developed a Flutter-based mobile application to classify coffee bean roasting profiles and automatically generate brewing parameter recommendations.",
            "Collaborated with the team to integrate Machine Learning and Computer Vision classification models directly into the mobile workflow.",
            "Designed and implemented local SQLite persistence, user authentication, custom brew recipe creation, and a coffee variety catalog with carefully calibrated UI typography.",
          ],
        },
        responsibilities: {
          id: [
            "Membangun arsitektur antarmuka dan alur navigasi aplikasi Flutter yang responsif.",
            "Menghubungkan pipeline input citra biji kopi dengan model klasifikasi ML & Computer Vision.",
            "Merancang skema tabel SQLite untuk penyimpanan akun pengguna, riwayat pemindaian, dan resep seduh kustom.",
          ],
          en: [
            "Built responsive Flutter interface architecture and user navigation flows.",
            "Connected coffee bean image capture pipelines to ML & Computer Vision classification outputs.",
            "Architected SQLite schemas for user accounts, scan history, and custom brewing recipes.",
          ],
        },
        deliverables: {
          id: [
            "Aplikasi Mobile Flutter (Android)",
            "Integrasi Model Klasifikasi Roast Profile",
            "Skema Database SQLite & Autentikasi Lokal",
            "Katalog Varietas Kopi & Custom Brew Builder",
          ],
          en: [
            "Flutter Mobile Application (Android)",
            "Roast Profile Classification Model Integration",
            "SQLite Database Schema & Local Authentication",
            "Coffee Variety Catalog & Custom Brew Builder",
          ],
        },
        techStack: [
          "Flutter",
          "Dart",
          "Machine Learning",
          "Computer Vision",
          "SQLite",
          "Authentication",
        ],
      },
      {
        id: "magangin",
        number: "02",
        shortTitle: "Magangin",
        title: {
          id: "Magangin — Platform Manajemen & Pendaftaran Magang Mahasiswa JTI Polinema",
          en: "Magangin — JTI Polinema Student Internship Registration & Management Platform",
        },
        subtitle: {
          id: "Platform Web Full-Stack & Sistem Dokumentasi SKPL / UML",
          en: "Full-Stack Web Platform & SRS / UML System Documentation",
        },
        role: {
          id: "Full-Stack Web Developer & System Analyst",
          en: "Full-Stack Web Developer & System Analyst",
        },
        context: {
          id: "Proyek Tim, Politeknik Negeri Malang",
          en: "Team Project, Politeknik Negeri Malang",
        },
        period: {
          id: "Februari – Juni 2026",
          en: "February – June 2026",
        },
        previewImage: "/images/porto_magangin.png",
        previewAlt: {
          id: "Pratinjau dashboard platform web Magangin JTI Polinema",
          en: "Magangin JTI Polinema web platform dashboard preview",
        },
        summary: {
          id: "Platform berbasis web (magangin-site.web.id) untuk mendigitalisasi alur pendaftaran, pelacakan logbook mingguan, dan administrasi magang mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Malang.",
          en: "A production web platform (magangin-site.web.id) built to digitalize internship registration, weekly logbook tracking, and academic administration for Information Technology students at Polinema.",
        },
        highlights: {
          id: [
            "Membangun platform berbasis web (https://magangin-site.web.id) untuk mendigitalisasi proses pendaftaran, pelacakan logbook, dan administrasi magang mahasiswa Jurusan Teknologi Informasi Polinema.",
            "Menyusun dokumen Spesifikasi Kebutuhan Perangkat Lunak (SKPL / SRS), merancang diagram UML dan alur UI/UX, serta membuat buku panduan pengguna (user guidebook) berbasis peran (role-based).",
          ],
          en: [
            "Built a web-based platform (https://magangin-site.web.id) to digitalize internship registration, logbook tracking, and administrative workflows for Information Technology students at Polinema.",
            "Authored the Software Requirements Specification (SRS / SKPL), designed UML diagrams and UI/UX user flows, and produced a role-based user guidebook.",
          ],
        },
        responsibilities: {
          id: [
            "Mengembangkan fitur frontend dan backend untuk modul pendaftaran, logbook, dan manajemen peran.",
            "Menyusun dokumen SKPL/SRS lengkap sebagai acuan standar kualitas rekayasa perangkat lunak.",
            "Memodelkan Use Case, Activity Diagram, Class Diagram (UML), serta merancang panduan operasional tiap peran pengguna.",
          ],
          en: [
            "Developed full-stack features covering internship registration, logbook monitoring, and role management.",
            "Prepared formal SRS / SKPL documentation aligned with software engineering quality standards.",
            "Modeled Use Case, Activity, and Class Diagrams (UML) alongside role-based operational guidebooks.",
          ],
        },
        deliverables: {
          id: [
            "Platform Web Live (magangin-site.web.id)",
            "Dokumen SKPL / SRS Resmi",
            "Diagram UML & Alur UI/UX",
            "Buku Panduan Pengguna Berbasis Peran",
          ],
          en: [
            "Live Web Platform (magangin-site.web.id)",
            "Formal SRS / SKPL Specification Document",
            "UML Diagrams & UI/UX Flow Architecture",
            "Role-Based User Guidebook",
          ],
        },
        techStack: [
          "Laravel",
          "PHP",
          "SQL",
          "SKPL / SRS",
          "UML",
          "UI/UX",
          "Web Platform",
        ],
        liveUrl: "https://magangin-site.web.id",
      },
    ],
  },
  organizations: {
    kicker: {
      id: "04 • KEPEMIMPINAN & KONTRIBUSI",
      en: "04 • LEADERSHIP & CAMPUS IMPACT",
    },
    heading: {
      id: "PENGALAMAN ORGANISASI",
      en: "ORGANIZATIONS",
    },
    accentWord: {
      id: "Leadership",
      en: "Leadership",
    },
    intro: {
      id: "Rekam jejak kepemimpinan organisasi kemahasiswaan, pengajaran literasi masyarakat, dan manajemen hubungan publik selama masa perkuliahan.",
      en: "Track record of student organization leadership, community literacy teaching, and public relations management throughout university.",
    },
    periodRange: {
      id: "2024 – Sekarang",
      en: "2024 – Present",
    },
    items: [
      {
        id: "rispol-kaderisasi",
        role: {
          id: "Ketua Bidang Kaderisasi",
          en: "Head of Cadre Development Division",
        },
        organization: {
          id: "UKM Kerohanian Islam (RISPOL) Politeknik Negeri Malang",
          en: "UKM Kerohanian Islam (RISPOL) Politeknik Negeri Malang",
        },
        period: {
          id: "Januari 2026 – Sekarang",
          en: "January 2026 – Present",
        },
        category: {
          id: "Kepemimpinan Organisasi",
          en: "Organizational Leadership",
        },
        highlights: {
          id: [
            "Memimpin perencanaan, pelaksanaan, dan evaluasi program pembinaan anggota serta pengembangan kepemimpinan di seluruh organisasi.",
            "Berkoordinasi lintas bidang untuk memperkuat keterlibatan aktif anggota dan keberlanjutan regenerasi kepengurusan.",
          ],
          en: [
            "Led the planning, execution, and evaluation of member development and leadership training programs across the organization.",
            "Coordinated across divisions to strengthen active member engagement and ensure sustainable leadership regeneration.",
          ],
        },
      },
      {
        id: "polinema-mengajar",
        role: {
          id: "Staff & Panitia Hubungan Masyarakat (Sie Humas)",
          en: "Staff & Public Relations Committee (Sie Humas)",
        },
        organization: {
          id: "Polinema Mengajar",
          en: "Polinema Mengajar",
        },
        period: {
          id: "Desember 2025 – Oktober 2026",
          en: "December 2025 – October 2026",
        },
        category: {
          id: "Pengajaran & Pengabdian Masyarakat",
          en: "Teaching & Community Outreach",
        },
        highlights: {
          id: [
            "Mengajar literasi dasar dan mata pelajaran akademik kepada anak-anak di rumah belajar lokal di Malang.",
            "Mengelola hubungan eksternal, publikasi, dan dokumentasi sebagai Sie Humas pada program pengabdian masyarakat Study Visit 2026 di Panti Asuhan Al-Kaaf, Malang.",
          ],
          en: [
            "Taught foundational literacy and academic subjects to children at local community learning centers in Malang.",
            "Managed external relations, publicity, and event documentation as Public Relations Committee (Sie Humas) for the Study Visit 2026 outreach program at Al-Kaaf Orphanage, Malang.",
          ],
        },
      },
      {
        id: "imkobi-humas",
        role: {
          id: "Ketua Bidang Humas & Infokom",
          en: "Head of Public Relations & Infocom Division",
        },
        organization: {
          id: "Ikatan Mahasiswa Kota Bima - Malang (IMKOBI Malang)",
          en: "Ikatan Mahasiswa Kota Bima - Malang (IMKOBI Malang)",
        },
        period: {
          id: "Mei 2025 – Sekarang",
          en: "May 2025 – Present",
        },
        category: {
          id: "Komunikasi Publik & Media",
          en: "Public Relations & Digital Media",
        },
        highlights: {
          id: [
            "Mengarahkan strategi komunikasi publik, pengelolaan media sosial, serta produksi konten digital edukatif.",
            "Menjaga komunikasi internal antaranggota serta membangun kemitraan eksternal dengan organisasi mahasiswa daerah di Malang.",
          ],
          en: [
            "Directed public communication strategies, social media management, and educational digital content production.",
            "Maintained internal member communication while building external partnerships with regional student organizations in Malang.",
          ],
        },
      },
    ],
  },
  contact: {
    kicker: {
      id: "05 • KOLABORASI & PELUANG MAGANG",
      en: "05 • COLLABORATION & INTERNSHIPS",
    },
    heading: {
      id: "MARI TERHUBUNG",
      en: "LET'S CONNECT",
    },
    accentWord: {
      id: "Let's Connect",
      en: "Let's Connect",
    },
    intro: {
      id: "Terbuka untuk peluang magang (internship) di bidang Web Development, Mobile Development (Flutter), Machine Learning / Computer Vision, dan System Analysis. Hubungi langsung melalui saluran di bawah atau kirimkan pesan Anda.",
      en: "Open to internship opportunities in Web Development, Mobile Development (Flutter), Machine Learning / Computer Vision, and System Analysis. Reach out directly via the channels below or send a message.",
    },
    availabilityNote: {
      id: "Siap berdiskusi untuk kebutuhan internship mulai semester berjalan maupun proyek kolaborasi teknis.",
      en: "Available to discuss upcoming internship placements as well as collaborative technical projects.",
    },
  },
  ui: {
    nav: {
      about: {
        id: "Tentang & Pendidikan",
        en: "About & Education",
      },
      projects: {
        id: "Proyek",
        en: "Projects",
      },
      experience: {
        id: "Organisasi",
        en: "Organizations",
      },
      skills: {
        id: "Keahlian",
        en: "Skills",
      },
      contact: {
        id: "Kontak",
        en: "Contact",
      },
      cvButton: {
        id: "Lihat / Unduh CV",
        en: "View / Download CV",
      },
      menuOpen: {
        id: "Buka menu navigasi",
        en: "Open navigation menu",
      },
      menuClose: {
        id: "Tutup menu navigasi",
        en: "Close navigation menu",
      },
    },
    hero: {
      exploreProjects: {
        id: "Jelajahi Proyek",
        en: "Explore Projects",
      },
      downloadCv: {
        id: "Unduh CV",
        en: "Download CV",
      },
      replacePhotoHint: {
        id: "Muhammad Shabran • D4 Teknik Informatika",
        en: "Muhammad Shabran • Informatics Engineering",
      },
    },
    cvModal: {
      title: {
        id: "Pusat Dokumen CV (PDF)",
        en: "Resume / CV Center (PDF)",
      },
      subtitle: {
        id: "Pilih versi Bahasa Indonesia atau Bahasa Inggris untuk pratinjau langsung atau unduh berkas.",
        en: "Choose the Indonesian or English version to preview directly or download the document.",
      },
      chooseVersion: {
        id: "Pilih Bahasa CV",
        en: "Select CV Language",
      },
      previewPdf: {
        id: "Pratinjau PDF",
        en: "Preview PDF",
      },
      downloadPdf: {
        id: "Unduh PDF",
        en: "Download PDF",
      },
      checking: {
        id: "Memeriksa berkas...",
        en: "Checking file...",
      },
      missingTitle: {
        id: "File PDF statis belum diunggah ke folder proyek",
        en: "Static PDF file has not been uploaded yet",
      },
      missingDesc: {
        id: "Anda tetap dapat melihat dan mencetak Ringkasan CV ATS di bawah ini sebagai PDF, atau mengunggah berkas resmi Anda ke direktori berikut:",
        en: "You can still view and print the ATS Resume Summary below as a PDF, or upload your official PDF file to the following path:",
      },
      uploadPathLabel: {
        id: "Lokasi target file:",
        en: "Target file path:",
      },
      openAtsPreview: {
        id: "Lihat Pratinjau CV ATS",
        en: "Open ATS CV Preview",
      },
      printAtsCv: {
        id: "Cetak / Simpan PDF",
        en: "Print / Save as PDF",
      },
      close: {
        id: "Tutup",
        en: "Close",
      },
      atsBadge: {
        id: "PRATINJAU CV ATS",
        en: "ATS CV PREVIEW",
      },
    },
    projects: {
      viewDetails: {
        id: "Lihat Detail Proyek",
        en: "View Project Details",
      },
      visitLive: {
        id: "Kunjungi Website",
        en: "Visit Live Site",
      },
      roleLabel: {
        id: "Peran & Konteks",
        en: "Role & Context",
      },
      periodLabel: {
        id: "Periode Pengerjaan",
        en: "Timeline",
      },
      techStackLabel: {
        id: "Teknologi & Metodologi",
        en: "Tech Stack & Methodology",
      },
      keyHighlightsLabel: {
        id: "Poin Pencapaian Utama",
        en: "Key Highlights",
      },
      responsibilitiesLabel: {
        id: "Tanggung Jawab Teknis",
        en: "Technical Responsibilities",
      },
      deliverablesLabel: {
        id: "Luaran Utama (Deliverables)",
        en: "Key Deliverables",
      },
      closeModal: {
        id: "Tutup Detail",
        en: "Close Details",
      },
    },
    contact: {
      directChannels: {
        id: "Saluran Kontak Langsung",
        en: "Direct Contact Channels",
      },
      copy: {
        id: "Salin",
        en: "Copy",
      },
      copied: {
        id: "Tersalin",
        en: "Copied",
      },
      openLink: {
        id: "Buka Profil",
        en: "Open Profile",
      },
      chatWhatsapp: {
        id: "Chat WhatsApp",
        en: "WhatsApp Chat",
      },
      sendEmail: {
        id: "Kirim Email",
        en: "Send Email",
      },
      locationLabel: {
        id: "Domisili",
        en: "Location",
      },
      phoneLabel: {
        id: "Telepon / WhatsApp",
        en: "Phone / WhatsApp",
      },
      emailLabel: {
        id: "Email",
        en: "Email",
      },
      formTitle: {
        id: "Kirim Pesan atau Tawaran Magang",
        en: "Send a Message or Internship Inquiry",
      },
      formSubtitle: {
        id: "Isi formulir di bawah ini untuk memulai percakapan profesional.",
        en: "Fill out the form below to start a professional conversation.",
      },
      nameLabel: {
        id: "Nama Lengkap",
        en: "Full Name",
      },
      namePlaceholder: {
        id: "Contoh: Budi Santoso — HR Tech Recruiter",
        en: "e.g., Alex Morgan — Technical Recruiter",
      },
      emailInputLabel: {
        id: "Alamat Email",
        en: "Email Address",
      },
      emailPlaceholder: {
        id: "nama@perusahaan.com",
        en: "name@company.com",
      },
      subjectLabel: {
        id: "Subjek / Kebutuhan Internship",
        en: "Subject / Internship Role",
      },
      subjectPlaceholder: {
        id: "Contoh: Tawaran Magang Web / Mobile / AI Engineer",
        en: "e.g., Internship Opportunity — Web / Mobile / AI Engineer",
      },
      messageLabel: {
        id: "Pesan",
        en: "Message",
      },
      messagePlaceholder: {
        id: "Ceritakan singkat posisi magang, proyek, atau jadwal diskusi yang diinginkan...",
        en: "Share details about the internship position, project scope, or preferred schedule...",
      },
      submitButton: {
        id: "Kirim Pesan",
        en: "Send Message",
      },
      successTitle: {
        id: "Pesan siap dikirim & telah dikonfirmasi!",
        en: "Message prepared & confirmed!",
      },
      successBody: {
        id: "Terima kasih telah menghubungi Muhammad Shabran. Anda juga dapat langsung meneruskan pesan ini melalui aplikasi email default Anda atau WhatsApp.",
        en: "Thank you for reaching out to Muhammad Shabran. You can also forward this message directly via your email client or WhatsApp.",
      },
      sendAnother: {
        id: "Tulis Pesan Lain",
        en: "Write Another Message",
      },
      openMailClient: {
        id: "Lanjutkan via Aplikasi Email",
        en: "Open in Email Client",
      },
      validationRequired: {
        id: "Mohon lengkapi semua kolom yang wajib diisi.",
        en: "Please complete all required fields.",
      },
      validationEmail: {
        id: "Format alamat email belum valid.",
        en: "Please enter a valid email address.",
      },
    },
    footer: {
      tagline: {
        id: "Portofolio Editorial & Rekayasa Perangkat Lunak — Malang, Indonesia",
        en: "Editorial Software Engineering Portfolio — Malang, Indonesia",
      },
      rights: {
        id: "Hak cipta dilindungi.",
        en: "All rights reserved.",
      },
      backToTop: {
        id: "Kembali ke Atas",
        en: "Back to Top",
      },
    },
  },
};
