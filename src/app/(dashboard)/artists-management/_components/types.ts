export interface Artist {
  id: number;
  name: string;
  songs: number;
  color: string;
  biography: string;
  twitter: string;
  instagram: string;
  image?: string;
}

export interface ArtistFormValues {
  name: string;
  biography: string;
  image?: string;
}
