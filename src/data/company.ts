export interface FounderCategoryGroup {
  id: string;
  heading: string;
  variant: 'list' | 'tags';
  items: string[];
}

export interface FounderDetailedProfile {
  honorific: 'Sir' | 'Miss';
  buttonLabel: string;
  photoStatus: string;
  photoUrl?: string;
  fullTitleName: string;
  shortName: string;
  credentialsLabel: string;
  instagramLabel: string;
  youtubeUrl?: string;
  youtubeEmbedUrl?: string;
  categories: FounderCategoryGroup[];
}

export interface CertifiedTrainerItem {
  id: string;
  orderNumber: string;
  honorific: 'Sir' | 'Miss';
  name: string;
  credentials: string;
  fullName: string;
  photoUrl: string;
}

export interface FounderProfile {
  name: string;
  position?: string;
  credentials: string;
  roles: string[];
  detailedProfile?: FounderDetailedProfile;
}

export interface CoreValueItem {
  title: string;
  description: string;
}

export interface CorePrincipleItem {
  id: string;
  letter: string;
  title: string;
  description: string;
}

export interface AchievementItem {
  id: string;
  label: string;
  value: string;
  description: string;
}

export const COMPANY_PROFILE = {
  name: 'SMLONE',
  shortName: 'SMLONE',
  tagline: 'Making You, Better You',
  pillars: ['SKILL', 'MANNER', 'LIFE'] as const,
  heroHeadline: 'Becoming Confident And Competent',
  heroSubheadline:
    'Menjadi Pribadi Yang Percaya Diri & Kompeten Dalam Karir & Kehidupan',
  heroDescription:
    'SMLONE adalah sebuah Training center yang mengajarkan SKILLS, MANNERS, LIFE. Kami percaya skills saja tidak cukup, karena harus dibarengi dengan manner yang baik agar bisa menjadi pribadi yang lebih baik lagi.',
  aboutLabel: 'SMLONE INDONESIA',
  aboutSummary:
    'SMLONE INDONESIA adalah institusi pelatihan profesional yang berfokus pada pengembangan diri, meliputi keterampilan, keahlian, dan pengembangan kepribadian, dengan visi menciptakan individu kompeten dengan karakter positif yang mampu memberikan dampak positif bagi lingkungan sekitarnya.',
  aboutParagraphs: [
    'SMLONE INDONESIA adalah institusi pelatihan profesional yang berfokus pada pengembangan diri, meliputi keterampilan, keahlian, dan pengembangan kepribadian, dengan visi menciptakan individu kompeten dengan karakter positif yang mampu memberikan dampak positif bagi lingkungan sekitarnya.',
  ] as const,
  visions: [
    'Menjadi sekolah pengembangan karakter dan keahlian terdepan di Indonesia.',
    'Mewujudkan masyarakat Indonesia yang berkarakter melalui pengayaan diri lewat penajaman keahlian dan kepercayaan diri.',
  ],
  missions: [
    'Aktif menumbuhkan kepercayaan setiap elemen masyarakat bahwa setiap individu itu unik dan berbeda.',
    'Membimbing setiap individu secara personal dan holistik untuk menemukan jati diri dan mengenal kelebihan masing-masing.',
    'Memaksimalkan talenta setiap individu dan mengajarkan keahlian yang tidak dikuasai sebelumnya.',
  ],
  founders: [
    {
      name: 'Lisa Zhang, S.E, M.M',
      position: 'CEO',
      credentials: 'S.E, M.M., CT',
      roles: [
        'Certified Entrepreneurship & Business Coach by Transformation Academy Florida USA',
        'Distinguish Toastmasters by Toastmasters International',
        'Certified Training Expert® by SMLONE INDONESIA',
        'Magister Management in STIE Bisnis Indonesia, Jakarta',
      ],
      detailedProfile: {
        honorific: 'Miss',
        buttonLabel: 'Check Profile Miss Lisa',
        photoStatus: 'NEED FOTO TERBARU',
        photoUrl: '/images/trainers/lisa-zhang.webp',
        fullTitleName: 'LISA ZHANG, S.E, M.M., CT',
        shortName: 'LISA ZHANG',
        credentialsLabel: 'S.E, M.M., CT',
        instagramLabel: 'Instagram : @lisazhang88',
        youtubeUrl: 'https://youtu.be/5QRW2lb0P0w?si=9wJ-TAWvQg-YPISe',
        youtubeEmbedUrl: 'https://www.youtube.com/embed/5QRW2lb0P0w?rel=0',
        categories: [
          {
            id: 'credentials',
            heading: 'Credentials & Education Background',
            variant: 'list',
            items: [
              'Certified Entrepreneurship & Business Coach by Transformation Academy Florida USA',
              'Distinguish Toastmasters by Toastmasters International',
              'Certified Training Expert® by SMLONE INDONESIA',
              'Magister Management in STIE Bisnis Indonesia, Jakarta',
              'Life Skills Training in Nature Loving Wonderland, Taiwan',
              'Counsellor (c)',
            ],
          },
          {
            id: 'organizational',
            heading: 'Organizational Experiences',
            variant: 'list',
            items: [
              'Chairperson of the Indonesian Vegetarian Society, Medan – Indonesia',
              'Advisor, Luminary Initiative — a youth development community empowering',
            ],
          },
          {
            id: 'achievement',
            heading: 'Achievement',
            variant: 'list',
            items: [
              'Gold Medal - Indonesian student & Lecturer Competition 2025 Smart Woman in Koran Tribun Medan',
              'Author “Pengusaha Sukses Check” dan “Sebuah Rasa”',
              'Longrich International Distributor Awards Achievers To Several Countries In South East Asia.',
              'Leadership Awards In Leading International Organization.',
              'Award Winners Of Speech And Evaluation Contest In Various Club And Area Level Competition',
              'Professional Master Of Ceremony In Various Local, National And International Events.',
              'Champion of Podcast Competition by Bank Indonesia - Sumut 2022',
            ],
          },
          {
            id: 'expertise',
            heading: 'Area Or Topic Of Interest & Expertise',
            variant: 'list',
            items: [
              'Confidence & Public Speaking Coach',
              'Personal Development Trainer',
              'Counselor (in training)',
              'Parenting',
            ],
          },
          {
            id: 'tag',
            heading: 'Tag',
            variant: 'tags',
            items: [
              'Communication Skill',
              'Public Speaking',
              'Pelatihan Public Speaking',
              'Education',
              'smlone',
              'Leadership',
              'Professional Trainer',
            ],
          },
        ],
      },
    },
    {
      name: 'Steven Guntur, MD., NODGO (Rus)',
      position: 'CITO',
      credentials: 'CTE',
      roles: [
        'Board Certified Pediatrician, Indonesia (2021)',
        'Certified Training Expert® by International Orator Society',
        'Cambridge Certified Trainer, Cambridge University, UK (2011)',
        'Principal Advisor to International Orator Society (2021 - until now)',
      ],
      detailedProfile: {
        honorific: 'Sir',
        buttonLabel: 'Check Profile Sir Steven',
        photoStatus: 'NEED FOTO TERBARU',
        photoUrl: '/images/trainers/steven-guntur.webp',
        fullTitleName: 'STEVEN GUNTUR, CTE',
        shortName: 'STEVEN GUNTUR',
        credentialsLabel: 'CTE',
        instagramLabel: 'Instagram : @mrstevenguntur',
        youtubeUrl: 'https://youtu.be/GLEv1HcOCxk?si=oLHdwZD-Cgm-Zfbi',
        youtubeEmbedUrl: 'https://www.youtube.com/embed/GLEv1HcOCxk?rel=0',
        categories: [
          {
            id: 'credentials',
            heading: 'Credentials & Education Background',
            variant: 'list',
            items: [
              'Board Certified Pediatrician, Indonesia (2021)',
              'Pediatrician (Oncology) of St.Petersburg State Pediatric Medical University, Russia (2017)',
              'Certified Training Expert® by International Orator Society',
              'Cambridge Certified Trainer, Cambridge University, UK (2011)',
              'Certified Trainer to Young Learners, The British Institute (2010)',
            ],
          },
          {
            id: 'organizational',
            heading: 'Organizational Experiences',
            variant: 'list',
            items: [
              'Member of American Academy of Pediatrics (2023 - until now)',
              'Principal Advisor to International Orator Society (2021 - until now)',
              'Vice President of Junior Chamber International (JCI) Indonesia (2019)',
              'President of Junior Chamber International (JCI) Medan (2018)',
              'Head of Perhimpunan Pelajar Indonesia Dunia (PPI DUNIA) 2015-2016',
            ],
          },
          {
            id: 'accolades',
            heading: 'Accolades & Previous Achievements',
            variant: 'list',
            items: [
              'National Public Speaking Champion to Represent Indonesia in Japan (2018)',
              'Scholarship Achiever to St.Petersburg University, Russia (2011-2017)',
              'Valedictorian of Trinity College, University of Melbourne (2003)',
              'Multiple Award Winners in Various Local, National & International Competition',
            ],
          },
          {
            id: 'expertise',
            heading: 'Area or Topics of Interest & Expertise',
            variant: 'list',
            items: [
              'Public Speaking & Communication',
              'Personal Health',
              'Teenage Character & Personality Development',
              'Business & Investments',
            ],
          },
          {
            id: 'tag',
            heading: 'Tag',
            variant: 'tags',
            items: [
              'Communication Skill',
              'Public Speaking',
              'Pelatihan Public Speaking',
              'Education',
              'smlone',
              'Leadership',
              'Professional Trainer',
              'trainer public speaking',
              'mentor public speaking',
              'steven guntur',
            ],
          },
        ],
      },
    },
    {
      name: 'Mashuri Ngadijaya, B.PsySciBus, C.NLPP',
      position: 'CTO',
      credentials: 'B.PSYSCIBUS., CT',
      roles: [
        'Certified Entrepreneurship & Business Coach, USA',
        'Certified CBT Practitioner, UK',
        'Bachelor of Psychological Science & Business (Marketing) in Monash University',
        'Certified Training Expert ® by International Orator Society',
        'Certified Practitioner of NLP ® by American Board NLP Association',
      ],
      detailedProfile: {
        honorific: 'Sir',
        buttonLabel: 'Check Profile Sir Mashuri',
        photoStatus: 'NEED FOTO TERBARU',
        photoUrl: '/images/trainers/mashuri-ngadijaya.webp',
        fullTitleName: 'MASHURI NGADIJAYA, B.PSYSCIBUS., CT',
        shortName: 'MASHURI NGADIJAYA',
        credentialsLabel: 'B.PSYSCIBUS., CT',
        instagramLabel: 'Instagram : @mashuringadijaya',
        youtubeUrl: 'https://youtu.be/tjLAOrnmKcc?si=qcUJSnbtbgUAAxHg',
        youtubeEmbedUrl: 'https://www.youtube.com/embed/tjLAOrnmKcc?rel=0',
        categories: [
          {
            id: 'credentials',
            heading: 'Credentials & Education Background',
            variant: 'list',
            items: [
              'Certified Entrepreneurship & Business Coach, USA',
              'Certified CBT Practitioner, UK',
              'Bachelor of Psychological Science & Business (Marketing) in Monash University',
              'Certified Training Expert ® by International Orator Society',
              'Certified Practitioner of NLP ® by American Board NLP Association',
            ],
          },
          {
            id: 'organizational',
            heading: 'Organizational Experiences',
            variant: 'list',
            items: [
              'Principal Advisor to International Orator Society',
              'International Conference Chairperson to District 87 Toastmasters International',
              'Division Director of D87 Toastmasters International (17-18)',
              'President to Student Psychology Interactive Network in Malaysia',
            ],
          },
          {
            id: 'accolades',
            heading: 'Accolades & Previous Achievements',
            variant: 'list',
            items: [
              'Distinguished Toastmasters (2019)',
              'President Distinguished Area Award (2018)',
              'Champion for Speech Evaluation Contest 2015',
              'Champion for International Speech 2015',
            ],
          },
          {
            id: 'expertise',
            heading: 'Area or Topics of Interest & Expertise',
            variant: 'list',
            items: [
              'Public Speaking & Interpersonal Communication Training',
              'Personal & Developmental Psychology',
              'Psycholinguistic & Paralinguistic Consultant',
              'Marketing & Sales Psychology',
              'Business Development & Entrepreneurship',
            ],
          },
          {
            id: 'tag',
            heading: 'Tag',
            variant: 'tags',
            items: [
              'Communication Skill',
              'Public Speaking',
              'Pelatihan Public Speaking',
              'Education',
              'smlone',
              'Leadership',
              'Professional Trainer',
              'trainer public speaking',
              'Pengembangan Diri',
              'mentor public speaking',
              'Mindset Building',
              'speaker',
              'trainer',
              'mashuri ngadijaya',
            ],
          },
        ],
      },
    },
  ] satisfies FounderProfile[],
  values: [
    {
      title: 'SKILL',
      description:
        'Penajaman keterampilan praktis komunikasi, public speaking, dan keahlian abad modern yang aplikatif.',
    },
    {
      title: 'MANNER',
      description:
        'Pembentukan etika, sikap profesional, empati, dan karakter pribadi yang kuat di setiap lingkungan.',
    },
    {
      title: 'LIFE',
      description:
        'Pendampingan holistik untuk membangun kepercayaan diri, kemandirian, dan kesiapan menghadapi masa depan.',
    },
  ] satisfies CoreValueItem[],
  corePrinciples: [
    {
      id: 'thirst',
      letter: 'T',
      title: 'Thirst',
      description:
        'Strive for growth, learning, and self-improvement to unlock your potential and lead a fulfilling life.',
    },
    {
      id: 'heart',
      letter: 'H',
      title: 'Heart',
      description:
        'Perform tasks with sincerity and passion. Demonstrate commitment by going above and beyond what is expected. Show dedication.',
    },
    {
      id: 'respect',
      letter: 'R',
      title: 'Respect',
      description:
        'Respect others, honor your responsibilities, and value diversity.',
    },
    {
      id: 'quality',
      letter: 'Q',
      title: 'Quality',
      description:
        'Deliver high-quality results by demonstrating consistency, commitment and being performance-driven.',
    },
    {
      id: 'creanovative',
      letter: 'C',
      title: 'Creanovative',
      description:
        'Striving for creativity and continuous innovation is fundamental to improving our capabilities on a daily basis.',
    },
  ] satisfies CorePrincipleItem[],
  /**
   * PRD Section 4.7: Populate numeric achievement statistics only after
   * official figures are verified and approved by SMLONE management.
   */
  verifiedAchievements: [] as AchievementItem[],
  /**
   * Verified SMLONE Certified Trainers displayed below Founders (18 portraits).
   * Note: Upload 08 (between Angel Veira & Rizky Ridhallah) uses a temporary title pending official name confirmation.
   */
  trainers: [
    {
      id: 'trainer-01',
      orderNumber: '01',
      honorific: 'Miss',
      name: 'Angelika Huang',
      credentials: 'S.Ak., CT.',
      fullName: 'Miss Angelika Huang, S.Ak., CT.',
      photoUrl: '/images/trainers/angelika-huang.png',
    },
    {
      id: 'trainer-02',
      orderNumber: '02',
      honorific: 'Miss',
      name: 'Cecilia Indriyani',
      credentials: 'S.M., CT.',
      fullName: 'Miss Cecilia Indriyani, S.M., CT.',
      photoUrl: '/images/trainers/cecilia-indriyani.png',
    },
    {
      id: 'trainer-03',
      orderNumber: '03',
      honorific: 'Miss',
      name: 'Qoriah Nastiti',
      credentials: 'S.I.Kom., CT.',
      fullName: 'Miss Qoriah Nastiti, S.I.Kom., CT.',
      photoUrl: '/images/trainers/qoriah-nastiti.png',
    },
    {
      id: 'trainer-04',
      orderNumber: '04',
      honorific: 'Miss',
      name: 'Agustina Br Ginting',
      credentials: 'SKM., CT.',
      fullName: 'Miss Agustina Br Ginting, SKM., CT.',
      photoUrl: '/images/trainers/agustina-br-ginting.png',
    },
    {
      id: 'trainer-05',
      orderNumber: '05',
      honorific: 'Miss',
      name: 'Viorentina',
      credentials: 'CT.',
      fullName: 'Miss Viorentina, CT.',
      photoUrl: '/images/trainers/viorentina.png',
    },
    {
      id: 'trainer-06',
      orderNumber: '06',
      honorific: 'Miss',
      name: 'Mulyanita Br Damanik',
      credentials: 'S.T., CT.',
      fullName: 'Miss Mulyanita Br Damanik, S.T., CT.',
      photoUrl: '/images/trainers/mulyanita-br-damanik.png',
    },
    {
      id: 'trainer-07',
      orderNumber: '07',
      honorific: 'Miss',
      name: 'Angel Veira Japardy',
      credentials: 'CT.',
      fullName: 'Miss Angel Veira Japardy, CT.',
      photoUrl: '/images/trainers/angel-veira-japardy.png',
    },
    {
      id: 'trainer-upload-08',
      orderNumber: '08',
      honorific: 'Miss',
      name: 'SMLONE Certified Trainer',
      credentials: 'CT.',
      fullName: 'Miss SMLONE Certified Trainer (Upload 08)',
      photoUrl: '/images/trainers/smlone-trainer-08.png',
    },
    {
      id: 'trainer-08',
      orderNumber: '09',
      honorific: 'Sir',
      name: 'Rizky Ridhallah',
      credentials: 'S.Pd., CT.',
      fullName: 'Sir Rizky Ridhallah, S.Pd., CT.',
      photoUrl: '/images/trainers/rizky-ridhallah.png',
    },
    {
      id: 'trainer-09',
      orderNumber: '10',
      honorific: 'Miss',
      name: 'Senny Chairani',
      credentials: 'S.Kom., CT.',
      fullName: 'Miss Senny Chairani, S.Kom., CT.',
      photoUrl: '/images/trainers/senny-chairani.png',
    },
    {
      id: 'trainer-10',
      orderNumber: '11',
      honorific: 'Miss',
      name: 'Cinthya Putri Utami Sembiring',
      credentials: 'M.T.P., CT.',
      fullName: 'Miss Cinthya Putri Utami Sembiring, M.T.P., CT.',
      photoUrl: '/images/trainers/cinthya-putri-utami-sembiring.png',
    },
    {
      id: 'trainer-11',
      orderNumber: '12',
      honorific: 'Miss',
      name: 'Averina Liv Valerie Moiras',
      credentials: 'CT.',
      fullName: 'Miss Averina Liv Valerie Moiras, CT.',
      photoUrl: '/images/trainers/averina-liv-valerie-moiras.png',
    },
    {
      id: 'trainer-12',
      orderNumber: '13',
      honorific: 'Miss',
      name: 'Cicilia Tjong',
      credentials: 'B.Math., CT.',
      fullName: 'Miss Cicilia Tjong, B.Math., CT.',
      photoUrl: '/images/trainers/cicilia-tjong.png',
    },
    {
      id: 'trainer-13',
      orderNumber: '14',
      honorific: 'Sir',
      name: 'Nico Makmur',
      credentials: 'S.E., CPS, CT.',
      fullName: 'Sir Nico Makmur, S.E., CPS, CT.',
      photoUrl: '/images/trainers/nico-makmur.png',
    },
    {
      id: 'trainer-14',
      orderNumber: '15',
      honorific: 'Sir',
      name: 'Denny Adrian',
      credentials: 'S.Ak., CT.',
      fullName: 'Sir Denny Adrian, S.Ak., CT.',
      photoUrl: '/images/trainers/denny-adrian.png',
    },
    {
      id: 'trainer-15',
      orderNumber: '16',
      honorific: 'Miss',
      name: 'Angeline Widya',
      credentials: 'S.E., CT.',
      fullName: 'Miss Angeline Widya, S.E., CT.',
      photoUrl: '/images/trainers/angeline-widya.png',
    },
    {
      id: 'trainer-16',
      orderNumber: '17',
      honorific: 'Sir',
      name: 'Ricky Tionardy',
      credentials: 'A.Md., Par, CT.',
      fullName: 'Sir Ricky Tionardy, A.Md., Par, CT.',
      photoUrl: '/images/trainers/ricky-tionardy.png',
    },
    {
      id: 'trainer-17',
      orderNumber: '18',
      honorific: 'Miss',
      name: 'Jessica Yona',
      credentials: 'S.Ak, BBA., CT.',
      fullName: 'Miss Jessica Yona, S.Ak, BBA., CT.',
      photoUrl: '/images/trainers/jessica-yona.png',
    },
  ] satisfies CertifiedTrainerItem[],
};
