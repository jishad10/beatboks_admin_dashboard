export interface Artist {
  _id: string;
  name: string;
  description: string;
  image?: string;
  imageKey?: string;
  status?: "active" | "inactive" | string;
  createdAt?: string;
  updatedAt?: string;
  songCount?: number;
}

export interface ArtistFormValues {
  name: string;
  description: string;
  image?: File;
}
