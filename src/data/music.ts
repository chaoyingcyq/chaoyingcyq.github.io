import type { CoverPattern } from '../components/MusicCover.astro';

export type MusicMood = 'Deep Focus' | 'High Momentum' | 'Narrative & Indie' | 'Study Playlists';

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
  context: string;
  palette: [string, string];
  pattern: CoverPattern;
  note: string;
  featuredTracks?: FeaturedTrack[];
}

export const musicMoods: MusicMood[] = [
  'Deep Focus',
  'High Momentum',
  'Narrative & Indie',
  'Study Playlists',
];

export const musicGrid: MusicEntry[] = [
  {
    id: 'baroque-repertoire',
    index: '01',
    title: 'Baroque Repertoire',
    artist: 'J. S. Bach, Vivaldi, Handel & Telemann',
    mood: 'Deep Focus',
    context: 'Derivations, problem sets & careful reading',
    palette: ['#2F2B26', '#C8A96B'],
    pattern: 'rings',
    note: 'Structured contrapuntal and concerto repertoire that keeps the mind calm, rhythmic, and locked in for long analytical stretches.',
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
    mood: 'Deep Focus',
    context: 'Weekend resets & evening writing',
    palette: ['#5D3F46', '#E5CFC4'],
    pattern: 'arc',
    note: 'From live Singapore Symphony Orchestra evenings to Chopin nocturnes and Paganini violin pieces. Expressive without pulling focus.',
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
    artist: 'Narrative J-Rock & J-Pop',
    mood: 'Narrative & Indie',
    context: 'Late afternoon walks & sketching ideas',
    palette: ['#22384F', '#7FA6C9'],
    pattern: 'horizon',
    note: 'Literary songwriting, bright guitars, and bittersweet melodies that always make quiet commutes feel cinematic.',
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
    mood: 'High Momentum',
    context: 'Powering through code & lab write-ups',
    palette: ['#1E4E5F', '#B6D5DC'],
    pattern: 'bars',
    note: 'Driving guitar hooks and kinetic choruses for the stretch where you just need energy and forward momentum.',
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
    artist: 'Vocaloid-Rooted J-Pop & Rock',
    mood: 'High Momentum',
    context: 'Quick adrenaline boosts between tasks',
    palette: ['#2E294E', '#C5B3E6'],
    pattern: 'prism',
    note: 'Unmistakable vocal range and theatrical arrangements blending electronic production, rock, and Vocaloid energy.',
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
    mood: 'Deep Focus',
    context: 'Simulations, plotting & deep-work sprints',
    palette: ['#27524A', '#93C5A3'],
    pattern: 'orbit',
    note: 'Wide orchestral and synth scores, from Frieren and Made in Abyss to Studio Ghibli suites, that turn routine debugging into a montage.',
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
    mood: 'High Momentum',
    context: 'Late-stage debugging & workouts',
    palette: ['#8C4A32', '#E8D5B5'],
    pattern: 'diagonal',
    note: 'A permanent staple: equal parts nostalgia and sheer energy when a stubborn script finally needs to cooperate.',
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
    mood: 'Narrative & Indie',
    context: 'Bus rides & unwinding after seminars',
    palette: ['#4A3B47', '#D6B8C8'],
    pattern: 'waves',
    note: 'Soaring riffs and cathartic choruses spanning brooding indie rock to classic 2000s pop-punk staples.',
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
    title: 'Study Playlists',
    artist: 'Library Focus & Analytical Focus & Momentum',
    mood: 'Study Playlists',
    context: 'Long library days & exam revision',
    palette: ['#1D5B57', '#D9CDB8'],
    pattern: 'grid',
    note: 'Two personal playlists built around steady tempo and minimal distraction: one for reading and writing, and one for derivations and MATLAB work.',
  },
];

export const musicList = musicGrid;
