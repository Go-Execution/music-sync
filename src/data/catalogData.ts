export const CONTACT_EMAIL = 'PerfectPitchForeva@gmail.com';
export const DREAMWORKS_PDF_URL = '/Perfect_Pitch_DreamWorks_EPK_Review.pdf';

export const DISCO_LINKS = {
  musicSelection: 'https://s.disco.ac/upbmnxvaqszp',
  multiGenre: 'https://s.disco.ac/snrjjowuqqfd',
  additionalGenres: 'https://s.disco.ac/ioqxizzblngv',
  manuelLove: 'https://s.disco.ac/iyqptjuefnrz',
  filmTvScore: 'https://s.disco.ac/upbmnxvaqszp',
  bigTexas: 'https://lnk.to/bigtexas',
} as const;

export const HERO_COVERS = [
  {
    id: 'la',
    label: 'Los Angeles',
    videoSrc: '/media/cover-la.mp4',
  },
  {
    id: 'ocean',
    label: 'California Coast',
    videoSrc: '/media/cover-ocean.mp4',
  },
  {
    id: 'pch',
    label: 'PCH Drive',
    videoSrc: '/media/cover-pch.mp4',
  },
] as const;

export const WHAT_WE_DO = [
  {
    num: '01',
    title: 'Sync Licensing',
    description:
      'Placement of catalog songs in film, television, trailers, and streaming productions. We pitch directly to supervisors and filmmakers, respond to briefs with targeted selections, and handle the licensing conversation end to end.',
  },
  {
    num: '02',
    title: 'Brand & City Campaigns',
    description:
      'Music for advertising and place branding, led by our Los Angeles collection. If your campaign sounds like golden hour on the West Coast, we probably have the track — starting with "Welcome To L.A."',
  },
  {
    num: '03',
    title: 'Publishing & Administration',
    description:
      'For songwriters: copyright administration, catalog organization, and active pitching for screen placements. We work with real writers and real artists who want their songs placed in film, TV, and global campaigns.',
  },
  {
    num: '04',
    title: 'Film / TV Score & Animation',
    description:
      'Original themes, orchestral-hybrid cues, and bilingual song packages for animated features and episodic series — including English and French music packages for international co-productions.',
  },
] as const;

export type CatalogCategory = 'All' | 'Los Angeles' | 'Animation & Family' | 'For Supervisors';

export type CatalogItem = {
  id: string;
  category: Exclude<CatalogCategory, 'All'>;
  tags: string[];
  title: string;
  subtitle?: string;
  description: string;
  mediaType: 'image' | 'video';
  mediaSrc: string;
  audioLabel?: string;
  audioSrc?: string;
  listenLabel: string;
  listenUrl: string;
  requestLabel: string;
  requestPackageName: string;
};

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'la-anthem',
    category: 'Los Angeles',
    tags: ['LOS ANGELES', 'ANTHEM'],
    title: '"L.A." — Signature Anthem',
    description:
      'Our signature anthem for Los Angeles & California — a contemporary blend of Jazz, Hip-Hop, and cinematic orchestration. Built for tourism campaigns, sports events, airport promotions (LAX), major city initiatives, and global branding — including LA28 Olympic & Paralympic Games moments. Also pitched as "California."',
    mediaType: 'video',
    mediaSrc: '/media/cover-la.mp4',
    audioLabel: '"Welcome To L.A." — Jeremiah a.k.a. Joby (DG Rough Mix)',
    audioSrc: '/media/move-to-california.mp3',
    listenLabel: 'Listen — Music Selection',
    listenUrl: DISCO_LINKS.musicSelection,
    requestLabel: 'Request this track →',
    requestPackageName: '"L.A." — Signature Anthem',
  },
  {
    id: 'move-to-california',
    category: 'Los Angeles',
    tags: ['LOS ANGELES', 'POP VOCAL'],
    title: 'Move To California',
    subtitle: 'JEREMIAH A.K.A. JOBY',
    description:
      'The other side of the same dream — packing up, heading west, and starting over in the sun. A natural fit for coming-of-age stories, road pictures, and relocation and lifestyle brands.',
    mediaType: 'image',
    mediaSrc:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80',
    audioLabel: '"Move To California" — Jeremiah a.k.a. Joby (DG Rough Mix)',
    audioSrc: '/media/move-to-california.mp3',
    listenLabel: 'Listen — Multi-Genre Catalog',
    listenUrl: DISCO_LINKS.multiGenre,
    requestLabel: 'Request this track →',
    requestPackageName: 'Move To California — Jeremiah a.k.a. Joby',
  },
  {
    id: 'me-and-mr-mouse',
    category: 'Animation & Family',
    tags: ['ANIMATION', 'ENGLISH / FRENCH'],
    title: 'Me and Mr. Mouse — Music Package',
    description:
      'Music created for the animated co-production Me and Mr. Mouse, pitched internationally with bilingual English and French packages for film and licensing partners.',
    mediaType: 'video',
    mediaSrc: '/media/mr-mouse.mp4',
    listenLabel: 'Listen — Additional Genres',
    listenUrl: DISCO_LINKS.additionalGenres,
    requestLabel: 'Request this package →',
    requestPackageName: 'Me and Mr. Mouse — Music Package',
  },
  {
    id: 'film-tv-samplers',
    category: 'For Supervisors',
    tags: ['FOR SUPERVISORS', 'SAMPLER'],
    title: 'Catalog Samplers for Film & TV',
    description:
      'Curated selections from the wider catalog, assembled for independent film pitches and supervisor briefs — organized by mood and scene, with stems and mixes available on request.',
    mediaType: 'image',
    mediaSrc:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=80',
    listenLabel: 'Listen — Film / TV / Score',
    listenUrl: DISCO_LINKS.filmTvScore,
    requestLabel: 'Request a sampler →',
    requestPackageName: 'Catalog Samplers for Film & TV',
  },
];

export const DISCO_CATALOG_GRID = [
  { label: 'Perfect Pitch — Music Selection', url: DISCO_LINKS.musicSelection },
  { label: 'Multi-Genre Catalog', url: DISCO_LINKS.multiGenre },
  { label: 'Additional Music Genres', url: DISCO_LINKS.additionalGenres },
  { label: 'Manuel Love — Reggaeton / Latin', url: DISCO_LINKS.manuelLove },
  { label: 'Film / TV / Score Selection', url: DISCO_LINKS.filmTvScore },
  { label: 'Big Texas — Braedn Lance (Release)', url: DISCO_LINKS.bigTexas },
] as const;

export const SUPERVISOR_POINTS = [
  {
    lead: 'Targeted pitches',
    body: 'selections matched to your brief and your scene, not a catalog dump.',
  },
  {
    lead: 'Production-ready files',
    body: 'stems, mixes, and arrangement notes available for the tracks we pitch.',
  },
  {
    lead: 'Independent-film friendly',
    body: 'we actively work with indie productions and understand their budgets and timelines.',
  },
  {
    lead: 'One conversation',
    body: 'reach the publisher directly and keep the negotiation moving.',
  },
  {
    lead: 'We own the masters',
    body: 'flexible, efficient licensing for commercial, promotional, and multimedia uses.',
  },
  {
    lead: 'Custom songcraft & scoring',
    body: 'original themes and tailored arrangements when a scene calls for something built from scratch.',
  },
] as const;

export const LICENSING_STEPS = [
  {
    num: '1',
    title: 'Send a brief',
    body: "Tell us the production, the scene, and the feeling you're after — or the exact track you already want.",
  },
  {
    num: '2',
    title: 'Hear the selections',
    body: 'We reply with listening links and the versions available, including stems and mixes where they exist.',
  },
  {
    num: '3',
    title: 'Agree the license',
    body: 'We settle usage, term, territory, and fee directly — sized to your production and budget.',
  },
  {
    num: '4',
    title: 'Deliver & cue',
    body: 'You get the files you need for the mix, and the paperwork your production office needs for the cue sheet.',
  },
] as const;
