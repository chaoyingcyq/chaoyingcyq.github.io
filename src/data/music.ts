import type { CoverPattern } from '../components/MusicCover.astro';

export type MusicMood =
  | 'Rock & Alt-Rock'
  | 'J-Rock & J-Pop'
  | 'hololive & VTuber'
  | 'Soundtracks & Musicals'
  | 'Vocaloid & Electronic'
  | 'Classical'
  | 'Pop & C-Pop';

export interface FeaturedTrack {
  title: string;
  url: string;
}

export interface MusicEntry {
  id: string;
  index: string;
  title: string;
  artist: string;
  mood: MusicMood;
  palette: [string, string];
  pattern: CoverPattern;
  note: string;
  anchor?: {
    label: string;
    href: string;
  };
  featuredTracks?: FeaturedTrack[];
}

export const musicMoods: MusicMood[] = [
  'Rock & Alt-Rock',
  'J-Rock & J-Pop',
  'hololive & VTuber',
  'Soundtracks & Musicals',
  'Vocaloid & Electronic',
  'Classical',
  'Pop & C-Pop',
];

export const musicGrid: MusicEntry[] = [
  {
    id: 'linkin-park',
    index: '01',
    title: 'Linkin Park',
    artist: 'Nu-Metal & Alt-Rock',
    mood: 'Rock & Alt-Rock',
    palette: ['#8C4A32', '#E8D5B5'],
    pattern: 'diagonal',
    note: 'Long-time favorite mixing older Meteora staples with the newer From Zero tracks.',
    featuredTracks: [
      {
        title: 'Heavy Is the Crown',
        url: 'https://open.spotify.com/track/2HBBM75Xv3o2Mqdyh1NcM0',
      },
      {
        title: 'Somewhere I Belong',
        url: 'https://open.spotify.com/track/3fjmSxt0PskST13CSdBUFx',
      },
      {
        title: 'The Emptiness Machine',
        url: 'https://open.spotify.com/track/1EDPVGbyPKJPeGqATwXZvN',
      },
    ],
  },
  {
    id: 'alt-rock-pop-punk',
    index: '02',
    title: 'Alt-Rock & Pop-Punk',
    artist: 'Paramore, Fall Out Boy, Nothing But Thieves & Bring Me The Horizon',
    mood: 'Rock & Alt-Rock',
    palette: ['#4A3B47', '#D6B8C8'],
    pattern: 'waves',
    note: 'A mix of alt-rock riffs and 2000s pop-punk staples that stayed heavy in 2026.',
    featuredTracks: [
      {
        title: 'Misery Business',
        url: 'https://open.spotify.com/track/3l9CW99AHtExIRV4hW2N5m',
      },
      {
        title: 'Decode',
        url: 'https://open.spotify.com/track/4IDfVjI1TlB1UwlC01T4Bm',
      },
      {
        title: 'Welcome to the DCC',
        url: 'https://open.spotify.com/track/1eivMnftGIAIeTDUfTssVX',
      },
    ],
  },
  {
    id: 'hololive-mori-calliope',
    index: '03',
    title: 'hololive & Mori Calliope',
    artist: 'Mori Calliope, Hoshimachi Suisei, Houshou Marine, hololive -Justice-, IRyS & Midnight Grand Orchestra',
    mood: 'hololive & VTuber',
    palette: ['#1E3A5F', '#90C2E7'],
    pattern: 'star',
    note: 'A big slice of my 2026 rotation, spanning rap-rock, synth pop, and stage originals.',
    anchor: {
      label: 'Filter in Top 2026 ↓',
      href: '#top-2026',
    },
    featuredTracks: [
      {
        title: 'ABOVE BELOW',
        url: 'https://open.spotify.com/track/446RW9TkvQNBHxJqD986nb',
      },
      {
        title: 'AWAKE',
        url: 'https://open.spotify.com/track/1jb8JI9CDoSrvkBZZNR7Sj',
      },
      {
        title: 'Go-Getters',
        url: 'https://open.spotify.com/track/2yW9IPUsCxoUlxjAguGNa4',
      },
    ],
  },
  {
    id: 'kessoku-j-rock',
    index: '04',
    title: 'kessoku band & J-Rock',
    artist: 'kessoku band, ONE OK ROCK, King Gnu, 10-FEET & ASIAN KUNG-FU GENERATION',
    mood: 'J-Rock & J-Pop',
    palette: ['#1E4E5F', '#B6D5DC'],
    pattern: 'bars',
    note: 'Upbeat J-rock with tight guitar hooks and loud choruses.',
    featuredTracks: [
      {
        title: 'ギターと孤独と蒼い惑星',
        url: 'https://open.spotify.com/track/1rgncjmlpHMP3DBhpagyVb',
      },
      {
        title: 'Kanzen Kankaku Dreamer',
        url: 'https://open.spotify.com/track/2jJah9GyleXqZSQxsMYxbQ',
      },
      {
        title: 'AIZO',
        url: 'https://open.spotify.com/track/65X2koe1LhDgQmRkNdJFv9',
      },
    ],
  },
  {
    id: 'ado',
    index: '05',
    title: 'Ado',
    artist: 'J-Pop & Rock',
    mood: 'J-Rock & J-Pop',
    palette: ['#2E294E', '#C5B3E6'],
    pattern: 'prism',
    note: 'High-energy tracks blending rock, pop, and Vocaloid influences.',
    featuredTracks: [
      {
        title: 'Show',
        url: 'https://open.spotify.com/track/3K4gshVxh3IBi7XRhKZcp8',
      },
      {
        title: 'Rebellion',
        url: 'https://open.spotify.com/track/0uRSxWD7tGKceffpOeLUFn',
      },
      {
        title: 'KIRA',
        url: 'https://open.spotify.com/track/7FTTLL9jM3wcpgeCAJU9L6',
      },
    ],
  },
  {
    id: 'yorushika-j-pop',
    index: '06',
    title: 'Yorushika & J-Pop',
    artist: 'Yorushika, tuki., Kenshi Yonezu & natori',
    mood: 'J-Rock & J-Pop',
    palette: ['#22384F', '#7FA6C9'],
    pattern: 'horizon',
    note: 'Guitar-driven J-rock and J-pop with strong melodies and storytelling.',
    featuredTracks: [
      {
        title: '最低界隈 - Saitei Kaiwai',
        url: 'https://open.spotify.com/track/6LQMfHAZYxaX2AyRDnHp4K',
      },
      {
        title: '死神',
        url: 'https://open.spotify.com/track/3tw4Jysd48kMcKsdnGYLee',
      },
      {
        title: 'ただ君に晴れ',
        url: 'https://open.spotify.com/track/3wJHCry960drNlAUGrJLmz',
      },
    ],
  },
  {
    id: 'giga-teddyloid-vocaloid',
    index: '07',
    title: 'Giga, TeddyLoid & Vocaloid',
    artist: 'Giga, TeddyLoid, MAISONdes & 9Lana',
    mood: 'Vocaloid & Electronic',
    palette: ['#184E77', '#89C2D9'],
    pattern: 'diamond',
    note: 'Club-ready Vocaloid and hyperpop production with fast bass drops.',
    featuredTracks: [
      {
        title: '化けの皮',
        url: 'https://open.spotify.com/track/41Z2T75yQft0oEgqFb8sKm',
      },
      {
        title: 'Beyond the way',
        url: 'https://open.spotify.com/track/26I5UfjfxqsUAB2Ryr4utP',
      },
      {
        title: '劣等上等',
        url: 'https://open.spotify.com/track/367IrkRR4wk5WtSL41rONn',
      },
    ],
  },
  {
    id: 'hamilton',
    index: '08',
    title: 'Hamilton',
    artist: 'Lin-Manuel Miranda & Original Broadway Cast',
    mood: 'Soundtracks & Musicals',
    palette: ['#3B2E1E', '#DFC07A'],
    pattern: 'steps',
    note: 'Sharp lyricism and layered motifs from the Original Broadway Cast Recording.',
    featuredTracks: [
      {
        title: 'Right Hand Man',
        url: 'https://open.spotify.com/track/3nJYcY9yvKP8Oi2Ml8brXt',
      },
      {
        title: 'Best of Wives and Best of Women',
        url: 'https://open.spotify.com/track/1dZutYKh4BtPlxbC81wV34',
      },
    ],
  },
  {
    id: 'anime-game-osts',
    index: '09',
    title: 'Anime & Game OSTs',
    artist: 'Sawano Hiroyuki, Evan Call, Casey Edwards & RADWIMPS',
    mood: 'Soundtracks & Musicals',
    palette: ['#27524A', '#93C5A3'],
    pattern: 'orbit',
    note: 'Orchestral and guitar-heavy cues from Fate/strange Fake, Frieren, and Devil May Cry 5.',
    featuredTracks: [
      {
        title: 'INERTIA',
        url: 'https://open.spotify.com/track/2joT0CjcGqc1fr8Fvk7itj',
      },
      {
        title: 'BITE DOWN',
        url: 'https://open.spotify.com/track/2AAqVZMYBqh8QOWTJ6TYjP',
      },
      {
        title: 'Zoltraak',
        url: 'https://open.spotify.com/track/3IQfe1CaR2vuk3CJwjTDCz',
      },
      {
        title: 'Bury the Light',
        url: 'https://open.spotify.com/track/0FcS0Cpz3tK1DLXIzr6iL2',
      },
    ],
  },
  {
    id: 'baroque-repertoire',
    index: '10',
    title: 'Baroque Repertoire',
    artist: 'J. S. Bach, Vivaldi, Handel & Telemann',
    mood: 'Classical',
    palette: ['#2F2B26', '#C8A96B'],
    pattern: 'rings',
    note: 'Structured Baroque concertos and suites that work well as background listening.',
    featuredTracks: [
      {
        title: 'Brandenburg Concerto No. 3, BWV 1048',
        url: 'https://open.spotify.com/track/7Htuvd99oJ6sv3cwNVkSte',
      },
      {
        title: 'The Four Seasons: Spring',
        url: 'https://open.spotify.com/track/2SUVP01rFiE6jwonGoSBN9',
      },
    ],
  },
  {
    id: 'orchestral-classical',
    index: '11',
    title: 'Orchestral & Classical',
    artist: 'Singapore Symphony Orchestra, Paganini & Chopin',
    mood: 'Classical',
    palette: ['#5D3F46', '#E5CFC4'],
    pattern: 'arc',
    note: 'Live Singapore Symphony Orchestra concerts, Chopin nocturnes, and Paganini violin pieces.',
    featuredTracks: [
      {
        title: 'Chopin: Nocturne No. 2',
        url: 'https://open.spotify.com/track/1VNvsvEsUpuUCbHpVop1vo',
      },
      {
        title: 'Paganini: Duo merveille',
        url: 'https://open.spotify.com/track/33fziwzXblETNryD2hJ1Bz',
      },
    ],
  },
  {
    id: 'indie-pop-mandopop',
    index: '12',
    title: 'Indie, Pop & Mandopop',
    artist: 'Tame Impala, Hayley Williams, 黃奇斌, Jess Lee & G-DRAGON',
    mood: 'Pop & C-Pop',
    palette: ['#146292', '#D7EEF6'],
    pattern: 'grid',
    note: 'Slower grooves, indie pop, K-pop, and Mandopop picks between heavier rock and J-rock sessions.',
    featuredTracks: [
      {
        title: 'Dracula',
        url: 'https://open.spotify.com/track/1NXbNEAcPvY5G1xvfN57aA',
      },
      {
        title: '若無你我欲去佗位',
        url: 'https://open.spotify.com/track/76EfpqmO6JUL2TTR1SIGwz',
      },
      {
        title: '甲乙丙丁Strangers',
        url: 'https://open.spotify.com/track/629FqLOdjtsXh5b45FTk43',
      },
    ],
  },
];

export const musicList = musicGrid;
