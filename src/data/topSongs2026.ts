export type TopSongCategory =
  | 'hololive & VTuber'
  | 'J-Rock & J-Pop'
  | 'Rock & Alt-Rock'
  | 'Soundtracks'
  | 'Vocaloid & Electronic'
  | 'Pop & C-Pop';

export const topSongCategories: TopSongCategory[] = [
  'hololive & VTuber',
  'J-Rock & J-Pop',
  'Rock & Alt-Rock',
  'Soundtracks',
  'Vocaloid & Electronic',
  'Pop & C-Pop',
];

export interface TopSongItem {
  rank: string;
  title: string;
  artist: string;
  album: string;
  category: TopSongCategory;
  duration: string;
  url: string;
}

export const topSongsTotalDuration = "5 hr 56 min";

export const topSongs2026: TopSongItem[] = [
  {
    "rank": "01",
    "title": "ABOVE BELOW",
    "artist": "Elizabeth Rose Bloodflame, Raora Panthera, Cecilia Immergreen, Gigi Murin, hololive -Justice-",
    "album": "ABOVE BELOW",
    "category": "hololive & VTuber",
    "duration": "3:21",
    "url": "https://open.spotify.com/track/446RW9TkvQNBHxJqD986nb"
  },
  {
    "rank": "02",
    "title": "Misery Business",
    "artist": "Paramore",
    "album": "Riot!",
    "category": "Rock & Alt-Rock",
    "duration": "3:32",
    "url": "https://open.spotify.com/track/3l9CW99AHtExIRV4hW2N5m"
  },
  {
    "rank": "03",
    "title": "Heavy Is the Crown",
    "artist": "Linkin Park",
    "album": "From Zero",
    "category": "Rock & Alt-Rock",
    "duration": "2:47",
    "url": "https://open.spotify.com/track/2HBBM75Xv3o2Mqdyh1NcM0"
  },
  {
    "rank": "04",
    "title": "ギターと孤独と蒼い惑星",
    "artist": "kessoku band",
    "album": "結束バンド",
    "category": "J-Rock & J-Pop",
    "duration": "3:49",
    "url": "https://open.spotify.com/track/1rgncjmlpHMP3DBhpagyVb"
  },
  {
    "rank": "05",
    "title": "Gold Unbalance",
    "artist": "Mori Calliope, Kento Nakajima",
    "album": "DISASTERPIECE",
    "category": "hololive & VTuber",
    "duration": "3:13",
    "url": "https://open.spotify.com/track/4lYnzSHnQ3FH8CgHak807p"
  },
  {
    "rank": "06",
    "title": "最低界隈 - Saitei Kaiwai",
    "artist": "tuki.",
    "album": "最低界隈 - Saitei Kaiwai",
    "category": "J-Rock & J-Pop",
    "duration": "3:20",
    "url": "https://open.spotify.com/track/6LQMfHAZYxaX2AyRDnHp4K"
  },
  {
    "rank": "07",
    "title": "Kanzen Kankaku Dreamer",
    "artist": "ONE OK ROCK",
    "album": "Niche Syndrome",
    "category": "J-Rock & J-Pop",
    "duration": "4:12",
    "url": "https://open.spotify.com/track/2jJah9GyleXqZSQxsMYxbQ"
  },
  {
    "rank": "08",
    "title": "AWAKE",
    "artist": "Hoshimachi Suisei",
    "album": "新星目録",
    "category": "hololive & VTuber",
    "duration": "3:17",
    "url": "https://open.spotify.com/track/1jb8JI9CDoSrvkBZZNR7Sj"
  },
  {
    "rank": "09",
    "title": "Somewhere I Belong",
    "artist": "Linkin Park",
    "album": "Meteora (Bonus Edition)",
    "category": "Rock & Alt-Rock",
    "duration": "3:34",
    "url": "https://open.spotify.com/track/3fjmSxt0PskST13CSdBUFx"
  },
  {
    "rank": "10",
    "title": "Go-Getters",
    "artist": "Mori Calliope",
    "album": "PHANTOMIME",
    "category": "hololive & VTuber",
    "duration": "3:16",
    "url": "https://open.spotify.com/track/2yW9IPUsCxoUlxjAguGNa4"
  },
  {
    "rank": "11",
    "title": "Chatter Chatter",
    "artist": "Houshou Marine, Hoshimachi Suisei",
    "album": "Chatter Chatter",
    "category": "hololive & VTuber",
    "duration": "2:38",
    "url": "https://open.spotify.com/track/5nUfkXOhypzToRLwVrNNGE"
  },
  {
    "rank": "12",
    "title": "Decode - Twilight Soundtrack Version",
    "artist": "Paramore",
    "album": "Brand New Eyes",
    "category": "Rock & Alt-Rock",
    "duration": "4:22",
    "url": "https://open.spotify.com/track/4IDfVjI1TlB1UwlC01T4Bm"
  },
  {
    "rank": "13",
    "title": "ファタール - Fatal",
    "artist": "GEMN, Kento Nakajima, Tatsuya Kitani",
    "album": "ファタール - Fatal",
    "category": "J-Rock & J-Pop",
    "duration": "3:39",
    "url": "https://open.spotify.com/track/7gJD9BarjoFwL2BNQ0rpWT"
  },
  {
    "rank": "14",
    "title": "INERTIA",
    "artist": "SawanoHiroyuki[nZk], Rei",
    "album": "INERTIA",
    "category": "Soundtracks",
    "duration": "3:19",
    "url": "https://open.spotify.com/track/2joT0CjcGqc1fr8Fvk7itj"
  },
  {
    "rank": "15",
    "title": "化けの皮 (feat. こぼ・かなえる, 重音テト, Giga & TeddyLoid)",
    "artist": "MAISONdes, こぼ・かなえる, 重音テト, Giga, TeddyLoid",
    "album": "化けの皮 (feat. こぼ・かなえる, 重音テト, Giga & TeddyLoid)",
    "category": "Vocaloid & Electronic",
    "duration": "3:00",
    "url": "https://open.spotify.com/track/41Z2T75yQft0oEgqFb8sKm"
  },
  {
    "rank": "16",
    "title": "BITE DOWN",
    "artist": "Sawano Hiroyuki",
    "album": "Fate/strange Fake Original Soundtrack",
    "category": "Soundtracks",
    "duration": "1:58",
    "url": "https://open.spotify.com/track/2AAqVZMYBqh8QOWTJ6TYjP"
  },
  {
    "rank": "17",
    "title": "絆ノ奇跡",
    "artist": "MAN WITH A MISSION, milet",
    "album": "絆ノ奇跡",
    "category": "J-Rock & J-Pop",
    "duration": "3:43",
    "url": "https://open.spotify.com/track/2VBLFxCUyFp5BfmsZpxcis"
  },
  {
    "rank": "18",
    "title": "Stay Gold - from BEYBLADE X",
    "artist": "Jax Jones, Ado",
    "album": "Stay Gold (from BEYBLADE X)",
    "category": "J-Rock & J-Pop",
    "duration": "3:26",
    "url": "https://open.spotify.com/track/65hfbURMDstZkt5FDt0Tbd"
  },
  {
    "rank": "19",
    "title": "Black Sheep",
    "artist": "Mori Calliope",
    "album": "JIGOKU 6",
    "category": "hololive & VTuber",
    "duration": "3:07",
    "url": "https://open.spotify.com/track/76fIkBJQtCdBFcfyNpWPWD"
  },
  {
    "rank": "20",
    "title": "死神",
    "artist": "Kenshi Yonezu",
    "album": "Pale Blue",
    "category": "J-Rock & J-Pop",
    "duration": "3:01",
    "url": "https://open.spotify.com/track/3tw4Jysd48kMcKsdnGYLee"
  },
  {
    "rank": "21",
    "title": "FG ROADSTER",
    "artist": "FLOW GLOW",
    "album": "FLOW GLOW",
    "category": "hololive & VTuber",
    "duration": "3:02",
    "url": "https://open.spotify.com/track/4MrqsVC4BiOXpv6ZCf49Ib"
  },
  {
    "rank": "22",
    "title": "Wicked feat. Mori Calliope",
    "artist": "Hoshimachi Suisei, Mori Calliope",
    "album": "TEMPLATE／Wicked feat. Mori Calliope",
    "category": "hololive & VTuber",
    "duration": "2:54",
    "url": "https://open.spotify.com/track/2F91gzFzuZcfX5NwU34cZw"
  },
  {
    "rank": "23",
    "title": "Value",
    "artist": "Ado",
    "album": "Value",
    "category": "J-Rock & J-Pop",
    "duration": "3:05",
    "url": "https://open.spotify.com/track/6BEnpVB7g2j8mzWs3MC2kh"
  },
  {
    "rank": "24",
    "title": "Midnight Mission",
    "artist": "Midnight Grand Orchestra",
    "album": "Starpeggio",
    "category": "hololive & VTuber",
    "duration": "3:43",
    "url": "https://open.spotify.com/track/5IHb4ZYkoHD0C7mHNQI9bW"
  },
  {
    "rank": "25",
    "title": "Taste of Death",
    "artist": "Mori Calliope",
    "album": "SINDERELLA",
    "category": "hololive & VTuber",
    "duration": "2:57",
    "url": "https://open.spotify.com/track/5SjhgsZnYxlW196A4mhyY9"
  },
  {
    "rank": "26",
    "title": "NO LEASH",
    "artist": "HONK THE HORN",
    "album": "NO LEASH",
    "category": "Rock & Alt-Rock",
    "duration": "3:33",
    "url": "https://open.spotify.com/track/3hNY4pq9hfLBWR7D3LpKAh"
  },
  {
    "rank": "27",
    "title": "The Emptiness Machine",
    "artist": "Linkin Park",
    "album": "From Zero",
    "category": "Rock & Alt-Rock",
    "duration": "3:10",
    "url": "https://open.spotify.com/track/1EDPVGbyPKJPeGqATwXZvN"
  },
  {
    "rank": "28",
    "title": "Wanted, Wasted",
    "artist": "Mori Calliope",
    "album": "SINDERELLA",
    "category": "hololive & VTuber",
    "duration": "3:03",
    "url": "https://open.spotify.com/track/7aDrJbO2oxuEKG9HMehSON"
  },
  {
    "rank": "29",
    "title": "Parachute",
    "artist": "Hayley Williams",
    "album": "Ego Death At A Bachelorette Party",
    "category": "Pop & C-Pop",
    "duration": "3:40",
    "url": "https://open.spotify.com/track/5iALdwbhnUHa8zGStA3h1J"
  },
  {
    "rank": "30",
    "title": "サンビタリア",
    "artist": "常闇トワ",
    "album": "Aster",
    "category": "hololive & VTuber",
    "duration": "5:04",
    "url": "https://open.spotify.com/track/2ehRdcgQmw6IhxsMFrCS4G"
  },
  {
    "rank": "31",
    "title": "LOST IN PARADISE",
    "artist": "ALI, AKLO",
    "album": "MUSIC WORLD",
    "category": "J-Rock & J-Pop",
    "duration": "5:29",
    "url": "https://open.spotify.com/track/7ywfu5Bo7wKZW2WMwLpSOg"
  },
  {
    "rank": "32",
    "title": "第ゼロ感",
    "artist": "10-FEET",
    "album": "コリンズ",
    "category": "J-Rock & J-Pop",
    "duration": "4:46",
    "url": "https://open.spotify.com/track/6zjk7Qbwb9DZ4ykUUoqknh"
  },
  {
    "rank": "33",
    "title": "Lake Effect Kid",
    "artist": "Fall Out Boy",
    "album": "Lake Effect Kid",
    "category": "Rock & Alt-Rock",
    "duration": "3:41",
    "url": "https://open.spotify.com/track/0UvVZwaKrd4JRXS03D59p0"
  },
  {
    "rank": "34",
    "title": "Golden",
    "artist": "HUNTR/X, EJAE, AUDREY NUNA, REI AMI, KPop Demon Hunters Cast",
    "album": "KPop Demon Hunters (Soundtrack from the Netflix Film)",
    "category": "Soundtracks",
    "duration": "3:15",
    "url": "https://open.spotify.com/track/1CPZ5BxNNd0n0nF4Orb9JS"
  },
  {
    "rank": "35",
    "title": "Stellar Stellar",
    "artist": "Hoshimachi Suisei",
    "album": "Still Still Stellar",
    "category": "hololive & VTuber",
    "duration": "5:01",
    "url": "https://open.spotify.com/track/6OC9BOO9qGXQARZGWb8rqy"
  },
  {
    "rank": "36",
    "title": "Re:Re:",
    "artist": "ASIAN KUNG-FU GENERATION",
    "album": "ソルファ",
    "category": "J-Rock & J-Pop",
    "duration": "3:49",
    "url": "https://open.spotify.com/track/0WaaPFt4Qy8sVfxKz43bCD"
  },
  {
    "rank": "37",
    "title": "PROVANT",
    "artist": "SawanoHiroyuki[nZk], Jean-Ken Johnny, TAKUMA",
    "album": "PROVANT",
    "category": "Soundtracks",
    "duration": "2:51",
    "url": "https://open.spotify.com/track/5g7WLWOwspQqTnqVZv0XQ8"
  },
  {
    "rank": "38",
    "title": "Carbonated Love",
    "artist": "IRyS",
    "album": "Carbonated Love",
    "category": "hololive & VTuber",
    "duration": "4:31",
    "url": "https://open.spotify.com/track/5j4zF9cJiOLTSCk3TvvXWR"
  },
  {
    "rank": "39",
    "title": "Centuries",
    "artist": "Fall Out Boy",
    "album": "American Beauty/American Psycho",
    "category": "Rock & Alt-Rock",
    "duration": "3:48",
    "url": "https://open.spotify.com/track/04aAxqtGp5pv12UXAg4pkq"
  },
  {
    "rank": "40",
    "title": "THE COIL",
    "artist": "Sawano Hiroyuki",
    "album": "Fate/strange Fake Original Soundtrack",
    "category": "Soundtracks",
    "duration": "3:16",
    "url": "https://open.spotify.com/track/58U10S3XJG6wloVUFoOYIt"
  },
  {
    "rank": "41",
    "title": "Dracula",
    "artist": "Tame Impala",
    "album": "Deadbeat",
    "category": "Rock & Alt-Rock",
    "duration": "3:25",
    "url": "https://open.spotify.com/track/1NXbNEAcPvY5G1xvfN57aA"
  },
  {
    "rank": "42",
    "title": "Welcome to the DCC",
    "artist": "Nothing But Thieves",
    "album": "Dead Club City",
    "category": "Rock & Alt-Rock",
    "duration": "3:18",
    "url": "https://open.spotify.com/track/1eivMnftGIAIeTDUfTssVX"
  },
  {
    "rank": "43",
    "title": "Blinding Lights",
    "artist": "The Weeknd",
    "album": "After Hours",
    "category": "Pop & C-Pop",
    "duration": "3:20",
    "url": "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b"
  },
  {
    "rank": "44",
    "title": "All I Wanted",
    "artist": "Paramore",
    "album": "Brand New Eyes",
    "category": "Rock & Alt-Rock",
    "duration": "3:46",
    "url": "https://open.spotify.com/track/1Bv3h7Vc4AaYA2BcSM3rVd"
  },
  {
    "rank": "45",
    "title": "Clock Strikes",
    "artist": "ONE OK ROCK",
    "album": "Jinsei × Boku =",
    "category": "J-Rock & J-Pop",
    "duration": "3:55",
    "url": "https://open.spotify.com/track/6vid1CO7ua04yjvWKC0t0S"
  },
  {
    "rank": "46",
    "title": "HOME SWEET HOME (feat. TAEYANG & DAESUNG)",
    "artist": "G-DRAGON, TAEYANG, DAESUNG",
    "album": "HOME SWEET HOME (feat. TAEYANG & DAESUNG)",
    "category": "Pop & C-Pop",
    "duration": "3:31",
    "url": "https://open.spotify.com/track/0Cu8JdYvV9DdmzLzhxaZLH"
  },
  {
    "rank": "47",
    "title": "This Is Gospel",
    "artist": "Panic! At The Disco",
    "album": "Too Weird to Live, Too Rare to Die!",
    "category": "Rock & Alt-Rock",
    "duration": "3:07",
    "url": "https://open.spotify.com/track/3yZQk5PC52CCmT4ZaTIKvv"
  },
  {
    "rank": "48",
    "title": "I I I",
    "artist": "Houshou Marine, Kobo Kanaeru",
    "album": "I I I",
    "category": "hololive & VTuber",
    "duration": "3:06",
    "url": "https://open.spotify.com/track/0p5JKxO0pVynWVcWm3lMiP"
  },
  {
    "rank": "49",
    "title": "Zoltraak",
    "artist": "Evan Call",
    "album": "TVアニメ『葬送のフリーレン』Original Soundtrack〜Pre-release〜",
    "category": "Soundtracks",
    "duration": "2:21",
    "url": "https://open.spotify.com/track/3IQfe1CaR2vuk3CJwjTDCz"
  },
  {
    "rank": "50",
    "title": "Sign of the Times",
    "artist": "Harry Styles",
    "album": "Harry Styles",
    "category": "Pop & C-Pop",
    "duration": "5:41",
    "url": "https://open.spotify.com/track/5Ohxk2dO5COHF1krpoPigN"
  },
  {
    "rank": "51",
    "title": "DIAMOND GIRLFRIEND feat.MOTSU",
    "artist": "IRyS, MOTSU",
    "album": "DIAMOND GIRLFRIEND feat.MOTSU",
    "category": "hololive & VTuber",
    "duration": "4:07",
    "url": "https://open.spotify.com/track/2iS4iKNNptAl7hSHpaEtVL"
  },
  {
    "rank": "52",
    "title": "Rebellion",
    "artist": "Ado",
    "album": "Zanmu",
    "category": "J-Rock & J-Pop",
    "duration": "2:59",
    "url": "https://open.spotify.com/track/0uRSxWD7tGKceffpOeLUFn"
  },
  {
    "rank": "53",
    "title": "Scoop",
    "artist": "Paperboys, Connor Price, Nic D",
    "album": "Paperboys",
    "category": "Pop & C-Pop",
    "duration": "2:22",
    "url": "https://open.spotify.com/track/6yv49naxed0THjB4SRk7PO"
  },
  {
    "rank": "54",
    "title": "Throne",
    "artist": "Bring Me The Horizon",
    "album": "That's The Spirit",
    "category": "Rock & Alt-Rock",
    "duration": "3:12",
    "url": "https://open.spotify.com/track/0M3adYbGtyRHACP86dey1H"
  },
  {
    "rank": "55",
    "title": "Last Resort",
    "artist": "Papa Roach",
    "album": "Infest",
    "category": "Rock & Alt-Rock",
    "duration": "3:20",
    "url": "https://open.spotify.com/track/5W8YXBz9MTIDyrpYaCg2Ky"
  },
  {
    "rank": "56",
    "title": "Die For You",
    "artist": "Mori Calliope",
    "album": "DISASTERPIECE",
    "category": "hololive & VTuber",
    "duration": "3:41",
    "url": "https://open.spotify.com/track/5QwAaCx6Wz500Fsfg9sCel"
  },
  {
    "rank": "57",
    "title": "Showtime Ignition",
    "artist": "Ma’Scar’Piece, DENONBU",
    "album": "Showtime Ignition",
    "category": "Vocaloid & Electronic",
    "duration": "4:44",
    "url": "https://open.spotify.com/track/12r5wgkg0yCqeWaFGVX3xd"
  },
  {
    "rank": "58",
    "title": "All Night Radio",
    "artist": "Ado",
    "album": "All Night Radio",
    "category": "J-Rock & J-Pop",
    "duration": "3:33",
    "url": "https://open.spotify.com/track/7GRfiALpnehkSNn34LDeci"
  },
  {
    "rank": "59",
    "title": "デスぺレート",
    "artist": "TeddyLoid, Giga, LOLUET",
    "album": "デスぺレート",
    "category": "Vocaloid & Electronic",
    "duration": "2:53",
    "url": "https://open.spotify.com/track/2HkSkpTUMolgOJldoaWFII"
  },
  {
    "rank": "60",
    "title": "Nobosemon HERO",
    "artist": "ChibaNyan, Giga",
    "album": "Nobosemon HERO",
    "category": "Vocaloid & Electronic",
    "duration": "3:10",
    "url": "https://open.spotify.com/track/1XhrHsfK0aX5HkBfZ4MG7o"
  },
  {
    "rank": "61",
    "title": "Let me battle",
    "artist": "9Lana, Giga, TeddyLoid",
    "album": "DOLL",
    "category": "Vocaloid & Electronic",
    "duration": "3:01",
    "url": "https://open.spotify.com/track/6LLYnGIwHZio0oM2dN9BB6"
  },
  {
    "rank": "62",
    "title": "Faint",
    "artist": "Linkin Park",
    "album": "Meteora",
    "category": "Rock & Alt-Rock",
    "duration": "2:42",
    "url": "https://open.spotify.com/track/4Yf5bqU3NK4kNOypcrLYwU"
  },
  {
    "rank": "63",
    "title": "Let Down",
    "artist": "Dead By Sunrise",
    "album": "Out Of Ashes (Deluxe Edition)",
    "category": "Rock & Alt-Rock",
    "duration": "3:58",
    "url": "https://open.spotify.com/track/3m67PqLNyrB6OLzkGqqMOs"
  },
  {
    "rank": "64",
    "title": "The Beginning",
    "artist": "ONE OK ROCK",
    "album": "Jinsei × Boku =",
    "category": "J-Rock & J-Pop",
    "duration": "4:53",
    "url": "https://open.spotify.com/track/2vAuqfENmrnySgcKHAwsZJ"
  },
  {
    "rank": "65",
    "title": "DONMAI",
    "artist": "Mori Calliope",
    "album": "PHANTOMIME",
    "category": "hololive & VTuber",
    "duration": "3:46",
    "url": "https://open.spotify.com/track/3MtScqe0Jkt6aBz6l3m0re"
  },
  {
    "rank": "66",
    "title": "Show",
    "artist": "Ado",
    "album": "Zanmu",
    "category": "J-Rock & J-Pop",
    "duration": "3:13",
    "url": "https://open.spotify.com/track/3K4gshVxh3IBi7XRhKZcp8"
  },
  {
    "rank": "67",
    "title": "RATATATA",
    "artist": "BABYMETAL, Electric Callboy",
    "album": "METAL FORTH",
    "category": "J-Rock & J-Pop",
    "duration": "3:37",
    "url": "https://open.spotify.com/track/2S3u18aJF8eExll5dYwSJb"
  },
  {
    "rank": "68",
    "title": "AIZO",
    "artist": "King Gnu",
    "album": "AIZO",
    "category": "J-Rock & J-Pop",
    "duration": "3:36",
    "url": "https://open.spotify.com/track/65X2koe1LhDgQmRkNdJFv9"
  },
  {
    "rank": "69",
    "title": "青春コンプレックス",
    "artist": "kessoku band",
    "album": "結束バンド",
    "category": "J-Rock & J-Pop",
    "duration": "3:24",
    "url": "https://open.spotify.com/track/60nwK1iMgnFCznF6FiNfts"
  },
  {
    "rank": "70",
    "title": "Loser",
    "artist": "Tame Impala",
    "album": "Loser",
    "category": "Rock & Alt-Rock",
    "duration": "3:43",
    "url": "https://open.spotify.com/track/3RmFPuTTAjSQ2pbEd2j9oA"
  },
  {
    "rank": "71",
    "title": "Beyond the way",
    "artist": "Giga",
    "album": "Beyond the way",
    "category": "Vocaloid & Electronic",
    "duration": "3:00",
    "url": "https://open.spotify.com/track/26I5UfjfxqsUAB2Ryr4utP"
  },
  {
    "rank": "72",
    "title": "Suzume",
    "artist": "RADWIMPS, Toaka",
    "album": "Suzume (Motion Picture Soundtrack)",
    "category": "Soundtracks",
    "duration": "3:59",
    "url": "https://open.spotify.com/track/1n1y2kFPISpF9WGD3JaFo5"
  },
  {
    "rank": "73",
    "title": "SPEED",
    "artist": "natori",
    "album": "深海",
    "category": "J-Rock & J-Pop",
    "duration": "2:03",
    "url": "https://open.spotify.com/track/0BNRrqrR3FIaqvb1UcZjhK"
  },
  {
    "rank": "74",
    "title": "Side Walker",
    "artist": "Sawano Hiroyuki",
    "album": "Fate/strange Fake Original Soundtrack",
    "category": "Soundtracks",
    "duration": "1:25",
    "url": "https://open.spotify.com/track/5PVLJ1FpVaQ7TDW6ntDC5N"
  },
  {
    "rank": "75",
    "title": "Bury the Light",
    "artist": "Casey Edwards",
    "album": "Devil May Cry 5 Special Edition Vergil's Rebirth Sound Selection",
    "category": "Soundtracks",
    "duration": "9:40",
    "url": "https://open.spotify.com/track/0FcS0Cpz3tK1DLXIzr6iL2"
  },
  {
    "rank": "76",
    "title": "FsF-sABer",
    "artist": "Sawano Hiroyuki",
    "album": "Fate/strange Fake Original Soundtrack",
    "category": "Soundtracks",
    "duration": "5:03",
    "url": "https://open.spotify.com/track/4Afrf07bF3F8uWHmnfZJuG"
  },
  {
    "rank": "77",
    "title": "Ash Again",
    "artist": "Gawr Gura, Casey Edwards",
    "album": "Ash Again",
    "category": "hololive & VTuber",
    "duration": "4:42",
    "url": "https://open.spotify.com/track/0G3R0PATIBBSKZLECKhtY7"
  },
  {
    "rank": "78",
    "title": "劣等上等 feat. 鏡音リン・レン",
    "artist": "Giga, 鏡音リン・レン",
    "album": "劣等上等 feat. 鏡音リン・レン",
    "category": "Vocaloid & Electronic",
    "duration": "3:55",
    "url": "https://open.spotify.com/track/367IrkRR4wk5WtSL41rONn"
  },
  {
    "rank": "79",
    "title": "Beat It - Studio Version",
    "artist": "Fall Out Boy, John Mayer",
    "album": "**** Live In Phoenix",
    "category": "Rock & Alt-Rock",
    "duration": "3:48",
    "url": "https://open.spotify.com/track/3C65zQ69c8RMiJ3wqB1ogp"
  },
  {
    "rank": "80",
    "title": "Wildest Flower",
    "artist": "初星学園, Giga, 花海咲季",
    "album": "Wildest Flower",
    "category": "Vocaloid & Electronic",
    "duration": "2:54",
    "url": "https://open.spotify.com/track/2XoOk7MSjsLC00JWFbbxt8"
  },
  {
    "rank": "81",
    "title": "Gold",
    "artist": "EGOIST",
    "album": "Gold",
    "category": "J-Rock & J-Pop",
    "duration": "2:56",
    "url": "https://open.spotify.com/track/2tpiDrtRmRq5ZdQLQVaDmz"
  },
  {
    "rank": "82",
    "title": "Breaking the Habit",
    "artist": "Linkin Park",
    "album": "Meteora (Bonus Edition)",
    "category": "Rock & Alt-Rock",
    "duration": "3:16",
    "url": "https://open.spotify.com/track/3dxiWIBVJRlqh9xk144rf4"
  },
  {
    "rank": "83",
    "title": "Up From the Bottom",
    "artist": "Linkin Park",
    "album": "From Zero (Deluxe Edition)",
    "category": "Rock & Alt-Rock",
    "duration": "3:03",
    "url": "https://open.spotify.com/track/2SwdMXPvGdciXamSjfoNH9"
  },
  {
    "rank": "84",
    "title": "Bleed It Out",
    "artist": "Linkin Park",
    "album": "Minutes to Midnight",
    "category": "Rock & Alt-Rock",
    "duration": "2:44",
    "url": "https://open.spotify.com/track/0UFDKFqW2oGspYeYqo9wjA"
  },
  {
    "rank": "85",
    "title": "Knock it out!",
    "artist": "天音かなた",
    "album": "Unknown DIVA",
    "category": "hololive & VTuber",
    "duration": "2:27",
    "url": "https://open.spotify.com/track/6oCH9ca5c0H3ijR618a9vM"
  },
  {
    "rank": "86",
    "title": "end of a life",
    "artist": "Mori Calliope",
    "album": "end of a life",
    "category": "hololive & VTuber",
    "duration": "4:52",
    "url": "https://open.spotify.com/track/0i2THDeAhJma8FrUVy90No"
  },
  {
    "rank": "87",
    "title": "Non-Fiction",
    "artist": "Mori Calliope, Takanashi Kiara, Ninomae Ina’nis, Gawr Gura, Watson Amelia",
    "album": "Non-Fiction",
    "category": "hololive & VTuber",
    "duration": "4:23",
    "url": "https://open.spotify.com/track/3jxT5xRKwBkB7WBtj4Mehg"
  },
  {
    "rank": "88",
    "title": "Meconopsis",
    "artist": "Ninomae Ina’nis",
    "album": "Meconopsis",
    "category": "hololive & VTuber",
    "duration": "3:37",
    "url": "https://open.spotify.com/track/0dkaKuFSragCpBIy3Vks7k"
  },
  {
    "rank": "89",
    "title": "幽霊船戦",
    "artist": "Houshou Marine",
    "album": "幽霊船戦",
    "category": "hololive & VTuber",
    "duration": "4:24",
    "url": "https://open.spotify.com/track/5fWENdQUOwU3nN6he05YaA"
  },
  {
    "rank": "90",
    "title": "若無你我欲去佗位",
    "artist": "黃奇斌",
    "album": "若無你我欲去佗位",
    "category": "Pop & C-Pop",
    "duration": "3:40",
    "url": "https://open.spotify.com/track/76EfpqmO6JUL2TTR1SIGwz"
  },
  {
    "rank": "91",
    "title": "KIRA",
    "artist": "Ado",
    "album": "KIRA",
    "category": "J-Rock & J-Pop",
    "duration": "3:09",
    "url": "https://open.spotify.com/track/7FTTLL9jM3wcpgeCAJU9L6"
  },
  {
    "rank": "92",
    "title": "Nobody - from Kaiju No. 8",
    "artist": "OneRepublic",
    "album": "Artificial Paradise (Deluxe)",
    "category": "Pop & C-Pop",
    "duration": "2:34",
    "url": "https://open.spotify.com/track/3SiVMpHxTS1gspWzRZE50S"
  },
  {
    "rank": "93",
    "title": "AVALONIAN",
    "artist": "Sawano Hiroyuki",
    "album": "Fate/strange Fake Original Soundtrack",
    "category": "Soundtracks",
    "duration": "2:15",
    "url": "https://open.spotify.com/track/5x9tLrJrsVnaOYssjUOliq"
  },
  {
    "rank": "94",
    "title": "Ice In My OJ",
    "artist": "Hayley Williams",
    "album": "Ego Death At A Bachelorette Party",
    "category": "Pop & C-Pop",
    "duration": "2:12",
    "url": "https://open.spotify.com/track/21cbaIB8ks3dag4cqiG4zz"
  },
  {
    "rank": "95",
    "title": "Waiting for the End",
    "artist": "Linkin Park",
    "album": "A Thousand Suns",
    "category": "Rock & Alt-Rock",
    "duration": "3:52",
    "url": "https://open.spotify.com/track/5JHNg1hxZFT7TDEphhM4wj"
  },
  {
    "rank": "96",
    "title": "Bloody Power Fame",
    "artist": "coldrain",
    "album": "Nonnegative",
    "category": "J-Rock & J-Pop",
    "duration": "3:58",
    "url": "https://open.spotify.com/track/2PobBEqtKsX6aAqQ9c9FLg"
  },
  {
    "rank": "97",
    "title": "A Different Kind of Happiness",
    "artist": "Nothing But Thieves",
    "album": "A Different Kind of Happiness",
    "category": "Rock & Alt-Rock",
    "duration": "4:07",
    "url": "https://open.spotify.com/track/1Hd2Cw8guWWMyVx8cGftYA"
  },
  {
    "rank": "98",
    "title": "夜を待つよ",
    "artist": "Midnight Grand Orchestra",
    "album": "Starpeggio",
    "category": "hololive & VTuber",
    "duration": "4:08",
    "url": "https://open.spotify.com/track/6EVNdFjCmsp1rFrtu55MyN"
  },
  {
    "rank": "99",
    "title": "ひゅるりらぱっぱ - HYURURIRAPAPPA",
    "artist": "tuki.",
    "album": "15",
    "category": "J-Rock & J-Pop",
    "duration": "3:20",
    "url": "https://open.spotify.com/track/3rm4MVBCHs52iYaCqj5XQG"
  },
  {
    "rank": "100",
    "title": "甲乙丙丁Strangers",
    "artist": "Jess Lee",
    "album": "甲乙丙丁Strangers",
    "category": "Pop & C-Pop",
    "duration": "3:30",
    "url": "https://open.spotify.com/track/629FqLOdjtsXh5b45FTk43"
  }
];
