"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import Pagination from "@/reusable/Pagination";
import DeleteModal from "@/reusable/DeleteModal";
import AddSongs from "./AddSongs";
import EditSongs from "./EditSongs";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Song, SongFormValues } from "./types";

const initialSongs: Song[] = [
  {
    id: 1,
    name: "Midnight Calm",
    artist: "The Neon Wolves",
    album: "City Lights",
    duration: "3:42",
    genre: "Indie Pop",
    active: true,
    color: "bg-violet-600",
  },
  {
    id: 2,
    name: "Solar Flare",
    artist: "Astral Keys",
    album: "Cosmic Journey",
    duration: "4:15",
    genre: "Electronic",
    active: true,
    color: "bg-cyan-500",
  },
  {
    id: 3,
    name: "Rainy Seoul",
    artist: "Kim Joon",
    album: "Seoul Stories",
    duration: "3:58",
    genre: "K-Pop",
    active: true,
    color: "bg-rose-500",
  },
  {
    id: 4,
    name: "Golden Hour",
    artist: "Luna Waves",
    album: "Sunsets",
    duration: "4:02",
    genre: "Chillwave",
    active: false,
    color: "bg-pink-500",
  },
  {
    id: 5,
    name: "Electric Feel",
    artist: "Synthwave Riders",
    album: "Neon Dreams",
    duration: "3:31",
    genre: "Synthwave",
    active: true,
    color: "bg-pink-500",
  },
  {
    id: 6,
    name: "Wanderlust",
    artist: "The Neon Wolves",
    album: "City Lights",
    duration: "5:08",
    genre: "Indie Pop",
    active: true,
    color: "bg-pink-500",
  },
  {
    id: 7,
    name: "Blue Horizon",
    artist: "Ocean Drift",
    album: "Deep Waters",
    duration: "4:44",
    genre: "Ambient",
    active: true,
    color: "bg-pink-500",
  },
  {
    id: 8,
    name: "Fire & Ice",
    artist: "Astral Keys",
    album: "Elements",
    duration: "3:22",
    genre: "Electronic",
    active: false,
    color: "bg-pink-500",
  },
  {
    id: 9,
    name: "Tokyo Nights",
    artist: "Neon Geisha",
    album: "Akihabara",
    duration: "4:11",
    genre: "J-Pop",
    active: true,
    color: "bg-amber-500",
  },
  {
    id: 10,
    name: "Distant Stars",
    artist: "Astral Keys",
    album: "Cosmic Journey",
    duration: "3:49",
    genre: "Electronic",
    active: true,
    color: "bg-indigo-500",
  },
  {
    id: 11,
    name: "Soft Static",
    artist: "Luna Waves",
    album: "Sunsets",
    duration: "4:27",
    genre: "Chillwave",
    active: true,
    color: "bg-fuchsia-500",
  },
  {
    id: 12,
    name: "Night Train",
    artist: "Kim Joon",
    album: "Seoul Stories",
    duration: "3:36",
    genre: "K-Pop",
    active: false,
    color: "bg-teal-500",
  },
];

function SongList() {
  const [songs, setSongs] = useState(initialSongs);
  const [search, setSearch] = useState("");
  const [artistFilter, setArtistFilter] = useState("all");
  const [albumFilter, setAlbumFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<Song | null>(null);
  const [deleting, setDeleting] = useState<Song | null>(null);
  const limit = 9;

  const artists = useMemo(
    () => Array.from(new Set(songs.map((song) => song.artist))),
    [songs],
  );
  const albums = useMemo(
    () => Array.from(new Set(songs.map((song) => song.album))),
    [songs],
  );
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return songs.filter(
      (song) =>
        (!query ||
          [song.name, song.artist, song.album].some((value) =>
            value.toLowerCase().includes(query),
          )) &&
        (artistFilter === "all" || song.artist === artistFilter) &&
        (albumFilter === "all" || song.album === albumFilter),
    );
  }, [songs, search, artistFilter, albumFilter]);

  useEffect(() => setPage(1), [search, artistFilter, albumFilter]);
  const visible = useMemo(
    () => filtered.slice((page - 1) * limit, page * limit),
    [filtered, page],
  );

  const addSong = (values: SongFormValues) => {
    setSongs((current) => [
      {
        id: Date.now(),
        ...values,
        duration: "0:00",
        active: true,
        color: "bg-violet-600",
      },
      ...current,
    ]);
    setPage(1);
    setAddOpen(false);
  };
  const editSong = (values: SongFormValues) => {
    if (!editing) return;
    setSongs((current) =>
      current.map((song) =>
        song.id === editing.id ? { ...song, ...values } : song,
      ),
    );
    setEditing(null);
  };
  const deleteSong = () => {
    if (!deleting) return;
    setSongs((current) => current.filter((song) => song.id !== deleting.id));
    setDeleting(null);
    setPage(1);
  };
  const toggleSong = (id: number) =>
    setSongs((current) =>
      current.map((song) =>
        song.id === id ? { ...song, active: !song.active } : song,
      ),
    );

  return (
    <section className="w-full text-white">
      <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-500" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search songs, artists, albums ..."
              className="w-full rounded-lg border border-neutral-800 bg-[#161616] py-2.5 pl-11 pr-4 text-sm outline-none focus:border-[#00E625]/50"
            />
          </div>
          <Select value={artistFilter} onValueChange={setArtistFilter}>
            <SelectTrigger
              aria-label="Filter songs by artist"
              className="h-[42px] w-full rounded-lg border-neutral-800 bg-[#161616] px-4 text-neutral-400 shadow-none sm:w-52"
            >
              <SelectValue placeholder="All Artists" />
            </SelectTrigger>
            <SelectContent className="border-neutral-700 bg-[#191919] text-neutral-200">
              <SelectItem value="all">All Artists</SelectItem>
              {artists.map((artist) => (
                <SelectItem key={artist} value={artist}>
                  {artist}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={albumFilter} onValueChange={setAlbumFilter}>
            <SelectTrigger
              aria-label="Filter songs by album"
              className="h-[42px] w-full rounded-lg border-neutral-800 bg-[#161616] px-4 text-neutral-400 shadow-none sm:w-52"
            >
              <SelectValue placeholder="All Albums" />
            </SelectTrigger>
            <SelectContent className="border-neutral-700 bg-[#191919] text-neutral-200">
              <SelectItem value="all">All Albums</SelectItem>
              {albums.map((album) => (
                <SelectItem key={album} value={album}>
                  {album}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="flex cursor-pointer items-center gap-2 self-end rounded-full bg-[#00E625] px-6 py-2.5 text-sm font-bold text-black hover:bg-[#00cc21]"
        >
          <Plus className="h-[18px] w-[18px]" />
          Add Song
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-700 bg-[#0c0c0c]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#00EF011A] text-left text-xs font-semibold">
                <th className="px-5 py-4">Cover</th>
                <th className="px-5 py-4">Song Name</th>
                <th className="px-5 py-4">Artist</th>
                <th className="px-5 py-4">Album</th>
                <th className="px-5 py-4 text-center">Duration</th>
                <th className="px-5 py-4 text-center">Genre</th>
                <th className="px-5 py-4 text-center">Status</th>
                <th className="px-5 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-700">
              {visible.length ? (
                visible.map((song) => (
                  <tr key={song.id} className="hover:bg-white/[0.025]">
                    <td className="px-5 py-3">
                      {song.cover ? (
                        <img
                          src={song.cover}
                          alt={song.name}
                          className="h-9 w-9 rounded-lg object-cover"
                        />
                      ) : (
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${song.color}`}
                        >
                          CL
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3 font-medium">{song.name}</td>
                    <td className="px-5 py-3">{song.artist}</td>
                    <td className="px-5 py-3">{song.album || "—"}</td>
                    <td className="px-5 py-3 text-center">{song.duration}</td>
                    <td className="px-5 py-3 text-center">
                      {song.genre || "—"}
                    </td>
                    <td className="px-5 py-3 text-center">
                      <span
                        className={`inline-flex min-w-28 justify-center rounded-full border px-5 py-2 font-semibold ${song.active ? "border-[#00E625] text-[#00E625]" : "border-neutral-500 bg-neutral-700/50 text-neutral-400"}`}
                      >
                        {song.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditing(song)}
                          aria-label={`Edit ${song.name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-[#00E625]/10 hover:text-[#00E625]"
                        >
                          <Pencil className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={song.active}
                          onClick={() => toggleSong(song.id)}
                          className={`relative h-6 w-11 cursor-pointer rounded-full transition ${song.active ? "bg-emerald-500" : "bg-neutral-600"}`}
                        >
                          <span
                            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${song.active ? "left-6" : "left-1"}`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(song)}
                          aria-label={`Delete ${song.name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-rose-500/10 hover:text-rose-500"
                        >
                          <Trash2 className="h-[18px] w-[18px]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="py-12 text-center text-neutral-400"
                  >
                    No songs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination
        page={page}
        limit={limit}
        total={filtered.length}
        currentCount={visible.length}
        onPageChange={setPage}
      />

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent
          showCloseButton={false}
          className="max-h-[94vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"
        >
          <DialogHeader>
            <DialogTitle className="text-2xl">Add New Song</DialogTitle>
            <DialogDescription className="sr-only">
              Upload and create a song.
            </DialogDescription>
          </DialogHeader>
          <DialogClose className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black">
            ×
          </DialogClose>
          <AddSongs onCancel={() => setAddOpen(false)} onSubmit={addSong} />
        </DialogContent>
      </Dialog>
      <Dialog
        open={editing !== null}
        onOpenChange={(open) => !open && setEditing(null)}
      >
        <DialogContent
          showCloseButton={false}
          className="max-h-[94vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"
        >
          <DialogHeader>
            <DialogTitle className="text-2xl">Edit Song</DialogTitle>
            <DialogDescription className="sr-only">
              Update song details.
            </DialogDescription>
          </DialogHeader>
          <DialogClose className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black">
            ×
          </DialogClose>
          {editing && (
            <EditSongs
              key={editing.id}
              song={editing}
              onCancel={() => setEditing(null)}
              onSubmit={editSong}
            />
          )}
        </DialogContent>
      </Dialog>
      <DeleteModal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={deleteSong}
        title="Delete Song"
        description={`Are you sure you want to delete ${deleting?.name || "this song"}? This action cannot be undone.`}
      />
    </section>
  );
}

export default SongList;
