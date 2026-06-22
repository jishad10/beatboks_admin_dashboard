"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import Pagination from "@/reusable/Pagination";
import DeleteModal from "@/reusable/DeleteModal";
import AddAlbums from "./AddAlbums";
import EditAlbums from "./EditAlbums";
import ViewAlbums from "./ViewAlbums";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Album, AlbumFormValues } from "./types";

const description = "A collection of emotionally driven tracks that blend modern production with timeless melodies. This album takes listeners on a journey through love, growth, and self-discovery, delivering a rich and immersive musical experience from start to finish.";

const initialAlbums: Album[] = [
  { id: 1, name: "City Lights", artist: "Neon Wolves", releaseDate: "2026-06-02", songs: 12, color: "bg-violet-600", description },
  { id: 2, name: "Cosmic Journey", artist: "Neon Geisha", releaseDate: "2026-06-02", songs: 13, color: "bg-cyan-500", description },
  { id: 3, name: "Sunsets", artist: "Ocean Drift", releaseDate: "2026-06-02", songs: 10, color: "bg-rose-500", description },
  { id: 4, name: "Deep Waters", artist: "Synthwave Riders", releaseDate: "2026-06-02", songs: 11, color: "bg-pink-500", description },
  { id: 5, name: "Akihabara", artist: "Kim Joon", releaseDate: "2026-06-02", songs: 14, color: "bg-amber-500", description },
  { id: 6, name: "Midnight Drive", artist: "Neon Wolves", releaseDate: "2026-05-18", songs: 9, color: "bg-indigo-500", description },
  { id: 7, name: "Paper Moons", artist: "Neon Geisha", releaseDate: "2026-04-22", songs: 16, color: "bg-emerald-500", description },
  { id: 8, name: "Blue Hours", artist: "Ocean Drift", releaseDate: "2026-03-14", songs: 8, color: "bg-fuchsia-500", description },
  { id: 9, name: "Static Hearts", artist: "Synthwave Riders", releaseDate: "2026-02-10", songs: 15, color: "bg-sky-500", description },
  { id: 10, name: "Seoul Nights", artist: "Kim Joon", releaseDate: "2026-01-26", songs: 7, color: "bg-orange-500", description },
  { id: 11, name: "Electric Rain", artist: "Neon Wolves", releaseDate: "2025-12-02", songs: 18, color: "bg-purple-500", description },
  { id: 12, name: "After Dark", artist: "Neon Geisha", releaseDate: "2025-11-17", songs: 6, color: "bg-teal-500", description },
];

function initials(name: string) {
  return name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();
}

function displayDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${date}T00:00:00`));
}

function AlbumsList() {
  const [albums, setAlbums] = useState(initialAlbums);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [viewing, setViewing] = useState<Album | null>(null);
  const [editing, setEditing] = useState<Album | null>(null);
  const [deleting, setDeleting] = useState<Album | null>(null);
  const limit = 5;

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return albums.filter((album) => !query || album.name.toLowerCase().includes(query) || album.artist.toLowerCase().includes(query));
  }, [albums, search]);

  useEffect(() => setPage(1), [search]);

  const visible = useMemo(() => filtered.slice((page - 1) * limit, page * limit), [filtered, page]);

  const addAlbum = (values: AlbumFormValues) => {
    setAlbums((current) => [{ id: Date.now(), ...values, songs: 0, color: "bg-violet-600", description }, ...current]);
    setPage(1);
    setAddOpen(false);
  };

  const editAlbum = (values: AlbumFormValues) => {
    if (!editing) return;
    setAlbums((current) => current.map((album) => album.id === editing.id ? { ...album, ...values } : album));
    setEditing(null);
  };

  const deleteAlbum = () => {
    if (!deleting) return;
    setAlbums((current) => current.filter((album) => album.id !== deleting.id));
    setDeleting(null);
    setPage(1);
  };

  return (
    <section className="w-full font-sans text-white">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-500" />
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search songs, artists, albums ..." aria-label="Search albums" className="w-full rounded-lg border border-neutral-800 bg-[#161616] py-2.5 pl-11 pr-4 text-[15px] outline-none placeholder:text-sm placeholder:text-neutral-500 focus:border-[#00E625]/50 focus:ring-2 focus:ring-[#00E625]/10" />
        </div>
        <button type="button" onClick={() => setAddOpen(true)} className="flex cursor-pointer items-center gap-2 self-end rounded-full bg-[#00E625] px-6 py-2.5 text-sm font-bold text-black hover:bg-[#00cc21] sm:self-auto"><Plus className="h-[18px] w-[18px]" />Add Album</button>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-700 bg-[#0c0c0c] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left text-[15px]">
            <thead><tr className="border-b border-neutral-700 bg-[#00EF011A] text-sm font-semibold"><th className="px-5 py-4">Cover</th><th className="px-5 py-4">Album Name</th><th className="px-5 py-4">Artist</th><th className="px-5 py-4 text-center">Release Date</th><th className="px-5 py-4 text-center">Songs</th><th className="px-5 py-4 text-center">Action</th></tr></thead>
            <tbody className="divide-y divide-neutral-600">
              {visible.length ? visible.map((album) => (
                <tr key={album.id} className="hover:bg-white/[0.025]">
                  <td className="px-5 py-[18px]">{album.cover ? <img src={album.cover} alt={album.name} className="h-9 w-9 rounded-lg object-cover" /> : <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${album.color}`}>{initials(album.name)}</span>}</td>
                  <td className="px-5 py-[18px] font-medium">{album.name}</td>
                  <td className="px-5 py-[18px]">{album.artist}</td>
                  <td className="px-5 py-[18px] text-center">{displayDate(album.releaseDate)}</td>
                  <td className="px-5 py-[18px] text-center">{album.songs}</td>
                  <td className="px-5 py-[18px] text-center"><div className="inline-flex gap-2">
                    <button type="button" onClick={() => setViewing(album)} aria-label={`View ${album.name}`} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-white/10"><Eye className="h-[18px] w-[18px]" /></button>
                    <button type="button" onClick={() => setEditing(album)} aria-label={`Edit ${album.name}`} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-[#00E625]/10 hover:text-[#00E625]"><Pencil className="h-[18px] w-[18px]" /></button>
                    <button type="button" onClick={() => setDeleting(album)} aria-label={`Delete ${album.name}`} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-rose-500/10 hover:text-rose-500"><Trash2 className="h-[18px] w-[18px]" /></button>
                  </div></td>
                </tr>
              )) : <tr><td colSpan={6} className="py-12 text-center text-neutral-400">No albums found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination page={page} limit={limit} total={filtered.length} currentCount={visible.length} onPageChange={setPage} />

      <Dialog open={addOpen} onOpenChange={setAddOpen}><DialogContent showCloseButton={false} className="max-h-[92vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"><DialogHeader><DialogTitle className="text-2xl">Add New Album</DialogTitle><DialogDescription className="sr-only">Create a new album.</DialogDescription></DialogHeader><DialogClose className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black" aria-label="Close add album dialog">×</DialogClose><AddAlbums onCancel={() => setAddOpen(false)} onSubmit={addAlbum} /></DialogContent></Dialog>

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}><DialogContent showCloseButton={false} className="max-h-[92vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"><DialogHeader><DialogTitle className="text-2xl">Edit Album</DialogTitle><DialogDescription className="sr-only">Update album details.</DialogDescription></DialogHeader><DialogClose className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black">×</DialogClose>{editing && <EditAlbums key={editing.id} album={editing} onCancel={() => setEditing(null)} onSubmit={editAlbum} />}</DialogContent></Dialog>

      <Dialog open={viewing !== null} onOpenChange={(open) => !open && setViewing(null)}><DialogContent className="max-h-[90vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"><DialogHeader><DialogTitle>View Album</DialogTitle><DialogDescription className="sr-only">View album details.</DialogDescription></DialogHeader>{viewing && <ViewAlbums album={viewing} />}</DialogContent></Dialog>

      <DeleteModal open={deleting !== null} onClose={() => setDeleting(null)} onConfirm={deleteAlbum} title="Delete Album" description={`Are you sure you want to delete ${deleting?.name || "this album"}? This action cannot be undone.`} />
    </section>
  );
}

export default AlbumsList;
