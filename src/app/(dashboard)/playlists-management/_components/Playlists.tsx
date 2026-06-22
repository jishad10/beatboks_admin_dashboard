"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import Pagination from "@/reusable/Pagination";
import DeleteModal from "@/reusable/DeleteModal";
import AddPlaylists from "./Addplaylists";
import EditPlaylists from "./Editplaylists";
import ViewPlaylists from "./Viewplaylists";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Playlist, PlaylistFormValues } from "./types";

const initialPlaylists: Playlist[] = [
  { id: 1, name: "Late Night Vibes", createdBy: "DJ Shadow", type: "User", songs: 22, created: "2024-05-12", color: "bg-violet-600" },
  { id: 2, name: "Workout Bangers", createdBy: "fitnessjay", type: "User", songs: 45, created: "2024-04-08", color: "bg-cyan-500" },
  { id: 3, name: "Morning Coffee", createdBy: "sarah.k", type: "User", songs: 18, created: "2024-03-22", color: "bg-rose-500" },
  { id: 4, name: "Deep Focus", createdBy: "Beatboks", type: "System", songs: 30, created: "2024-03-01", color: "bg-pink-700" },
  { id: 5, name: "K-Pop Paradise", createdBy: "kpopfan99", type: "User", songs: 60, created: "2024-02-28", color: "bg-pink-500" },
  { id: 6, name: "Electronic Pulse", createdBy: "Beatboks", type: "System", songs: 35, created: "2024-02-15", color: "bg-pink-600" },
  { id: 7, name: "Chill Vibes", createdBy: "Beatboks", type: "System", songs: 50, created: "2024-01-01", color: "bg-pink-500" },
  { id: 8, name: "Weekend Drive", createdBy: "alex.m", type: "User", songs: 28, created: "2023-12-18", color: "bg-indigo-500" },
  { id: 9, name: "Acoustic Hours", createdBy: "Beatboks", type: "System", songs: 42, created: "2023-11-04", color: "bg-emerald-500" },
  { id: 10, name: "Fresh Finds", createdBy: "maya", type: "User", songs: 19, created: "2023-10-22", color: "bg-sky-500" },
  { id: 11, name: "Coding Flow", createdBy: "Beatboks", type: "System", songs: 38, created: "2023-09-12", color: "bg-purple-500" },
  { id: 12, name: "Sunday Slowdown", createdBy: "sam", type: "User", songs: 24, created: "2023-08-07", color: "bg-teal-500" },
];

function initials(name: string) { return name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase(); }

function Playlists() {
  const [playlists, setPlaylists] = useState(initialPlaylists);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<Playlist | null>(null);
  const [viewing, setViewing] = useState<Playlist | null>(null);
  const [deleting, setDeleting] = useState<Playlist | null>(null);
  const limit = 7;

  const filtered = useMemo(() => { const query = search.toLowerCase().trim(); return playlists.filter((playlist) => !query || playlist.name.toLowerCase().includes(query) || playlist.createdBy.toLowerCase().includes(query)); }, [playlists, search]);
  useEffect(() => setPage(1), [search]);
  const visible = useMemo(() => filtered.slice((page - 1) * limit, page * limit), [filtered, page]);

  const addPlaylist = (values: PlaylistFormValues) => { setPlaylists((current) => [{ id: Date.now(), ...values, createdBy: "Beatboks", type: "System", songs: 0, created: new Date().toISOString().slice(0, 10), color: "bg-violet-600" }, ...current]); setAddOpen(false); setPage(1); };
  const editPlaylist = (values: PlaylistFormValues) => { if (!editing) return; setPlaylists((current) => current.map((playlist) => playlist.id === editing.id ? { ...playlist, ...values } : playlist)); setEditing(null); };
  const deletePlaylist = () => { if (!deleting) return; setPlaylists((current) => current.filter((playlist) => playlist.id !== deleting.id)); setDeleting(null); setPage(1); };
  const songAdded = () => { if (!viewing) return; setPlaylists((current) => current.map((playlist) => playlist.id === viewing.id ? { ...playlist, songs: playlist.songs + 1 } : playlist)); setViewing((current) => current ? { ...current, songs: current.songs + 1 } : current); };

  return (
    <section className="w-full text-white">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div className="relative w-full max-w-sm"><Search className="absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-500" /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search songs, artists, albums ..." className="w-full rounded-lg border border-neutral-800 bg-[#161616] py-2.5 pl-11 pr-4 text-sm outline-none focus:border-[#00E625]/50" /></div><button type="button" onClick={() => setAddOpen(true)} className="flex cursor-pointer items-center gap-2 self-end rounded-full bg-[#00E625] px-6 py-2.5 text-sm font-bold text-black hover:bg-[#00cc21]"><Plus className="h-[18px] w-[18px]" />Add Playlists</button></div>

      <div className="overflow-hidden rounded-xl border border-neutral-700 bg-[#0c0c0c]"><div className="overflow-x-auto"><table className="w-full min-w-[900px] border-collapse text-sm"><thead><tr className="bg-[#00EF011A] text-left text-xs"><th className="px-5 py-4">Cover</th><th className="px-5 py-4">Playlist Name</th><th className="px-5 py-4">Created By</th><th className="px-5 py-4 text-center">Type</th><th className="px-5 py-4 text-center">Songs</th><th className="px-5 py-4 text-center">Created</th><th className="px-5 py-4 text-center">Action</th></tr></thead><tbody className="divide-y divide-neutral-700">{visible.length ? visible.map((playlist) => <tr key={playlist.id} className="hover:bg-white/[0.025]"><td className="px-5 py-3">{playlist.cover ? <img src={playlist.cover} alt={playlist.name} className="h-9 w-9 rounded-lg object-cover" /> : <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${playlist.color}`}>{initials(playlist.name)}</span>}</td><td className="px-5 py-3 font-medium">{playlist.name}</td><td className="px-5 py-3">{playlist.createdBy}</td><td className="px-5 py-3 text-center">{playlist.type}</td><td className="px-5 py-3 text-center">{playlist.songs}</td><td className="px-5 py-3 text-center">{playlist.created}</td><td className="px-5 py-3"><div className="flex justify-center gap-2"><button type="button" onClick={() => setEditing(playlist)} aria-label={`Edit ${playlist.name}`} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-[#00E625]/10 hover:text-[#00E625]"><Pencil className="h-[18px] w-[18px]" /></button><button type="button" onClick={() => setViewing(playlist)} aria-label={`View ${playlist.name}`} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-white/10"><Eye className="h-[18px] w-[18px]" /></button><button type="button" onClick={() => setDeleting(playlist)} aria-label={`Delete ${playlist.name}`} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-rose-500/10 hover:text-rose-500"><Trash2 className="h-[18px] w-[18px]" /></button></div></td></tr>) : <tr><td colSpan={7} className="py-12 text-center text-neutral-400">No playlists found.</td></tr>}</tbody></table></div></div>

      <Pagination page={page} limit={limit} total={filtered.length} currentCount={visible.length} onPageChange={setPage} />

      <Dialog open={addOpen} onOpenChange={setAddOpen}><DialogContent showCloseButton={false} className="border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"><DialogHeader><DialogTitle className="text-2xl">Create Playlist</DialogTitle><DialogDescription className="sr-only">Create a playlist.</DialogDescription></DialogHeader><DialogClose className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black">×</DialogClose><AddPlaylists onCancel={() => setAddOpen(false)} onSubmit={addPlaylist} /></DialogContent></Dialog>
      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}><DialogContent showCloseButton={false} className="border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"><DialogHeader><DialogTitle className="text-2xl">Edit Playlist</DialogTitle><DialogDescription className="sr-only">Edit playlist details.</DialogDescription></DialogHeader><DialogClose className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black">×</DialogClose>{editing && <EditPlaylists key={editing.id} playlist={editing} onCancel={() => setEditing(null)} onSubmit={editPlaylist} />}</DialogContent></Dialog>
      <Dialog open={viewing !== null} onOpenChange={(open) => !open && setViewing(null)}><DialogContent showCloseButton={false} className="max-h-[92vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-3xl"><DialogHeader><DialogTitle className="text-2xl">Add Song</DialogTitle><DialogDescription className="sr-only">View and add songs to this playlist.</DialogDescription></DialogHeader><DialogClose className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black">×</DialogClose>{viewing && <ViewPlaylists playlist={viewing} onSongAdded={songAdded} />}</DialogContent></Dialog>
      <DeleteModal open={deleting !== null} onClose={() => setDeleting(null)} onConfirm={deletePlaylist} title="Delete Playlist" description={`Are you sure you want to delete ${deleting?.name || "this playlist"}? This action cannot be undone.`} />
    </section>
  );
}

export default Playlists;
