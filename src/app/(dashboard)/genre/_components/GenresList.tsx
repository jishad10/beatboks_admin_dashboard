"use client";

import React, { useState, useMemo } from "react";
import AddGenres from "./AddGenres";
import EditGenres from "./EditGenres";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Search,
  Plus,
  Trash2,
  Pencil,
} from "lucide-react";
import Pagination from "@/reusable/Pagination";

// ১২টি মক ডাটা (Dynamic Pagination টেস্ট করার জন্য)
const allGenresData = [
  {
    name: "Indie Pop",
    totalSongs: 12,
    createdDate: "2026-05-12",
    status: "Active",
  },
  {
    name: "Electronic",
    totalSongs: 13,
    createdDate: "2026-04-08",
    status: "Active",
  },
  {
    name: "K-Pop",
    totalSongs: 10,
    createdDate: "2026-03-22",
    status: "Active",
  },
  {
    name: "Chillwave",
    totalSongs: 11,
    createdDate: "2026-03-01",
    status: "Active",
  },
  {
    name: "Synthwave",
    totalSongs: 14,
    createdDate: "2026-02-28",
    status: "Active",
  },
  {
    name: "Hip Hop",
    totalSongs: 18,
    createdDate: "2026-02-15",
    status: "Active",
  },
  { name: "Rock", totalSongs: 22, createdDate: "2026-01-20", status: "Active" },
  { name: "Jazz", totalSongs: 7, createdDate: "2026-01-05", status: "Active" },
  {
    name: "Classical",
    totalSongs: 15,
    createdDate: "2025-12-18",
    status: "Active",
  },
  {
    name: "Lo-Fi",
    totalSongs: 30,
    createdDate: "2025-11-30",
    status: "Active",
  },
  {
    name: "Reggae",
    totalSongs: 9,
    createdDate: "2025-11-12",
    status: "Active",
  },
  { name: "R&B", totalSongs: 11, createdDate: "2025-10-05", status: "Active" },
];

function GenresList() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingGenre, setEditingGenre] = useState<string | null>(null);
  const itemsPerPage = 8; // প্রতি পেজে ৫টি করে ডাটা দেখাবে

  // ১. সার্চ ফিল্টারিং লজিক
  const filteredGenres = useMemo(() => {
    return allGenresData.filter((genre) =>
      genre.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  // ২. পেজিনেশন ক্যালকুলেশন
  const totalItems = filteredGenres.length;

  // সার্চ করলে পেজ নাম্বার ১ এ রিসেট করার জন্য
  React.useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // ৩. কারেন্ট পেজের ডাটা স্লাইস করা
  const currentTableData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredGenres.slice(start, end);
  }, [currentPage, filteredGenres]);

  return (
    <div className="w-full font-sans text-white">
      {/* Top Action Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        {/* Search Input Box */}
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            placeholder="Search songs, genre, artists, albums ..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-neutral-800 bg-[#161616] py-2.5 pl-11 pr-4 text-[15px] text-neutral-200 placeholder:text-sm placeholder:text-neutral-500 focus:border-[#00E625]/50 focus:outline-none focus:ring-2 focus:ring-[#00E625]/10"
          />
        </div>

        {/* Add Genre Button */}
        <button
          type="button"
          onClick={() => setIsAddDialogOpen(true)}
          className="flex items-center gap-2 self-end rounded-full bg-[#00E625] px-5 py-2.5 text-sm font-bold text-black transition-all hover:bg-[#00cc21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E625]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:self-auto cursor-pointer"
        >
          <Plus className="h-[18px] w-[18px]" strokeWidth={3} />
          Add Genre
        </button>
      </div>

      {/* Main Table Container */}
      <div className="overflow-hidden rounded-xl border border-emerald-950/40 bg-[#0c0c0c] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-neutral-800 bg-[#00EF011A] text-sm font-semibold tracking-wide text-neutral-200">
                <th className="px-5 py-[18px] font-semibold">Genre Name</th>
                <th className="px-5 py-[18px] text-center font-semibold">
                  Total Songs
                </th>
                <th className="px-5 py-[18px] text-center font-semibold">
                  Created Date
                </th>
                <th className="px-5 py-[18px] text-center font-semibold">
                  Status
                </th>
                <th className="py-[18px] pl-5 pr-7 text-right font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/60">
              {currentTableData.length > 0 ? (
                currentTableData.map((genre, index) => (
                  <tr
                    key={index}
                    className="hover:bg-neutral-900/20 transition-colors"
                  >
                    <td className="whitespace-nowrap px-5 py-[18px] font-semibold text-white">
                      {genre.name}
                    </td>
                    <td className="whitespace-nowrap px-5 py-[18px] text-center text-neutral-200">
                      {genre.totalSongs}
                    </td>
                    <td className="whitespace-nowrap px-5 py-[18px] text-center text-neutral-300">
                      {genre.createdDate}
                    </td>
                    <td className="whitespace-nowrap px-5 py-[18px] text-center">
                      <div className="inline-block rounded-full border border-emerald-500/30 bg-[#051a0a]/50 px-5 py-1.5 text-xs font-semibold text-[#00E625]">
                        {genre.status}
                      </div>
                    </td>
                    <td className="whitespace-nowrap py-[18px] pl-5 pr-7 text-right">
                      <button
                        type="button"
                        onClick={() => setEditingGenre(genre.name)}
                        aria-label={`Edit ${genre.name}`}
                        className="mr-1 inline-flex h-9 w-9 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-[#00E625]/10 hover:text-[#00E625] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E625]/50 cursor-pointer"
                      >
                        <Pencil
                          className="h-[18px] w-[18px]"
                          strokeWidth={1.8}
                        />
                      </button>
                      <button
                        aria-label={`Delete ${genre.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-rose-500/10 hover:text-rose-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50 cursor-pointer"
                      >
                        <Trash2
                          className="h-[18px] w-[18px]"
                          strokeWidth={1.8}
                        />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="p-10 text-center text-base text-neutral-400"
                  >
                    No genres found.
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
        total={totalItems}
        currentCount={currentTableData.length}
        onPageChange={setCurrentPage}
      />

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-neutral-800 bg-[#121212] p-6 text-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl text-neutral-100">
              Add New Genre
            </DialogTitle>
            <DialogDescription className="text-neutral-400">
              Create a new category for your music library.
            </DialogDescription>
          </DialogHeader>
          <AddGenres
            onCancel={() => setIsAddDialogOpen(false)}
            onSuccess={() => setIsAddDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <Dialog
        open={editingGenre !== null}
        onOpenChange={(open) => !open && setEditingGenre(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto border-neutral-800 bg-[#121212] p-6 text-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl text-neutral-100">
              Edit Genre
            </DialogTitle>
            <DialogDescription className="text-neutral-400">
              Update the genre name or replace its cover image.
            </DialogDescription>
          </DialogHeader>
          {editingGenre && (
            <EditGenres
              key={editingGenre}
              genreName={editingGenre}
              onCancel={() => setEditingGenre(null)}
              onSuccess={() => setEditingGenre(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default GenresList;
