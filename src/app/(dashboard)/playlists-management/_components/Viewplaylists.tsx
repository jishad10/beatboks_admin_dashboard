"use client";

import React, { useMemo, useState } from "react";
import { Clock3, MoreHorizontal, Search } from "lucide-react";
import type { Playlist } from "./types";

const recommendedSongs = [
  {
    name: "Morning Serenity",
    album: "Morning Serenity",
    color: "from-amber-300 to-orange-600",
  },
  {
    name: "Ocean Breeze",
    album: "Ocean Breeze",
    color: "from-cyan-300 to-blue-700",
  },
  {
    name: "Zen Journey",
    album: "Zen Journey",
    color: "from-lime-300 to-emerald-700",
  },
  {
    name: "Sunset Dreams",
    album: "Sunset Dreams",
    color: "from-orange-300 to-rose-700",
  },
  {
    name: "Midnight Calm",
    album: "City Lights",
    color: "from-sky-400 to-indigo-950",
  },
];

interface ViewPlaylistsProps {
  playlist: Playlist;
  onSongAdded: () => void;
}

function ViewPlaylists({ playlist, onSongAdded }: ViewPlaylistsProps) {
  const [query, setQuery] = useState("");
  const [added, setAdded] = useState<string[]>([]);
  const filtered = useMemo(
    () =>
      recommendedSongs.filter((song) =>
        song.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  const addSong = (name: string) => {
    setAdded((current) => [...current, name]);
    onSongAdded();
  };

  return (
    <div className="text-white">
      <div className="grid grid-cols-[2fr_1.1fr_1fr_auto] items-center gap-4 border-b border-neutral-700 pb-4 text-sm">
        <span>#Title</span>
        <span>Album</span>
        <span>Date added</span>
        <Clock3 className="h-4 w-4" />
      </div>
      <div className="grid grid-cols-[2fr_1.1fr_1fr_auto] items-center gap-4 py-5">
        <div className="flex items-center gap-3">
          <span className="text-sm">1</span>
          <span className="h-10 w-10 rounded bg-gradient-to-br from-orange-400 to-rose-900" />
          <div>
            <p className="text-lg font-medium">Energy Pulse</p>
            <p className="text-sm text-neutral-400">Emma Rhodes</p>
          </div>
        </div>
        <span>Morning Serenity</span>
        <span>6 minutes ago</span>
        <div className="flex items-center gap-4">
          <span>7:20</span>
          <MoreHorizontal className="h-4 w-4" />
        </div>
      </div>
      <h3 className="mt-2 text-2xl font-semibold">
        Let&apos;s find something for your playlist
      </h3>
      <div className="relative mt-5 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for songs..."
          className="w-full rounded-full bg-neutral-700 px-10 py-2.5 text-sm outline-none"
        />
      </div>
      <h3 className="mt-7 text-2xl font-semibold">Recommended</h3>
      <p className="mt-1 text-neutral-500">Based on your listening</p>
      <div className="mt-4 space-y-3">
        {filtered.map((song, index) => (
          <div key={song.name} className="flex items-center gap-3">
            <span className="w-5 text-sm text-neutral-300">{index + 1}</span>
            <span
              className={`h-11 w-11 rounded bg-gradient-to-br ${song.color}`}
            />
            <div className="min-w-0 flex-1">
              <p className="text-lg font-medium">{song.name}</p>
              <p className="text-xs text-neutral-500 sm:hidden">{song.album}</p>
            </div>
            <button
              type="button"
              disabled={added.includes(song.name)}
              onClick={() => addSong(song.name)}
              className="min-w-16 cursor-pointer rounded-full border border-white px-4 py-2 text-sm font-semibold hover:bg-white hover:text-black disabled:cursor-default disabled:border-[#00E625] disabled:text-[#00E625]"
            >
              {added.includes(song.name) ? "Added" : "Add"}
            </button>
          </div>
        ))}
      </div>
      <p className="sr-only">Adding songs to {playlist.name}</p>
    </div>
  );
}

export default ViewPlaylists;
