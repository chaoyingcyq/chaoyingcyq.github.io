export type ReadingCategory =
  | 'Ultrafast Spectroscopy & Physical Chemistry'
  | 'Philosophy & Science'
  | 'Fiction'
  | 'Light Novels, Manga & Anime';

export type ReadingStatus = 'Currently Reading' | 'Essential' | 'Recommended';

export interface ReadingItem {
  title: string;
  author: string;
  year?: number;
  category: ReadingCategory;
  status: ReadingStatus;
  tags?: string[];
  url?: string;
  note?: string;
}

export const readingCategories: ReadingCategory[] = [
  'Ultrafast Spectroscopy & Physical Chemistry',
  'Philosophy & Science',
  'Fiction',
  'Light Novels, Manga & Anime',
];

export const readings: ReadingItem[] = [
  {
    title: 'Principles of Nonlinear Optical Spectroscopy',
    author: 'Shaul Mukamel',
    category: 'Ultrafast Spectroscopy & Physical Chemistry',
    status: 'Essential',
    tags: ['Nonlinear Optics', '2DES', 'Reference'],
    note: 'Core reference for third-order response theory and multidimensional spectroscopy.',
  },
  {
    title: 'Concepts and Methods of 2D Infrared Spectroscopy',
    author: 'Peter Hamm & Martin Zanni',
    year: 2011,
    category: 'Ultrafast Spectroscopy & Physical Chemistry',
    status: 'Essential',
    tags: ['2D Spectroscopy', 'Polarization', 'Feynman Diagrams'],
    note: 'Key reference on multidimensional spectroscopy, polarization schemes, and double-sided Feynman pathways, cited in my Odyssey 2026 P-2DES work.',
  },
  {
    title: 'Femtosecond Laser Pulses: Principles and Experiments',
    author: 'Claude Rullière, ed.',
    category: 'Ultrafast Spectroscopy & Physical Chemistry',
    status: 'Recommended',
    tags: ['Ultrafast Optics', 'Laser Physics'],
    note: 'Ultrafast laser optics and pulse characterization.',
  },
  {
    title: 'Being and Time',
    author: 'Martin Heidegger',
    category: 'Philosophy & Science',
    status: 'Recommended',
    tags: ['Philosophy'],
  },
  {
    title: 'Tao Te Ching',
    author: 'Laozi',
    category: 'Philosophy & Science',
    status: 'Recommended',
    tags: ['Philosophy', 'Bilingual'],
    note: 'Bilingual English–Chinese edition.',
  },
  {
    title: 'Cosmos',
    author: 'Carl Sagan',
    category: 'Philosophy & Science',
    status: 'Recommended',
    tags: ['Science', 'Popular Science'],
  },
  {
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    category: 'Fiction',
    status: 'Recommended',
    tags: ['Fiction', 'Sci-Fi'],
  },
  {
    title: 'Inferno',
    author: 'Dante Alighieri',
    category: 'Fiction',
    status: 'Recommended',
    tags: ['Classics', 'Poetry'],
  },
  {
    title: 'Dracula',
    author: 'Bram Stoker',
    category: 'Fiction',
    status: 'Recommended',
    tags: ['Classics', 'Gothic'],
  },
  {
    title: 'Mushoku Tensei: Jobless Reincarnation',
    author: 'Rifujin na Magonote',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Light Novel', 'Fantasy'],
  },
  {
    title: "Frieren: Beyond Journey's End",
    author: 'Kanehito Yamada & Tsukasa Abe',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Manga', 'Anime', 'Fantasy'],
  },
  {
    title: 'Fate/stay night',
    author: 'Kinoko Nasu (Type-Moon)',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Visual Novel', 'Anime', 'Fantasy'],
  },
  {
    title: 'Fate/Zero',
    author: 'Gen Urobuchi',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Light Novel', 'Anime', 'Fantasy'],
  },
  {
    title: 'Overgeared',
    author: 'Park Saenal',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Web Novel', 'Manhwa', 'Fantasy'],
  },
  {
    title: 'Katekyo Hitman Reborn!',
    author: 'Akira Amano',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Manga', 'Anime'],
  },
];
