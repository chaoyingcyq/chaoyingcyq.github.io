import type { CoverPattern } from '../components/MusicCover.astro';

export type MusicMood = 'Classical' | 'J-Rock & J-Pop' | 'Soundtracks' | 'Rock' | 'Playlists';

export interface FeaturedTrack {
  title: string;
  url: string;
}

export interface PlaylistTrack {
  num: string;
  title: string;
  artist: string;
  tag: string;
  duration: string;
  url: string;
}

export const tenTrackPlaylist: PlaylistTrack[] = [
  {
    num: '01',
    title: 'Brandenburg Concerto No. 3 in G Major, BWV 1048: III. Allegro',
    artist: 'Johann Sebastian Bach, London Philharmonic Orchestra',
    tag: 'Classical',
    duration: '5:45',
    url: 'https://open.spotify.com/track/7Htuvd99oJ6sv3cwNVkSte',
  },
  {
    num: '02',
    title: 'Experience',
    artist: 'Ludovico Einaudi, Daniel Hope, I Virtuosi Italiani',
    tag: 'Instrumental',
    duration: '5:15',
    url: 'https://open.spotify.com/track/1BncfTJAWxrsxyT9culBrj',
  },
  {
    num: '03',
    title: 'Palladio: I. Allegretto',
    artist: 'Karl Jenkins, London Symphony Orchestra',
    tag: 'Orchestral',
    duration: '3:47',
    url: 'https://open.spotify.com/track/4FycxLfl7H5CQnqw9J6LXZ',
  },
  {
    num: '04',
    title: 'Zanarkand',
    artist: 'Nobuo Uematsu',
    tag: 'Soundtrack',
    duration: '3:05',
    url: 'https://open.spotify.com/track/5NP9bhvIp2XGY3Xl0ICAub',
  },
  {
    num: '05',
    title: 'The Last Smile',
    artist: 'Joe Hisaishi, Royal Philharmonic Orchestra',
    tag: 'Soundtrack',
    duration: '2:20',
    url: 'https://open.spotify.com/track/162Nwflqsrb2vpMsUZwp6Y',
  },
  {
    num: '06',
    title: 'Zoltraak',
    artist: 'Evan Call',
    tag: 'Soundtrack',
    duration: '2:21',
    url: 'https://open.spotify.com/track/3IQfe1CaR2vuk3CJwjTDCz',
  },
  {
    num: '07',
    title: '晴る (Haru)',
    artist: 'Yorushika',
    tag: 'J-Rock',
    duration: '4:33',
    url: 'https://open.spotify.com/track/6kFIakexzgsZwsfWDmb36o',
  },
  {
    num: '08',
    title: 'The Beginning',
    artist: 'ONE OK ROCK',
    tag: 'J-Rock',
    duration: '4:53',
    url: 'https://open.spotify.com/track/2vAuqfENmrnySgcKHAwsZJ',
  },
  {
    num: '09',
    title: 'If I Get High',
    artist: 'Nothing But Thieves',
    tag: 'Alt-Rock',
    duration: '3:27',
    url: 'https://open.spotify.com/track/15I2gq8Nill5zwxabTFD6f',
  },
  {
    num: '10',
    title: 'Leave Out All The Rest',
    artist: 'Linkin Park',
    tag: 'Rock',
    duration: '3:29',
    url: 'https://open.spotify.com/track/0sp00HSXkQyqTa6QqM0O8V',
  },
];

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
  'Classical',
  'J-Rock & J-Pop',
  'Soundtracks',
  'Rock',
  'Playlists',
];

export const musicGrid: MusicEntry[] = [
  {
    id: 'baroque-repertoire',
    index: '01',
    title: 'Baroque Repertoire',
    artist: 'J. S. Bach, Vivaldi, Handel & Telemann',
    mood: 'Classical',
    palette: ['#2F2B26', '#C8A96B'],
    pattern: 'rings',
    note: 'Steady, structured Baroque concertos and suites that are easy to have on in the background.',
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
    index: '02',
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
    id: 'yorushika',
    index: '03',
    title: 'Yorushika',
    artist: 'J-Rock & J-Pop',
    mood: 'J-Rock & J-Pop',
    palette: ['#22384F', '#7FA6C9'],
    pattern: 'horizon',
    note: 'Bright guitar arrangements, great storytelling, and melodies that are easy to replay.',
    featuredTracks: [
      {
        title: 'ただ君に晴れ',
        url: 'https://open.spotify.com/track/3wJHCry960drNlAUGrJLmz',
      },
      {
        title: 'だから僕は音楽を辞めた',
        url: 'https://open.spotify.com/track/5j7ixaLeGTGSv4DzKs0pCM',
      },
    ],
  },
  {
    id: 'j-rock-essentials',
    index: '04',
    title: 'ONE OK ROCK & J-Rock',
    artist: 'ONE OK ROCK, THE ORAL CIGARETTES, RADWIMPS & kessoku band',
    mood: 'J-Rock & J-Pop',
    palette: ['#1E4E5F', '#B6D5DC'],
    pattern: 'bars',
    note: 'Upbeat J-rock with strong guitar hooks and big choruses.',
    featuredTracks: [
      {
        title: 'The Beginning',
        url: 'https://open.spotify.com/track/2vAuqfENmrnySgcKHAwsZJ',
      },
      {
        title: '青春コンプレックス',
        url: 'https://open.spotify.com/track/60nwK1iMgnFCznF6FiNfts',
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
    note: 'Standout vocals and high-energy arrangements mixing rock, pop, and Vocaloid influences.',
    featuredTracks: [
      {
        title: 'Usseewa',
        url: 'https://open.spotify.com/track/61KYsWS25JXUO4fGb1138X',
      },
      {
        title: 'New Genesis',
        url: 'https://open.spotify.com/track/6A8NfypDHuwiLWbo4a1yca',
      },
    ],
  },
  {
    id: 'anime-film-osts',
    index: '06',
    title: 'Anime & Film OSTs',
    artist: 'Sawano Hiroyuki, Evan Call, Kevin Penkin & Joe Hisaishi',
    mood: 'Soundtracks',
    palette: ['#27524A', '#93C5A3'],
    pattern: 'orbit',
    note: 'Orchestral and synth soundtracks from Frieren, Made in Abyss, and Studio Ghibli films.',
    featuredTracks: [
      {
        title: 'Zoltraak',
        url: 'https://open.spotify.com/track/3IQfe1CaR2vuk3CJwjTDCz',
      },
      {
        title: 'INERTIA',
        url: 'https://open.spotify.com/track/2joT0CjcGqc1fr8Fvk7itj',
      },
    ],
  },
  {
    id: 'linkin-park',
    index: '07',
    title: 'Linkin Park',
    artist: 'Nu-Metal & Alt-Rock',
    mood: 'Rock',
    palette: ['#8C4A32', '#E8D5B5'],
    pattern: 'diagonal',
    note: 'Long-time favorite and regular go-to for high-energy tracks and gym sessions.',
    featuredTracks: [
      {
        title: 'Faint',
        url: 'https://open.spotify.com/track/4Yf5bqU3NK4kNOypcrLYwU',
      },
      {
        title: 'The Emptiness Machine',
        url: 'https://open.spotify.com/track/1EDPVGbyPKJPeGqATwXZvN',
      },
    ],
  },
  {
    id: 'alt-rock-pop-punk',
    index: '08',
    title: 'Alt-Rock & Pop-Punk',
    artist: 'Nothing But Thieves, Paramore & Fall Out Boy',
    mood: 'Rock',
    palette: ['#4A3B47', '#D6B8C8'],
    pattern: 'waves',
    note: 'A mix of alt-rock riffs and 2000s pop-punk favorites.',
    featuredTracks: [
      {
        title: 'Amsterdam',
        url: 'https://open.spotify.com/track/454I78HEySdcHE8fcVabTb',
      },
      {
        title: 'All I Wanted',
        url: 'https://open.spotify.com/track/1Bv3h7Vc4AaYA2BcSM3rVd',
      },
    ],
  },
  {
    id: 'study-playlists',
    index: '09',
    title: '10-Track Playlist',
    artist: '10 songs · 39 min',
    mood: 'Playlists',
    palette: ['#1D5B57', '#D9CDB8'],
    pattern: 'grid',
    note: 'Ten tracks put together from my Spotify library, moving from Baroque and orchestral pieces into soundtracks, J-rock, and rock.',
    anchor: {
      label: 'Jump to all 10 tracks ↓',
      href: '#playlist',
    },
    featuredTracks: [
      {
        title: 'Brandenburg Concerto No. 3, BWV 1048',
        url: 'https://open.spotify.com/track/7Htuvd99oJ6sv3cwNVkSte',
      },
      {
        title: 'Experience',
        url: 'https://open.spotify.com/track/1BncfTJAWxrsxyT9culBrj',
      },
      {
        title: '晴る (Haru)',
        url: 'https://open.spotify.com/track/6kFIakexzgsZwsfWDmb36o',
      },
    ],
  },
];

export const musicList = musicGrid;
