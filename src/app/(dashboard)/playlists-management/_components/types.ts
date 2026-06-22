export interface Playlist {
  id: number;
  name: string;
  createdBy: string;
  type: "User" | "System";
  songs: number;
  created: string;
  color: string;
  cover?: string;
}

export interface PlaylistFormValues {
  name: string;
  cover?: string;
}
