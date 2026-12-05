export type CorporateVideoCategoryId =
  | 'corporate-video'
  | 'family-one'
  | 'public-speaker-professional';

export interface CorporateVideoPlaylist {
  id: CorporateVideoCategoryId;
  label: string;
  description: string;
  playlistId: string;
  playlistUrl: string;
  embedUrl: string;
}

export const CORPORATE_VIDEO_SECTION = {
  sectionName: 'Corporate Video',
  heading: 'Get to Know SMLONE',
  description:
    'Discover SMLONE, our company profile, vision, culture, programs, and journey in creating meaningful learning experiences.',
} as const;

export const CORPORATE_VIDEO_PLAYLISTS: readonly CorporateVideoPlaylist[] = [
  {
    id: 'corporate-video',
    label: 'Corporate Video',
    description: 'Profil dan identitas perusahaan SMLONE Indonesia.',
    playlistId: 'PLUze0lnB169DPBeyJIStPTuTKp9kFJhw0',
    playlistUrl:
      'https://www.youtube.com/playlist?list=PLUze0lnB169DPBeyJIStPTuTKp9kFJhw0',
    embedUrl:
      'https://www.youtube.com/embed/videoseries?list=PLUze0lnB169DPBeyJIStPTuTKp9kFJhw0',
  },
  {
    id: 'family-one',
    label: 'Family One',
    description: 'Keluarga, kebersamaan, dan komunitas SMLONE.',
    playlistId: 'PLUze0lnB169DU_q0RN5aIANlxjX3WyWfR',
    playlistUrl:
      'https://www.youtube.com/playlist?list=PLUze0lnB169DU_q0RN5aIANlxjX3WyWfR',
    embedUrl:
      'https://www.youtube.com/embed/videoseries?list=PLUze0lnB169DU_q0RN5aIANlxjX3WyWfR',
  },
  {
    id: 'public-speaker-professional',
    label: 'Public Speaker Professional',
    description:
      'Konten public speaking dan pengembangan kemampuan komunikasi.',
    playlistId: 'PLUze0lnB169DUDxrNM1HjFJ5qg4FR0Lng',
    playlistUrl:
      'https://www.youtube.com/playlist?list=PLUze0lnB169DUDxrNM1HjFJ5qg4FR0Lng',
    embedUrl:
      'https://www.youtube.com/embed/videoseries?list=PLUze0lnB169DUDxrNM1HjFJ5qg4FR0Lng',
  },
];
