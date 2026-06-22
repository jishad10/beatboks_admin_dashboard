import React from "react";
import type { Artist } from "./types";

interface ViewArtistsProps {
  artist: Artist;
}

function ViewArtists({ artist }: ViewArtistsProps) {
  const initials = artist.name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="space-y-5 border-t border-neutral-700 pt-5 text-sm text-white">
      <div>
        <p className="mb-1 text-xs text-neutral-500">Artist *</p>
        <p className="font-semibold">{artist.name}</p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Songs</p>
        <p>{artist.songs}</p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Biography</p>
        <p className="max-w-xl leading-6 text-neutral-100">{artist.biography}</p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Twitter link</p>
        <a href={artist.twitter} target="_blank" rel="noreferrer" className="break-all hover:text-[#00E625]">{artist.twitter}</a>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Instagram link</p>
        <a href={artist.instagram} target="_blank" rel="noreferrer" className="break-all hover:text-[#00E625]">{artist.instagram}</a>
      </div>
      <div>
        <p className="mb-2 text-xs text-neutral-500">Artist Image</p>
        {artist.image ? (
          <img src={artist.image} alt={artist.name} className="h-32 w-32 rounded-md object-cover" />
        ) : (
          <div className={`flex h-32 w-32 items-center justify-center rounded-md text-2xl font-semibold text-white ${artist.color}`}>{initials}</div>
        )}
      </div>
    </div>
  );
}

export default ViewArtists;
