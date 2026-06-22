import React from "react";
import type { Album } from "./types";

interface ViewAlbumsProps {
  album: Album;
}

function ViewAlbums({ album }: ViewAlbumsProps) {
  const initials = album.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const formattedDate = new Intl.DateTimeFormat("en-GB").format(
    new Date(`${album.releaseDate}T00:00:00`),
  );

  return (
    <div className="space-y-5 border-t border-neutral-700 pt-5 text-white">
      <div>
        <p className="mb-1 text-xs text-neutral-500">Album Name *</p>
        <p className="font-semibold">{album.name}</p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Artist *</p>
        <p className="font-semibold">{album.artist}</p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Songs</p>
        <p>{album.songs}</p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Description</p>
        <p className="max-w-xl text-[15px] leading-6">{album.description}</p>
      </div>
      <div>
        <p className="mb-1 text-xs text-neutral-500">Release Date *</p>
        <p className="font-semibold">{formattedDate.replaceAll("/", "-")}</p>
      </div>
      {album.cover ? (
        <img
          src={album.cover}
          alt={album.name}
          className="h-32 w-32 rounded-md object-cover"
        />
      ) : (
        <div
          className={`flex h-32 w-32 items-center justify-center rounded-md text-2xl font-semibold ${album.color}`}
        >
          {initials}
        </div>
      )}
    </div>
  );
}

export default ViewAlbums;
