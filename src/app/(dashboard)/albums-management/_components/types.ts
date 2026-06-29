export interface AlbumArtist {
  _id: string;
  name: string;
  description?: string;
  image?: string;
}

export interface Album {
  _id: string;
  name: string;
  artists?: Array<AlbumArtist | string>;
  releaseDate?: string;
  coverImage?: string;
  coverImageKey?: string;
  status?: "active" | "inactive" | string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  songCount?: number;
}
