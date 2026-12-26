/** Local photos of DT Academy students. Git-tracked under apps/web/public/images. */
export const STUDENT = '/images/hero-student.webp';

export const PHOTOS = {
  classroom: '/images/classroom-writing.webp',
  children: '/images/classroom-smiles.webp',
  outdoors: '/images/playground.webp',
  student: '/images/play-together.webp',
  parent: '/images/classroom-smiles.webp',
  hands: '/images/classroom-hands.webp',
  hero: '/images/hero-classroom.webp',
  arrival: '/images/arrival.webp',
};

export const LIBRARY_PHOTOS: { label: string; src: string }[] = [
  { label: 'Hero classroom', src: PHOTOS.hero },
  { label: 'Writing', src: PHOTOS.classroom },
  { label: 'Smiles', src: PHOTOS.children },
  { label: 'Playground', src: PHOTOS.outdoors },
  { label: 'Play together', src: PHOTOS.student },
  { label: 'Hands', src: PHOTOS.hands },
  { label: 'Arrival', src: PHOTOS.arrival },
  { label: 'Student portrait', src: STUDENT },
];
