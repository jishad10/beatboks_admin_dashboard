export interface Song {
  id: number;
  name: string;
  artist: string;
  album: string;
  duration: string;
  genre: string;
  active: boolean;
  color: string;
  cover?: string;
  audioName?: string;
}

export interface SongFormValues {
  name: string;
  artist: string;
  album: string;
  genre: string;
  cover?: string;
  audioName?: string;
}

export const artistOptions = [
  "The Neon Wolves",
  "Astral Keys",
  "Kim Joon",
  "Luna Waves",
  "Synthwave Riders",
  "Ocean Drift",
  "Neon Geisha",
];
export const albumOptions = [
  "City Lights",
  "Cosmic Journey",
  "Seoul Stories",
  "Sunsets",
  "Neon Dreams",
  "Deep Waters",
  "Elements",
  "Akihabara",
];
export const genreOptions = [
  "Indie Pop",
  "Electronic",
  "K-Pop",
  "Chillwave",
  "Synthwave",
  "Ambient",
  "J-Pop",
];
