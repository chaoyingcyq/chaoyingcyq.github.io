export type ReadingCategory =
  | 'Philosophy & Science'
  | 'Fiction'
  | 'Light Novels, Manga & Anime';

export type ReadingStatus = 'Currently Reading' | 'Essential' | 'Recommended';

export interface ReadingItem {
  title: string;
  author: string;
  year?: number;
  yearLabel?: string;
  format?: string;
  cover?: string;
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
    yearLabel: '1927',
    format: 'Philosophy',
    cover: '/covers/readings/being-and-time.jpg',
    category: 'Philosophy & Science',
    status: 'Recommended',
    tags: ['Philosophy'],
  },
  {
    title: 'Cosmos',
    author: 'Carl Sagan',
    yearLabel: '1980',
    format: 'Popular Science',
    cover: '/covers/readings/cosmos.jpg',
    category: 'Philosophy & Science',
    status: 'Recommended',
    tags: ['Science', 'Popular Science'],
  },
  {
    title: 'Dracula',
    author: 'Bram Stoker',
    yearLabel: '1897',
    format: 'Novel',
    cover: '/covers/readings/dracula.jpg',
    category: 'Fiction',
    status: 'Recommended',
    tags: ['Classics', 'Gothic'],
  },
  {
    title: 'Fate/stay night',
    author: 'Kinoko Nasu (Type-Moon)',
    yearLabel: '2004',
    format: 'Visual Novel / Anime',
    cover: '/covers/readings/fate-stay-night.jpg',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Visual Novel', 'Anime', 'Fantasy'],
  },
  {
    title: 'Fate/Zero',
    author: 'Gen Urobuchi',
    yearLabel: '2006',
    format: 'Light Novel / Anime',
    cover: '/covers/readings/fate-zero.jpg',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Light Novel', 'Anime', 'Fantasy'],
  },
  {
    title: 'Flowers for Algernon',
    author: 'Daniel Keyes',
    yearLabel: '1966',
    format: 'Novel',
    cover: '/covers/readings/flowers-for-algernon.jpg',
    category: 'Fiction',
    status: 'Recommended',
    tags: ['Fiction', 'Sci-Fi', 'Classics'],
  },
  {
    title: "Frieren: Beyond Journey's End",
    author: 'Kanehito Yamada & Tsukasa Abe',
    yearLabel: '2020',
    format: 'Manga / Anime',
    cover: '/covers/readings/frieren.jpg',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Manga', 'Anime', 'Fantasy'],
  },
  {
    title: 'Inferno',
    author: 'Dante Alighieri',
    yearLabel: '1320',
    format: 'Epic Poetry',
    cover: '/covers/readings/inferno.jpg',
    category: 'Fiction',
    status: 'Recommended',
    tags: ['Classics', 'Poetry'],
  },
  {
    title: 'Katekyo Hitman Reborn!',
    author: 'Akira Amano',
    yearLabel: '2004',
    format: 'Manga / Anime',
    cover: '/covers/readings/katekyo-hitman-reborn.jpg',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Manga', 'Anime'],
  },
  {
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    yearLabel: '2021',
    format: 'Novel',
    cover: '/covers/readings/klara-and-the-sun.jpg',
    category: 'Fiction',
    status: 'Recommended',
    tags: ['Fiction', 'Sci-Fi'],
  },
  {
    title: 'Mushoku Tensei: Jobless Reincarnation',
    author: 'Rifujin na Magonote',
    yearLabel: '2014',
    format: 'Light Novel',
    cover: '/covers/readings/mushoku-tensei.jpg',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Light Novel', 'Fantasy'],
  },
  {
    title: 'Overgeared',
    author: 'Park Saenal',
    yearLabel: '2014',
    format: 'Web Novel / Manhwa',
    cover: '/covers/readings/overgeared.jpg',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Web Novel', 'Manhwa', 'Fantasy'],
  },
  {
    title: 'Tao Te Ching',
    author: 'Laozi',
    yearLabel: 'c. 4th c. BCE',
    format: 'Philosophy',
    cover: '/covers/readings/tao-te-ching.jpg',
    category: 'Philosophy & Science',
    status: 'Recommended',
    tags: ['Philosophy', 'Bilingual'],
    note: 'Bilingual English–Chinese edition.',
  },
  {
    title: 'The Garden of Sinners (Kara no Kyoukai)',
    author: 'Kinoko Nasu (Type-Moon)',
    yearLabel: '1998',
    format: 'Light Novel / Anime',
    cover: '/covers/readings/garden-of-sinners.jpg',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Light Novel', 'Anime', 'Urban Fantasy'],
  },
  {
    title: 'Too Many Losing Heroines! (Makeine)',
    author: 'Takibi Amamori',
    yearLabel: '2021',
    format: 'Light Novel / Anime',
    cover: '/covers/readings/makeine.jpg',
    category: 'Light Novels, Manga & Anime',
    status: 'Recommended',
    tags: ['Light Novel', 'Anime', 'Slice of Life'],
  },
];
