import React from "react";
import type { Artist } from "./types";

interface ViewArtistsProps {
  artist: Artist;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatDate(date?: string) {
  if (!date) return "N/A";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

function artistSongCount(artist: Artist) {
  return artist.songCount ?? artist.songs?.length ?? 0;
}

function ViewArtists({ artist }: ViewArtistsProps) {
  const initials = getInitials(artist.name);

  return (
    <div className="space-y-5 border-t border-neutral-700 pt-5 text-sm text-white">
      <div>
        <p className="mb-1 text-xs text-neutral-500">Artist</p>
        <p className="font-semibold">{artist.name}</p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Songs</p>
        <p>{artistSongCount(artist)}</p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Status</p>
        <p className="capitalize">{artist.status || "N/A"}</p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Description</p>
        <p className="max-w-xl leading-6 text-neutral-100">
          {artist.description || "No description available."}
        </p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Created Date</p>
        <p>{formatDate(artist.createdAt)}</p>
      </div>
      <div>
        <p className="mb-2 text-xs text-neutral-500">Artist Image</p>
        {artist.image ? (
          <img src={artist.image} alt={artist.name} className="h-32 w-32 rounded-md object-cover" />
        ) : (
          <div className="flex h-32 w-32 items-center justify-center rounded-md bg-violet-600 text-2xl font-semibold text-white">
            {initials}
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewArtists;
