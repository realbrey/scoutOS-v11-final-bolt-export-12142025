export interface CatalogItem {
  id: number;
  artist: string;
  song: string;
  target: string;
  role: string;
  streams: number;
  value: number;
  status: 'TARGET' | 'INVESTIGATE' | 'BLOCKED';
  publisher: string;
  share: number;
  reversion: string;
  genre: string;
}

export const catalogData: CatalogItem[] = [
  { id: 1, artist: "The Weeknd", song: "Blinding Lights", target: "Max Martin", role: "Producer", streams: 3800000000, value: 16500000, status: "BLOCKED", publisher: "Kobalt", share: 25, reversion: "N/A", genre: "Pop" },
  { id: 2, artist: "Ed Sheeran", song: "Shape of You", target: "Steve Mac", role: "Co-Writer", streams: 3600000000, value: 14200000, status: "TARGET", publisher: "Rokstone", share: 20, reversion: "2028", genre: "Pop" },
  { id: 3, artist: "Lewis Capaldi", song: "Someone You Loved", target: "Lewis Capaldi", role: "Artist", streams: 3000000000, value: 12500000, status: "TARGET", publisher: "BMG", share: 100, reversion: "2029", genre: "Pop" },
  { id: 4, artist: "Post Malone", song: "Sunflower", target: "Louis Bell", role: "Producer", streams: 2900000000, value: 11000000, status: "INVESTIGATE", publisher: "Electric Feel", share: 50, reversion: "2026", genre: "Hip-Hop" },
  { id: 5, artist: "Tones And I", song: "Dance Monkey", target: "Tones And I", role: "Artist", streams: 2800000000, value: 10500000, status: "TARGET", publisher: "Warner Chappell", share: 100, reversion: "2027", genre: "Pop" },
  { id: 6, artist: "Drake", song: "One Dance", target: "Kyla Smith", role: "Co-Writer", streams: 2700000000, value: 9800000, status: "BLOCKED", publisher: "Sony/ATV", share: 15, reversion: "N/A", genre: "Hip-Hop" },
  { id: 7, artist: "The Chainsmokers", song: "Closer", target: "Shaun Frank", role: "Co-Writer", streams: 2600000000, value: 9200000, status: "INVESTIGATE", publisher: "Warner Chappell", share: 33, reversion: "2025", genre: "Pop" },
  { id: 8, artist: "Imagine Dragons", song: "Believer", target: "Dan Reynolds", role: "Artist", streams: 2600000000, value: 0, status: "BLOCKED", publisher: "Universal", share: 100, reversion: "N/A", genre: "Rock" },
  { id: 9, artist: "Shawn Mendes", song: "Señorita", target: "Ali Tamposi", role: "Co-Writer", streams: 2500000000, value: 8500000, status: "TARGET", publisher: "Reservoir", share: 25, reversion: "2030", genre: "Pop" },
  { id: 10, artist: "Billie Eilish", song: "bad guy", target: "Finneas", role: "Producer", streams: 2400000000, value: 9500000, status: "TARGET", publisher: "Kobalt", share: 50, reversion: "2029", genre: "Pop" },
  { id: 11, artist: "James Arthur", song: "Say You Won't Let Go", target: "James Arthur", role: "Artist", streams: 2400000000, value: 8200000, status: "INVESTIGATE", publisher: "Sony/ATV", share: 100, reversion: "2026", genre: "Pop" },
  { id: 12, artist: "Harry Styles", song: "As It Was", target: "Kid Harpoon", role: "Co-Writer", streams: 2500000000, value: 4500000, status: "TARGET", publisher: "Universal", share: 15, reversion: "2032", genre: "Pop" },
  { id: 13, artist: "The Weeknd", song: "Starboy", target: "Doc McKinney", role: "Producer", streams: 2500000000, value: 5500000, status: "INVESTIGATE", publisher: "Kobalt", share: 25, reversion: "2025", genre: "R&B" },
  { id: 14, artist: "Hozier", song: "Take Me To Church", target: "Hozier", role: "Artist", streams: 2200000000, value: 7800000, status: "INVESTIGATE", publisher: "Rubyworks", share: 100, reversion: "2028", genre: "Indie" },
  { id: 15, artist: "Arctic Monkeys", song: "Do I Wanna Know?", target: "Alex Turner", role: "Artist", streams: 1900000000, value: 6800000, status: "TARGET", publisher: "Domino", share: 100, reversion: "2024", genre: "Rock" },
  { id: 16, artist: "The Neighbourhood", song: "Sweater Weather", target: "Jesse Rutherford", role: "Artist", streams: 1800000000, value: 6200000, status: "TARGET", publisher: "Sony/ATV", share: 100, reversion: "2023", genre: "Indie" },
  { id: 17, artist: "Passenger", song: "Let Her Go", target: "Mike Rosenberg", role: "Artist", streams: 1800000000, value: 6100000, status: "TARGET", publisher: "Sony/ATV", share: 100, reversion: "2023", genre: "Indie" },
  { id: 18, artist: "Vance Joy", song: "Riptide", target: "Vance Joy", role: "Artist", streams: 1800000000, value: 6100000, status: "INVESTIGATE", publisher: "Liberation", share: 100, reversion: "2028", genre: "Indie" },
  { id: 19, artist: "Gotye", song: "Somebody That I Used To Know", target: "Wally De Backer", role: "Artist", streams: 1600000000, value: 5500000, status: "TARGET", publisher: "Kobalt", share: 100, reversion: "2022", genre: "Indie" },
  { id: 20, artist: "Nirvana", song: "Smells Like Teen Spirit", target: "Kurt Cobain Estate", role: "Artist", streams: 1700000000, value: 0, status: "BLOCKED", publisher: "Primary Wave", share: 100, reversion: "N/A", genre: "Rock" },
  { id: 21, artist: "Queen", song: "Bohemian Rhapsody", target: "Freddie Mercury Estate", role: "Artist", streams: 2200000000, value: 0, status: "BLOCKED", publisher: "Disney Music", share: 100, reversion: "N/A", genre: "Rock" },
  { id: 22, artist: "Oasis", song: "Wonderwall", target: "Noel Gallagher", role: "Artist", streams: 1700000000, value: 5800000, status: "TARGET", publisher: "Sony/ATV", share: 100, reversion: "2020", genre: "Rock" },
  { id: 23, artist: "The Killers", song: "Mr. Brightside", target: "Brandon Flowers", role: "Artist", streams: 1800000000, value: 0, status: "BLOCKED", publisher: "Universal", share: 100, reversion: "N/A", genre: "Rock" },
  { id: 24, artist: "Linkin Park", song: "In The End", target: "Mike Shinoda", role: "Artist", streams: 1700000000, value: 0, status: "BLOCKED", publisher: "Warner Chappell", share: 100, reversion: "N/A", genre: "Rock" },
  { id: 25, artist: "Coldplay", song: "Yellow", target: "Chris Martin", role: "Artist", streams: 1800000000, value: 0, status: "BLOCKED", publisher: "Universal", share: 100, reversion: "N/A", genre: "Rock" },
  { id: 26, artist: "Tame Impala", song: "The Less I Know The Better", target: "Kevin Parker", role: "Artist", streams: 1500000000, value: 0, status: "BLOCKED", publisher: "BMG", share: 100, reversion: "N/A", genre: "Indie" },
  { id: 27, artist: "Tame Impala", song: "Let It Happen", target: "Kevin Parker", role: "Artist", streams: 800000000, value: 2800000, status: "TARGET", publisher: "Modular", share: 100, reversion: "2025", genre: "Indie" },
  { id: 28, artist: "Fleetwood Mac", song: "Dreams", target: "Stevie Nicks", role: "Artist", streams: 1400000000, value: 0, status: "BLOCKED", publisher: "Primary Wave", share: 100, reversion: "N/A", genre: "Rock" },
  { id: 29, artist: "Toto", song: "Africa", target: "David Paich", role: "Co-Writer", streams: 1400000000, value: 4900000, status: "TARGET", publisher: "Sony/ATV", share: 50, reversion: "2024", genre: "Rock" },
  { id: 30, artist: "a-ha", song: "Take on Me", target: "Mags Furuholmen", role: "Artist", streams: 1500000000, value: 5100000, status: "TARGET", publisher: "Sony/ATV", share: 100, reversion: "2025", genre: "Pop" },
  { id: 31, artist: "Eagles", song: "Hotel California", target: "Don Henley", role: "Artist", streams: 1300000000, value: 0, status: "BLOCKED", publisher: "Universal", share: 100, reversion: "N/A", genre: "Rock" },
  { id: 32, artist: "White Stripes", song: "Seven Nation Army", target: "Jack White", role: "Artist", streams: 1300000000, value: 4500000, status: "TARGET", publisher: "Peppermint", share: 100, reversion: "2022", genre: "Rock" },
  { id: 33, artist: "Foster the People", song: "Pumped Up Kicks", target: "Mark Foster", role: "Artist", streams: 1600000000, value: 0, status: "BLOCKED", publisher: "Columbia", share: 100, reversion: "N/A", genre: "Indie" },
  { id: 34, artist: "Grouplove", song: "Tongue Tied", target: "Christian Zucconi", role: "Artist", streams: 800000000, value: 2800000, status: "TARGET", publisher: "Canvasback", share: 100, reversion: "2026", genre: "Indie" },
  { id: 35, artist: "Empire of the Sun", song: "Walking On A Dream", target: "Luke Steele", role: "Artist", streams: 1100000000, value: 0, status: "BLOCKED", publisher: "EMI", share: 100, reversion: "N/A", genre: "Indie" },
  { id: 36, artist: "MGMT", song: "Electric Feel", target: "Andrew VanWyngarden", role: "Artist", streams: 900000000, value: 3150000, status: "TARGET", publisher: "Sony/ATV", share: 100, reversion: "2028", genre: "Indie" },
  { id: 37, artist: "M83", song: "Midnight City", target: "Anthony Gonzalez", role: "Artist", streams: 980000000, value: 3400000, status: "TARGET", publisher: "Naive", share: 100, reversion: "2021", genre: "Indie" },
  { id: 38, artist: "Phoenix", song: "1901", target: "Thomas Mars", role: "Artist", streams: 550000000, value: 1900000, status: "INVESTIGATE", publisher: "Glassnote", share: 100, reversion: "2025", genre: "Indie" },
  { id: 39, artist: "Two Door Cinema Club", song: "What You Know", target: "Alex Trimble", role: "Artist", streams: 820000000, value: 2850000, status: "TARGET", publisher: "Kitsune", share: 100, reversion: "2026", genre: "Indie" },
  { id: 40, artist: "The xx", song: "Intro", target: "Romy Madley Croft", role: "Artist", streams: 650000000, value: 2250000, status: "TARGET", publisher: "Young Turks", share: 100, reversion: "2024", genre: "Indie" },
  { id: 41, artist: "Bon Iver", song: "Skinny Love", target: "Justin Vernon", role: "Artist", streams: 750000000, value: 2600000, status: "TARGET", publisher: "Jagjaguwar", share: 100, reversion: "2023", genre: "Indie" },
  { id: 42, artist: "Lorde", song: "Royals", target: "Joel Little", role: "Producer", streams: 1500000000, value: 3800000, status: "INVESTIGATE", publisher: "Songs Music", share: 50, reversion: "2026", genre: "Pop" },
  { id: 43, artist: "Childish Gambino", song: "Redbone", target: "Ludwig Goransson", role: "Producer", streams: 1300000000, value: 2500000, status: "TARGET", publisher: "Baby Gator", share: 35, reversion: "2031", genre: "R&B" },
  { id: 44, artist: "Portugal. The Man", song: "Feel It Still", target: "Asa Taccone", role: "Co-Writer", streams: 1200000000, value: 1400000, status: "TARGET", publisher: "Electric Feel", share: 15, reversion: "2032", genre: "Indie" },
  { id: 45, artist: "Khruangbin", song: "Texas Sun", target: "Laura Lee", role: "Artist", streams: 650000000, value: 2200000, status: "TARGET", publisher: "Dead Oceans", share: 33, reversion: "2028", genre: "Indie" },
  { id: 46, artist: "Clairo", song: "Pretty Girl", target: "Clairo", role: "Artist", streams: 280000000, value: 950000, status: "TARGET", publisher: "FADER", share: 100, reversion: "2027", genre: "Indie" },
  { id: 47, artist: "Men I Trust", song: "Show Me How", target: "Emmanuelle Proulx", role: "Artist", streams: 150000000, value: 525000, status: "TARGET", publisher: "Self-Released", share: 100, reversion: "2028", genre: "Indie" },
  { id: 48, artist: "Rex Orange County", song: "Best Friend", target: "Rex Orange County", role: "Artist", streams: 450000000, value: 1500000, status: "TARGET", publisher: "Kobalt", share: 100, reversion: "2027", genre: "Indie" },
  { id: 49, artist: "Sia", song: "Chandelier", target: "Jesse Shatkin", role: "Co-Writer", streams: 2600000000, value: 3100000, status: "TARGET", publisher: "EMI April", share: 25, reversion: "2029", genre: "Pop" },
  { id: 50, artist: "Rihanna", song: "Diamonds", target: "StarGate", role: "Producer", streams: 2200000000, value: 0, status: "BLOCKED", publisher: "Sony/ATV", share: 40, reversion: "N/A", genre: "R&B" }
];
