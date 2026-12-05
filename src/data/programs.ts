export type KidsProgramId = 'apprentice' | 'core' | 'orator';

export type ProgramAudienceTrack = 'ALL' | 'KIDS_TEENS' | 'PROFESSIONALS_ADULTS';

export interface KidsProgramCard {
  id: KidsProgramId;
  name: string;
  gradeLabel: string;
  image?: string;
  photoNote?: string;
  accentColor: 'red' | 'teal' | 'navy';
}

export interface ApprenticeDetailItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'search' | 'award' | 'gift';
}

export interface CoreLevelStep {
  id: string;
  label: string;
  stepNumber: string;
  tone: 'navy' | 'red' | 'yellow';
  isTrophy?: boolean;
}

export interface OratorFocusItem {
  id: string;
  title: string;
  iconKey: 'confidence' | 'emotional' | 'challenge' | 'speaking' | 'character';
}

export interface AdultProgramCard {
  id: string;
  name: string;
  image?: string;
  photoNote?: string;
  accentHex: string;
}

export const PROGRAMS_OVERVIEW = {
  brandTitle: 'SMLONE INDONESIA',
  headline:
    'Program Pengembangan Public Speaking dan Karakter untuk Semua Usia!',
} as const;

export const KIDS_TEENS_TRACK = {
  title: 'PROGRAM SMLONE',
  subtitle: 'FOR KIDS & TEENS:',
  description:
    'Program yang membentuk karakter dan kepercayaan diri sejak dini, melalui pelatihan public speaking. Kami percaya bahwa anak-anak tak hanya butuh pintar bicara, tetapi juga tahu cara bersikap dan menghargai sesama.',
  cards: [
    {
      id: 'apprentice',
      name: 'The Apprentice',
      gradeLabel: '1 - 3 SD',
      image: '/images/hero/smlone-apprentice-showcase.webp',
      accentColor: 'red',
    },
    {
      id: 'core',
      name: 'Core Program',
      gradeLabel: '4 - 6 SD',
      photoNote: 'Foto segera diperbarui',
      accentColor: 'teal',
    },
    {
      id: 'orator',
      name: 'Orator Program',
      gradeLabel: 'SMP & SMA',
      image: '/images/hero/smlone-orator-graduates.webp',
      accentColor: 'navy',
    },
  ] satisfies KidsProgramCard[],
};

export const APPRENTICE_DETAILS = {
  heading: 'APPRENTICE 1 - 3 SD',
  pillars: [
    {
      id: 'learned',
      title: 'Apa Yang Dipelajari ?',
      description:
        'Selain kepercayaan diri dan keterampilan dalam komunikasi, anak juga dilatih dalam membangun berbagai kebiasaan baik.',
      iconKey: 'search',
    },
    {
      id: 'benefit',
      title: 'Benefit',
      description:
        'Membentuk kepercayaan diri anak sejak dini membantu perkembangan anak di kemudian hari.',
      iconKey: 'award',
    },
    {
      id: 'extra-benefit',
      title: 'Ekstra Benefit',
      description:
        'Anak terlatih untuk konsisten dalam membangun kebiasaan baik melalui adanya Life Projects.',
      iconKey: 'gift',
    },
  ] satisfies ApprenticeDetailItem[],
};

export const CORE_LEVELS_DETAILS = {
  heading: 'LEVEL CORE',
  levels: [
    {
      id: 'core-1',
      label: 'CORE 1',
      stepNumber: '01',
      tone: 'navy',
    },
    {
      id: 'core-2',
      label: 'CORE 2',
      stepNumber: '02',
      tone: 'red',
    },
    {
      id: 'core-3',
      label: 'CORE 3',
      stepNumber: '03',
      tone: 'yellow',
      isTrophy: true,
    },
  ] satisfies CoreLevelStep[],
};

export const ORATOR_SOCIETY_DETAILS = {
  heading: 'Level ORATOR',
  focusAreas: [
    {
      id: 'confidence',
      title: 'Kepercayaan Diri',
      iconKey: 'confidence',
    },
    {
      id: 'emotional-iq',
      title: 'Kecerdasan Emosional',
      iconKey: 'emotional',
    },
    {
      id: 'challenges',
      title: 'Menghadapi Tantangan',
      iconKey: 'challenge',
    },
    {
      id: 'public-speaking',
      title: 'Public Speaking',
      iconKey: 'speaking',
    },
    {
      id: 'character-dev',
      title: 'Pengembangan Karakter',
      iconKey: 'character',
    },
  ] satisfies OratorFocusItem[],
  ranks: [
    'PRIVATE',
    'SERGEANT',
    'LT. COLONEL',
    'COLONEL',
    'LT. GENERAL',
    'GENERAL',
  ] as const,
};

export const PROFESSIONALS_ADULTS_TRACK: {
  subtitle: string;
  description: string;
  cards: AdultProgramCard[];
} = {
  subtitle: 'FOR PROFESSIONALS & ADULTS:',
  description:
    'Program pelatihan untuk membangun komunikasi yang kuat & berkarakter. Bukan sekadar jago bicara, tapi juga tahu cara menyampaikan dengan etika, empati, dan tujuan. Cocok untuk kamu yang ingin bertumbuh sebagai profesional yang tak hanya kompeten, tetapi juga bervalue.',
  cards: [
    {
      id: 'speaking-arena',
      name: 'Speaking Arena',
      photoNote: 'Foto segera diperbarui',
      accentHex: '#b4480b',
    },
    {
      id: 'corporate-training',
      name: 'Corporate Training',
      photoNote: 'Foto segera diperbarui',
      accentHex: '#0056b3',
    },
    {
      id: 'public-speaking-workshop',
      name: 'Public Speaking Workshop',
      photoNote: 'Foto segera diperbarui',
      accentHex: '#593e31',
    },
    {
      id: 'private-mentoring',
      name: 'Private Mentoring',
      photoNote: 'Foto segera diperbarui',
      accentHex: '#7d8287',
    },
  ],
};
