import type { GalleryItem, SiteSettings } from '../types/ppdb';

export const DEFAULT_IMAGES = {
  hero: '/src/assets/images/hero_rumah_quran_clean_1795068808426.jpg',
  tkq: '/src/assets/images/jenjang_tkq_activity_1795068459935.jpg',
  sdit: '/src/assets/images/jenjang_sdit_ummi_1795068459094.jpg',
  mdtu: '/src/assets/images/jenjang_mdtu_study_1795068458911.jpg',
  wisuda: '/src/assets/images/gallery_wisuda_clean_1795068808929.jpg',
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  institutionName: "Rumah Qur'an Temi",
  foundationName: 'Yayasan Lebah Sentolo',
  academicYear: '2027/2028',
  logoDataUrl: '',
  bannerImageUrl: DEFAULT_IMAGES.hero,
  heroTitle: "Membangun Generasi Qur'ani, Cerdas dan Berakhlak Mulia",
  heroSubtitle:
    "Rumah Qur'an Temi adalah lembaga pendidikan Islam terpadu di Kedokan Bunder, Indramayu yang menyelenggarakan jenjang TKQ, SDIT, dan MDTU dengan pembinaan Al-Qur'an Metode Ummi serta penanaman adab islami.",
  profileHistory:
    "Rumah Qur'an Temi lahir dari kepedulian masyarakat dan para pendidik di Kedokan Bunder terhadap pentingnya ekosistem pendidikan yang memadukan kecintaan kepada Al-Qur'an, kecerdasan intelektual, dan keluhuran akhlak sejak usia dini. Berawal dari majelis pengajaran Al-Qur'an anak-anak di Kedokan Bunder, Indramayu, lembaga ini terus berkembang secara terstruktur dengan kurikulum terpadu untuk melayani pendidikan usia dini hingga dasar.",
  profileFoundation:
    "Yayasan Lebah Sentolo merupakan yayasan sosial, dakwah, dan pendidikan yang berkedudukan di Yogyakarta serta menaungi penyelenggaraan pendidikan Rumah Qur'an Temi di Kedokan Bunder, Indramayu dalam melahirkan generasi rabbani yang bermanfaat bagi agama, keluarga, dan masyarakat.",
  profileIdentity:
    "Rumah Qur'an Temi menyelenggarakan tiga jenjang pendidikan berkesinambungan—TKQ (Taman Kanak-Kanak Al-Qur'an), SDIT (Sekolah Dasar Islam Terpadu), dan MDTU (Madrasah Diniyah Takmiliyah Ula)—dengan lingkungan belajar yang bersih, nyaman, aman, dan berlandaskan Al-Qur'an serta Sunnah.",
  profileGoals:
    "Mewujudkan peserta didik yang fasih membaca dan mencintai Al-Qur'an, terbiasa menjalankan ibadah harian dengan kesadaran, menguasai ilmu pengetahuan dasar secara optimal, serta memiliki kemandirian dan kepedulian sosial.",
  profileCulture:
    "Setiap hari di Rumah Qur'an Temi diawali dengan sapaan salam, doa pagi, tadarus/tahsin bersama, pembiasaan adab kepada guru dan teman, shalat berjamaah, serta pembelajaran aktif yang menyenangkan dan penuh keteladanan.",
  vision:
    "Menjadi pusat pendidikan Qur'ani yang unggul dalam membentuk generasi beriman, berilmu, cerdas, mandiri, dan berakhlakul karimah di Rumah Qur'an Temi.",
  missions: [
    "Menyelenggarakan pembelajaran Al-Qur'an yang tartil, sistematis, dan menyenangkan menggunakan Metode Ummi.",
    "Menanamkan akidah yang lurus, pembiasaan ibadah harian, serta adab islami dalam kehidupan sehari-hari peserta didik.",
    "Mengintegrasikan pendidikan ilmu agama Islam dengan penguasaan akademik, literasi, dan numerasi secara seimbang.",
    "Mengembangkan potensi, bakat, kemandirian, serta kreativitas peserta didik melalui kegiatan terarah dan keteladanan guru.",
    "Membangun kemitraan yang erat antara lembaga pendidikan, orang tua, dan masyarakat dalam mendidik generasi Qur'ani."
  ],
  values: [
    {
      title: "Qur'ani",
      description: "Menjadikan Al-Qur'an sebagai ruh utama pembelajaran, hafalan, dan pedoman sikap."
    },
    {
      title: 'Berakhlak Mulia',
      description: 'Mengutamakan adab sebelum ilmu melalui keteladanan harian guru dan pembiasaan sopan santun.'
    },
    {
      title: 'Cerdas & Mandiri',
      description: 'Mendorong rasa ingin tahu, nalar kritis, literasi, dan kemandirian anak sesuai tahap perkembangannya.'
    },
    {
      title: 'Amanah & Peduli',
      description: 'Menumbuhkan tanggung jawab, kepedulian sesama, serta sinergi hangat bersama orang tua santri.'
    }
  ],
  jenjangPrograms: [
    {
      id: 'TKQ',
      shortName: 'TKQ',
      fullName: "Taman Kanak-Kanak Al-Qur'an",
      tagline: "Fondasi cinta Al-Qur'an, ibadah, dan keceriaan belajar usia dini.",
      ageOrTarget: 'Usia 4 – 6 Tahun (Kelompok A & B)',
      scheduleSummary: 'Senin – Jumat · Pukul 07.30 – 11.00 WIB',
      imageUrl: DEFAULT_IMAGES.tkq,
      profile:
        "TKQ Rumah Qur'an Temi hadir mendampingi masa emas (golden age) ananda dengan pendekatan bermain sambil belajar yang islami, hangat, dan penuh kasih sayang. Anak dikenalkan dengan huruf hijaiyah, hafalan surat pendek, doa harian, serta adab dasar secara menyenangkan.",
      highlights: [
        {
          title: "Pengenalan & Pembelajaran Al-Qur'an",
          description: 'Mengenal huruf hijaiyah dengan lagu dan peraga Metode Ummi pra-jilid serta hafalan surat-surat pendek Juz 30.'
        },
        {
          title: 'Pembiasaan Ibadah dan Akhlak',
          description: 'Praktik wudhu, gerakan shalat dhuha berjamaah, doa harian, serta pembiasaan salam, jujur, dan berbagi.'
        },
        {
          title: 'Kegiatan Bermain dan Belajar',
          description: 'Stimulasi motorik halus & kasar, calistung ringan, bercerita kisah teladan nabi, dan kreasi seni anak.'
        }
      ],
      curriculumList: [
        "Pra-Tahsin & Pengenalan Huruf Hijaiyah Metode Ummi",
        "Tahfidz Surat Pendek (An-Nas s.d. Al-Zalzalah) & Hadits Pilihan",
        "Doa Harian, Praktik Wudhu, dan Shalat Dhuha",
        "Stimulasi Motorik, Bahasa, Kognitif, dan Kesiapan Sekolah Dasar"
      ]
    },
    {
      id: 'SDIT',
      shortName: 'SDIT',
      fullName: 'Sekolah Dasar Islam Terpadu',
      tagline: 'Sinergi pembelajaran Al-Qur’an Metode Ummi, akademik unggul, dan karakter islami.',
      ageOrTarget: 'Usia 6 – 12 Tahun (Kelas 1 – 6)',
      scheduleSummary: 'Senin – Jumat · Pukul 07.15 – 14.30 WIB',
      imageUrl: DEFAULT_IMAGES.sdit,
      profile:
        "SDIT Rumah Qur'an Temi memadukan kurikulum pendidikan dasar nasional dengan pembinaan keislaman terpadu. Setiap siswa dibimbing membaca Al-Qur'an secara tartil melalui Metode Ummi bersertifikasi, disertai penguatan literasi, numerasi, sains, dan pembentukan adab harian.",
      highlights: [
        {
          title: 'Program Pembelajaran Akademik',
          description: 'Pembelajaran aktif Bahasa Indonesia, Matematika, IPAS, Bahasa Inggris, dan Bahasa Arab berbasis pemahaman konsep.'
        },
        {
          title: "Pembelajaran Al-Qur'an Metode Ummi",
          description: 'Halaqah harian terstruktur dengan standar mutu tartil, ghorib, tajwid, dan target hafalan minimal 2–3 Juz.'
        },
        {
          title: 'Pendidikan Karakter dan Adab',
          description: 'Pembinaan adab terhadap orang tua, guru, dan sesama melalui mentoring kelas dan keteladanan guru.'
        },
        {
          title: 'Pembiasaan Ibadah Harian',
          description: 'Shalat Dhuha, shalat Dzuhur berjamaah, dzikir pagi, infaq Jumat, serta praktik ibadah sesuai sunnah.'
        },
        {
          title: 'Pengembangan Bakat dan Kreativitas',
          description: 'Ekstrakurikuler kaligrafi, panahan/pramuka islami, pidato/dai cilik, sains klub, dan olahraga.'
        }
      ],
      curriculumList: [
        "Kurikulum Nasional Terpadu (Literasi, Numerasi, Sains, Sosial)",
        "Tahsin & Tahfidz Al-Qur'an Metode Ummi Terstandar",
        "Pendidikan Adab, Akidah Akhlak, Fikih Ibadah, dan Sirah Nabawiyah",
        "Ekstrakurikuler Bakat, Kepemimpinan, dan Karya Kreatif Siswa"
      ]
    },
    {
      id: 'MDTU',
      shortName: 'MDTU',
      fullName: 'Madrasah Diniyah Takmiliyah Ula',
      tagline: "Pendalaman ilmu syari'at, Al-Qur'an, fikih, dan akhlak untuk penguatan keislaman.",
      ageOrTarget: 'Usia 7 – 12 Tahun (Kelas Ula 1 – 4)',
      scheduleSummary: 'Senin – Jumat · Sesi Sore 15.30 – 17.15 WIB',
      imageUrl: DEFAULT_IMAGES.mdtu,
      profile:
        "MDTU Rumah Qur'an Temi merupakan program pendidikan keagamaan Islam yang melengkapi dan memperdalam pemahaman ilmu syari'at bagi santri usia sekolah dasar. Materi disampaikan secara runtut, ramah anak, dan aplikatif agar ilmu agama diamalkan dalam keseharian.",
      highlights: [
        {
          title: "Pembelajaran Al-Qur'an",
          description: 'Perbaikan bacaan (tahsin), tajwid praktis, makharijul huruf, serta setoran hafalan surat pilihan dan ayat tematik.'
        },
        {
          title: 'Fikih, Akidah Akhlak & Sejarah Islam',
          description: 'Kajian tata cara bersuci dan shalat (fikih ibadah), rukun iman (akidah), akhlak terpuji, Sirah Nabawiyah, serta Bahasa Arab dasar.'
        },
        {
          title: 'Pembiasaan Ibadah dan Akhlak',
          description: 'Shalat Ashar berjamaah, latihan adzan dan iqamah, hafalan bacaan shalat & doa, serta pembiasaan adab bermajelis.'
        }
      ],
      curriculumList: [
        "Al-Qur'an, Tajwid, dan Tahfidz Juz 'Amma",
        "Fikih Ibadah Praktis (Thaharah, Wudhu, Shalat, Puasa)",
        "Akidah Akhlak & Adab Islami Sehari-hari",
        "Sejarah Kebudayaan Islam (Sirah Nabi & Sahabat) dan Bahasa Arab Dasar"
      ]
    }
  ],
  advantages: [
    {
      id: 'adv-1',
      title: "Pembelajaran Al-Qur'an Metode Ummi",
      description: 'Metode pengajaran Al-Qur’an yang mudah, menyenangkan, dan menyentuh hati dengan target bacaan tartil dan fasih.',
      iconKey: 'book-open'
    },
    {
      id: 'adv-2',
      title: "Pendidikan Berbasis Al-Qur'an dan Sunnah",
      description: 'Seluruh materi, pembiasaan, dan budaya lembaga berlandaskan nilai-nilai Al-Qur’an dan keteladanan Sunnah Rasulullah.',
      iconKey: 'compass'
    },
    {
      id: 'adv-3',
      title: 'Pembentukan Karakter dan Akhlak Islami',
      description: 'Menekankan adab kepada orang tua, guru, dan sesama melalui pembinaan karakter yang konsisten setiap hari.',
      iconKey: 'heart'
    },
    {
      id: 'adv-4',
      title: 'Pembiasaan Ibadah Sehari-hari',
      description: 'Membiasakan wudhu tertib, shalat dhuha & berjamaah, dzikir, serta doa-doa harian hingga menjadi karakter anak.',
      iconKey: 'sun'
    },
    {
      id: 'adv-5',
      title: 'Pembelajaran Akademik dan Keagamaan',
      description: 'Memadukan penguasaan ilmu pengetahuan umum secara terpadu dengan pendalaman ilmu agama Islam yang kokoh.',
      iconKey: 'layers'
    },
    {
      id: 'adv-6',
      title: 'Lingkungan Pendidikan yang Islami',
      description: 'Suasana belajar Rumah Qur’an Temi yang bersih, kondusif, aman, dan saling menghargai.',
      iconKey: 'shield-check'
    },
    {
      id: 'adv-7',
      title: 'Pengembangan Potensi dan Kreativitas',
      description: 'Menghadirkan kegiatan seni islami, keterampilan, literasi, serta ekstrakurikuler yang mengasah bakat unik tiap santri.',
      iconKey: 'award'
    },
    {
      id: 'adv-8',
      title: 'Pendampingan Tenaga Pendidik Amanah',
      description: 'Didampingi ustadz dan ustadzah yang sabar, kompeten, serta menjalin komunikasi aktif dengan wali santri.',
      iconKey: 'users'
    }
  ],
  requirements: [
    {
      jenjang: 'UMUM',
      title: 'Persyaratan Dokumen Umum (Semua Jenjang)',
      items: [
        'Mengisi formulir pendaftaran online PPDB Tahun Ajaran 2027/2028 secara lengkap.',
        'Mengunggah fotokopi/scan Kartu Keluarga (KK) terbaru.',
        'Mengunggah fotokopi/scan Akta Kelahiran calon peserta didik.',
        'Mengunggah fotokopi/scan KTP kedua orang tua atau wali.',
        'Mengunggah pas foto berwarna terbaru calon peserta didik (latar polos rapi).'
      ]
    },
    {
      jenjang: 'TKQ',
      title: 'Ketentuan Khusus Jenjang TKQ',
      items: [
        'Berusia minimal 4 tahun untuk Kelompok A dan minimal 5 tahun untuk Kelompok B pada Juli 2027.',
        'Melampirkan surat keterangan sehat / catatan perkembangan anak (jika ada) saat daftar ulang.',
        'Orang tua bersedia mengikuti sesi silaturahmi & pengenalan program TKQ.'
      ]
    },
    {
      jenjang: 'SDIT',
      title: 'Ketentuan Khusus Jenjang SDIT',
      items: [
        'Berusia minimal 6 tahun pada bulan Juli 2027 (prioritas usia 6,5–7 tahun).',
        'Melampirkan fotokopi ijazah/surat keterangan lulus TK/RA/TKQ (dapat menyusul saat daftar ulang).',
        'Mengikuti kegiatan observasi kesiapan belajar & pemetaan kemampuan dasar Al-Qur’an.'
      ]
    },
    {
      jenjang: 'MDTU',
      title: 'Ketentuan Khusus Jenjang MDTU',
      items: [
        'Terdaftar atau sedang menempuh pendidikan jenjang Sekolah Dasar / sederajat (usia 7–12 tahun).',
        'Melampirkan surat keterangan aktif dari sekolah asal atau rapor terakhir (jika pindahan kelas lanjutan).',
        'Mengikuti pemetaan kemampuan baca Al-Qur’an untuk penempatan kelas yang sesuai.'
      ]
    }
  ],
  whatsappNumber: '6281234567890',
  email: 'ppdb@rumahqurantemi.or.id',
  address: 'Jl. Raya Barat RT 003 / RW 001, Desa Kedokan Bunder, Kec. Kedokan Bunder, Kab. Indramayu, Jawa Barat',
  mapsUrl: 'https://maps.app.goo.gl/SW6wYaMDUKDSvrFC8',
  mapLat: -6.5007919,
  mapLng: 108.4257959,
  instagramUrl: 'https://instagram.com/rumahqurantemi',
  facebookUrl: 'https://facebook.com/rumahqurantemi',
  youtubeUrl: 'https://youtube.com/@rumahqurantemi'
};

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'default-gal-1',
    title: "Halaqah Mengaji Al-Qur'an Metode Ummi",
    category: 'Mengaji',
    description:
      "Pembelajaran membaca Al-Qur'an secara tartil dalam kelompok kecil bersama ustadzah pembimbing dengan suasana hangat dan fokus.",
    imageUrl: DEFAULT_IMAGES.hero,
    orderIndex: 1,
    isDefault: true
  },
  {
    id: 'default-gal-2',
    title: 'Pengenalan Huruf Hijaiyah & Doa Harian TKQ',
    category: 'Pembelajaran',
    description:
      'Santri TKQ belajar mengenal huruf hijaiyah melalui kartu peraga interaktif dan pembiasaan doa sehari-hari.',
    imageUrl: DEFAULT_IMAGES.tkq,
    orderIndex: 2,
    isDefault: true
  },
  {
    id: 'default-gal-3',
    title: 'Tahfidz & Murajaah Harian Santri SDIT',
    category: 'Kegiatan Santri',
    description:
      'Kegiatan setoran hafalan dan murajaah Al-Qur’an pagi sebelum memulai pelajaran akademik di kelas SDIT.',
    imageUrl: DEFAULT_IMAGES.sdit,
    orderIndex: 3,
    isDefault: true
  },
  {
    id: 'default-gal-4',
    title: 'Kajian Fikih, Akidah & Kaligrafi MDTU',
    category: 'Keagamaan',
    description:
      'Santri MDTU mempelajari kitab dasar keislaman, fikih ibadah, akidah akhlak, serta penulisan huruf Arab di ruang pustaka.',
    imageUrl: DEFAULT_IMAGES.mdtu,
    orderIndex: 4,
    isDefault: true
  },
  {
    id: 'default-gal-5',
    title: 'Wisuda Tahfidz & Apresiasi Santri',
    category: 'Wisuda & Apresiasi',
    description:
      'Momen syukur dan apresiasi kelulusan munaqosah Al-Qur’an bagi santri yang telah menuntaskan target capaian hafalan dan tartil.',
    imageUrl: DEFAULT_IMAGES.wisuda,
    orderIndex: 5,
    isDefault: true
  }
];
