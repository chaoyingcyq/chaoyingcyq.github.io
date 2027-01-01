export type ReadingCategory =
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
  'Philosophy & Science',
  'Fiction',
  'Light Novels, Manga & Anime',
];

export const readings: ReadingItem[] = [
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
    title: 'Flowers for Algernon',
    author: 'Daniel Keyes',
    category: 'Fiction',
    status: 'Recommended',
    tags: ['Fiction', 'Sci-Fi', 'Classics'],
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
    title: 'The Garden of Sinners (Kara no Kyoukai)',
    author: 'Kinoko Nasu (Type-Moon)',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Light Novel', 'Anime', 'Urban Fantasy'],
  },
  {
    title: "Frieren: Beyond Journey's End",
    author: 'Kanehito Yamada & Tsukasa Abe',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Manga', 'Anime', 'Fantasy'],
  },
  {
    title: 'Mushoku Tensei: Jobless Reincarnation',
    author: 'Rifujin na Magonote',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Light Novel', 'Fantasy'],
  },
  {
    title: 'Too Many Losing Heroines! (Makeine)',
    author: 'Takibi Amamori',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Light Novel', 'Anime', 'Slice of Life'],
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
