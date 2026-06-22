"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import Pagination from "@/reusable/Pagination";
import AddArtists from "./AddArtists";
import EditArtists from "./EditArtists";
import ViewArtists from "./ViewArtists";
import DeleteModal from "@/reusable/DeleteModal";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Artist, ArtistFormValues } from "./types";

const biography =
  "A collection of emotionally driven tracks that blend modern production with timeless melodies. This artist takes listeners on a journey through love, growth, and self-discovery, delivering a rich and immersive musical experience from start to finish.";

const initialArtists: Artist[] = [
  { id: 1, name: "Neon Wolves", songs: 12, color: "bg-violet-600", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 2, name: "Neon Geisha", songs: 13, color: "bg-cyan-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 3, name: "Ocean Drift", songs: 10, color: "bg-rose-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 4, name: "Synthwave Riders", songs: 11, color: "bg-pink-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 5, name: "Kim Joon", songs: 14, color: "bg-amber-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 6, name: "Midnight Echo", songs: 9, color: "bg-indigo-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 7, name: "Lunar Arcade", songs: 16, color: "bg-emerald-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 8, name: "Velvet Horizon", songs: 8, color: "bg-fuchsia-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 9, name: "Electric Bloom", songs: 15, color: "bg-sky-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 10, name: "Nova Pulse", songs: 7, color: "bg-orange-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 11, name: "Crystal Lines", songs: 18, color: "bg-purple-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
  { id: 12, name: "Afterglow", songs: 6, color: "bg-teal-500", biography, twitter: "https://twitter.com/yourprofile", instagram: "https://instagram.com/yourprofile" },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function ArtistsManagement() {
  const [artists, setArtists] = useState(initialArtists);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [viewingArtist, setViewingArtist] = useState<Artist | null>(null);
  const [editingArtist, setEditingArtist] = useState<Artist | null>(null);
  const [deletingArtist, setDeletingArtist] = useState<Artist | null>(null);
  const itemsPerPage = 5;

  const filteredArtists = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return artists;

    return artists.filter((artist) =>
      artist.name.toLowerCase().includes(query),
    );
  }, [search]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const currentArtists = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredArtists.slice(start, start + itemsPerPage);
  }, [currentPage, filteredArtists]);

  const addArtist = (values: ArtistFormValues) => {
    setArtists((current) => [
      {
        id: Date.now(),
        name: values.name,
        biography: values.biography || biography,
        image: values.image,
        songs: 0,
        color: "bg-violet-600",
        twitter: "https://twitter.com/yourprofile",
        instagram: "https://instagram.com/yourprofile",
      },
      ...current,
    ]);
    setCurrentPage(1);
    setIsAddOpen(false);
  };

  const updateArtist = (values: ArtistFormValues) => {
    if (!editingArtist) return;
    setArtists((current) =>
      current.map((artist) =>
        artist.id === editingArtist.id ? { ...artist, ...values } : artist,
      ),
    );
    setEditingArtist(null);
  };

  const deleteArtist = () => {
    if (!deletingArtist) return;
    setArtists((current) =>
      current.filter((artist) => artist.id !== deletingArtist.id),
    );
    setDeletingArtist(null);
    setCurrentPage(1);
  };

  return (
    <section className="w-full font-sans text-white">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search songs, artists, albums ..."
            aria-label="Search artists"
            className="w-full rounded-lg border border-neutral-800 bg-[#161616] py-2.5 pl-11 pr-4 text-[15px] text-neutral-200 outline-none transition placeholder:text-sm placeholder:text-neutral-500 focus:border-[#00E625]/50 focus:ring-2 focus:ring-[#00E625]/10"
          />
        </div>

        <button
          type="button"
          onClick={() => setIsAddOpen(true)}
          className="flex cursor-pointer items-center gap-2 self-end rounded-full bg-[#00E625] px-6 py-2.5 text-sm font-bold text-black transition-colors hover:bg-[#00cc21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E625]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:self-auto"
        >
          <Plus className="h-[18px] w-[18px]" strokeWidth={2.5} />
          Add Artist
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-700 bg-[#0c0c0c] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-neutral-700 bg-[#00EF011A] text-sm font-semibold text-neutral-100">
                <th className="w-[20%] px-5 py-4 font-semibold">Image</th>
                <th className="w-[34%] px-5 py-4 font-semibold">Artist</th>
                <th className="w-[20%] px-5 py-4 text-center font-semibold">
                  Songs
                </th>
                <th className="w-[26%] px-5 py-4 text-center font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-600">
              {currentArtists.length > 0 ? (
                currentArtists.map((artist) => (
                  <tr
                    key={artist.name}
                    className="transition-colors hover:bg-white/[0.025]"
                  >
                    <td className="px-5 py-[18px]">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold text-white ${artist.color}`}
                      >
                        {getInitials(artist.name)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-[18px] font-medium text-neutral-100">
                      {artist.name}
                    </td>
                    <td className="whitespace-nowrap px-5 py-[18px] text-center text-neutral-200">
                      {artist.songs}
                    </td>
                    <td className="whitespace-nowrap px-5 py-[18px] text-center">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setViewingArtist(artist)}
                          aria-label={`View ${artist.name}`}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-neutral-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                        >
                          <Eye className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingArtist(artist)}
                          aria-label={`Edit ${artist.name}`}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-neutral-200 transition-colors hover:bg-[#00E625]/10 hover:text-[#00E625] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E625]/50"
                        >
                          <Pencil className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingArtist(artist)}
                          aria-label={`Delete ${artist.name}`}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-neutral-200 transition-colors hover:bg-rose-500/10 hover:text-rose-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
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
                    colSpan={4}
                    className="px-5 py-12 text-center text-base text-neutral-400"
                  >
                    No artists found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination
        page={currentPage}
        limit={itemsPerPage}
        total={filteredArtists.length}
        currentCount={currentArtists.length}
        onPageChange={setCurrentPage}
      />

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent showCloseButton={false} className="max-h-[92vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Add New Artist</DialogTitle>
            <DialogDescription className="sr-only">Create a new artist profile.</DialogDescription>
          </DialogHeader>
          <DialogClose className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black hover:bg-[#00cc21]" aria-label="Close add artist dialog">×</DialogClose>
          <AddArtists onCancel={() => setIsAddOpen(false)} onSubmit={addArtist} />
        </DialogContent>
      </Dialog>

      <Dialog open={editingArtist !== null} onOpenChange={(open) => !open && setEditingArtist(null)}>
        <DialogContent showCloseButton={false} className="max-h-[92vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Edit Artist</DialogTitle>
            <DialogDescription className="sr-only">Update artist information.</DialogDescription>
          </DialogHeader>
          <DialogClose className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black hover:bg-[#00cc21]" aria-label="Close edit artist dialog">×</DialogClose>
          {editingArtist && <EditArtists key={editingArtist.id} artist={editingArtist} onCancel={() => setEditingArtist(null)} onSubmit={updateArtist} />}
        </DialogContent>
      </Dialog>

      <Dialog open={viewingArtist !== null} onOpenChange={(open) => !open && setViewingArtist(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>View Artist</DialogTitle>
            <DialogDescription className="sr-only">View complete artist details.</DialogDescription>
          </DialogHeader>
          {viewingArtist && <ViewArtists artist={viewingArtist} />}
        </DialogContent>
      </Dialog>

      <DeleteModal
        open={deletingArtist !== null}
        onClose={() => setDeletingArtist(null)}
        onConfirm={deleteArtist}
        title="Delete Artist"
        description={`Are you sure you want to delete ${deletingArtist?.name || "this artist"}? This action cannot be undone.`}
      />
    </section>
  );
}

export default ArtistsManagement;
