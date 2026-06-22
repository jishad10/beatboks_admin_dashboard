export interface Album {
  id: number;
  name: string;
  artist: string;
  releaseDate: string;
  songs: number;
  description: string;
  color: string;
  cover?: string;
}

export interface AlbumFormValues {
  name: string;
  artist: string;
  releaseDate: string;
  cover?: string;
}

export const artistOptions = [
  "Neon Wolves",
  "Neon Geisha",
  "Ocean Drift",
  "Synthwave Riders",
  "Kim Joon",
];
