export const photos = {
  heroMain: '/img/amis-posing.jpg',
  heroSide: '/img/couple-accessoires.jpg',
  heroSide2: '/img/groupe-rideau.jpg',
  strips: '/img/bandelette-photos.jpg',
  booth: '/img/cabine-photo.jpg',
}

export const gallery = [
  { src: '/img/amis-souriants.jpg', caption: 'la bande de la rentrée', date: '06.2026 · Paris 11e' },
  { src: '/img/couple-accessoires.jpg', caption: 'Emma & Tom', date: '14.06.2026 · Château de Gien' },
  { src: '/img/groupe-rideau.jpg', caption: 'rideau doré, 300 ex. max', date: 'semaine du 20.07' },
  { src: '/img/femmes-appareil.jpg', caption: 'la cabine prend la pose aussi', date: '02.07.2026 · Belleville' },
  { src: '/img/amis-appareil.jpg', caption: 'une minute de pause', date: '19.06.2026 · Vincennes' },
  { src: '/img/femmes-soiree.jpg', caption: 'dernier tirage de la nuit', date: '27.06.2026 · Bastille' },
  { src: '/img/amis-posing.jpg', caption: 'pose, flash, tirage', date: '30.06.2026 · Buttes-Chaumont' },
  { src: '/img/cabine-photo.jpg', caption: 'la cabine en tournée', date: 'juillet 2026 · IDF' },
]

export const steps = [
  {
    n: '01',
    title: 'Pose',
    text: 'Deux à douze dans la cabine. Les accessoires sont dans la caisse — moustaches, cadres, chapeaux. Sers-toi.',
  },
  {
    n: '02',
    title: 'Flash',
    text: 'Un éclair, une prise. Si elle ne te plaît pas, recommence. Les tirages ne coûtent rien de plus.',
  },
  {
    n: '03',
    title: '90 secondes',
    text: 'Le tirage sort de la cabine et la chimie développe l’image sous tes yeux, comme une photo d’été.',
  },
  {
    n: '04',
    title: 'Entre tes mains',
    text: 'Légende manuscrite, cadre choisi, date imprimée. Tu repars avec le tirage, pas avec un fichier.',
  },
]

export const prices = [
  {
    name: "L'Éclair",
    price: '380 €',
    time: '2 h',
    prints: 'jusqu’à 50 tirages',
    features: [
      'Cabine + opérateur·rice',
      'Cadre blanc + légende manuscrite',
      'Date et lieu imprimés',
      'Accessoires inclus',
    ],
    cta: 'Réserver L’Éclair',
    highlighted: false,
  },
  {
    name: 'Le Format',
    price: '590 €',
    time: '4 h',
    prints: 'tirages illimités',
    features: [
      'Tout ce qui est dans L’Éclair',
      'Tirages illimités',
      'Cadre au choix (4 couleurs)',
      'Livre d’or à compléter par les invités',
    ],
    cta: 'Réserver Le Format',
    highlighted: true,
  },
  {
    name: 'La Grande Nuit',
    price: '890 €',
    time: '8 h',
    prints: 'tirages illimités',
    features: [
      'Tout ce qui est dans Le Format',
      'Bandeau imprimé aux couleurs de l’événement',
      'Planche-contact offerte à l’organisateur·rice',
      'Déplacement hors Île-de-France inclus',
    ],
    cta: 'Réserver La Grande Nuit',
    highlighted: false,
  },
]

export const frameTones = [
  { id: 'cream', name: 'Blanc polaroid', bg: '#fffcf4', fg: '#22332c' },
  { id: 'film', name: 'Vert chimie', bg: '#2e6b4e', fg: '#fffcf4' },
  { id: 'flash', name: 'Flash', bg: '#e4572e', fg: '#fffcf4' },
  { id: 'ink', name: 'Encre', bg: '#22332c', fg: '#fffcf4' },
]

export const tapeColors = [
  { id: 'cream', name: 'Ruban clair', bg: '#fffcf4' },
  { id: 'film', name: 'Ruban chimie', bg: '#9bc4ac' },
  { id: 'flash', name: 'Ruban flash', bg: '#e4572e' },
  { id: 'ink', name: 'Ruban encre', bg: '#22332c' },
]
