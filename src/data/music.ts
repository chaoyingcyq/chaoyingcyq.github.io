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
  trackId: string;
}

export interface MusicEntry {
  id: string;
  index: string;
  title: string;
  artist: string;
  mood: MusicMood;
  palette: [string, string];
  pattern: CoverPattern;
  cover?: string;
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

function track(title: string, trackId: string): FeaturedTrack {
  return {
    title,
    trackId,
    url: `https://open.spotify.com/track/${trackId}`,
  };
}

export const musicGrid: MusicEntry[] = [
  {
    id: 'linkin-park',
    index: '01',
    title: 'Linkin Park',
    artist: 'Nu-Metal & Alt-Rock',
    mood: 'Rock & Alt-Rock',
    palette: ['#8C4A32', '#E8D5B5'],
    pattern: 'diagonal',
    cover: '/covers/music/linkin-park.jpg',
    note: 'Long-time favorite mixing older Meteora staples with the newer From Zero tracks.',
    featuredTracks: [
      track('Heavy Is the Crown', '2HBBM75Xv3o2Mqdyh1NcM0'),
      track('Somewhere I Belong', '3fjmSxt0PskST13CSdBUFx'),
      track('The Emptiness Machine', '1EDPVGbyPKJPeGqATwXZvN'),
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
    cover: '/covers/music/alt-rock-pop-punk.jpg',
    note: 'A mix of alt-rock riffs and 2000s pop-punk staples that stayed heavy in 2026.',
    featuredTracks: [
      track('Misery Business', '3l9CW99AHtExIRV4hW2N5m'),
      track('Decode', '4IDfVjI1TlB1UwlC01T4Bm'),
      track('Welcome to the DCC', '1eivMnftGIAIeTDUfTssVX'),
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
    cover: '/covers/music/hololive-mori-calliope.jpg',
    note: 'A big slice of my 2026 rotation, spanning rap-rock, synth pop, and stage originals.',
    anchor: {
      label: 'Filter in Top 2026 ↓',
      href: '#top-2026',
    },
    featuredTracks: [
      track('ABOVE BELOW', '446RW9TkvQNBHxJqD986nb'),
      track('AWAKE', '1jb8JI9CDoSrvkBZZNR7Sj'),
      track('Go-Getters', '2yW9IPUsCxoUlxjAguGNa4'),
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
    cover: '/covers/music/kessoku-j-rock.jpg',
    note: 'Upbeat J-rock with tight guitar hooks and loud choruses.',
    featuredTracks: [
      track('ギターと孤独と蒼い惑星', '1rgncjmlpHMP3DBhpagyVb'),
      track('Kanzen Kankaku Dreamer', '2jJah9GyleXqZSQxsMYxbQ'),
      track('AIZO', '65X2koe1LhDgQmRkNdJFv9'),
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
    cover: '/covers/music/ado.jpg',
    note: 'High-energy tracks blending rock, pop, and Vocaloid influences.',
    featuredTracks: [
      track('Show', '3K4gshVxh3IBi7XRhKZcp8'),
      track('Rebellion', '0uRSxWD7tGKceffpOeLUFn'),
      track('KIRA', '7FTTLL9jM3wcpgeCAJU9L6'),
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
    cover: '/covers/music/yorushika-j-pop.jpg',
    note: 'Guitar-driven J-rock and J-pop with strong melodies and storytelling.',
    featuredTracks: [
      track('最低界隈 - Saitei Kaiwai', '6LQMfHAZYxaX2AyRDnHp4K'),
      track('死神', '3tw4Jysd48kMcKsdnGYLee'),
      track('ただ君に晴れ', '3wJHCry960drNlAUGrJLmz'),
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
    cover: '/covers/music/giga-teddyloid-vocaloid.jpg',
    note: 'Club-ready Vocaloid and hyperpop production with fast bass drops.',
    featuredTracks: [
      track('化けの皮', '41Z2T75yQft0oEgqFb8sKm'),
      track('Beyond the way', '26I5UfjfxqsUAB2Ryr4utP'),
      track('劣等上等', '367IrkRR4wk5WtSL41rONn'),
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
    cover: '/covers/music/hamilton.jpg',
    note: 'Sharp lyricism and layered motifs from the Original Broadway Cast Recording.',
    featuredTracks: [
      track('Right Hand Man', '3nJYcY9yvKP8Oi2Ml8brXt'),
      track('Best of Wives and Best of Women', '1dZutYKh4BtPlxbC81wV34'),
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
    cover: '/covers/music/anime-game-osts.jpg',
    note: 'Orchestral and guitar-heavy cues from Fate/strange Fake, Frieren, and Devil May Cry 5.',
    featuredTracks: [
      track('INERTIA', '2joT0CjcGqc1fr8Fvk7itj'),
      track('BITE DOWN', '2AAqVZMYBqh8QOWTJ6TYjP'),
      track('Zoltraak', '3IQfe1CaR2vuk3CJwjTDCz'),
      track('Bury the Light', '0FcS0Cpz3tK1DLXIzr6iL2'),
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
    cover: '/covers/music/baroque-repertoire.jpg',
    note: 'Structured Baroque concertos and suites that work well as background listening.',
    featuredTracks: [
      track('Brandenburg Concerto No. 3, BWV 1048', '7Htuvd99oJ6sv3cwNVkSte'),
      track('The Four Seasons: Spring', '2SUVP01rFiE6jwonGoSBN9'),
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
    cover: '/covers/music/orchestral-classical.jpg',
    note: 'Live Singapore Symphony Orchestra concerts, Chopin nocturnes, and Paganini violin pieces.',
    featuredTracks: [
      track('Chopin: Nocturne No. 2', '1VNvsvEsUpuUCbHpVop1vo'),
      track('Paganini: Duo merveille', '33fziwzXblETNryD2hJ1Bz'),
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
    cover: '/covers/music/indie-pop-mandopop.jpg',
    note: 'Slower grooves, indie pop, K-pop, and Mandopop picks between heavier rock and J-rock sessions.',
    featuredTracks: [
      track('Dracula', '1NXbNEAcPvY5G1xvfN57aA'),
      track('若無你我欲去佗位', '76EfpqmO6JUL2TTR1SIGwz'),
      track('甲乙丙丁Strangers', '629FqLOdjtsXh5b45FTk43'),
    ],
  },
];

export const musicList = musicGrid;
