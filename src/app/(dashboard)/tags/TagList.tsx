"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import Pagination from "@/reusable/Pagination";
import DeleteModal from "@/reusable/DeleteModal";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AddPage from "./AddPage";
import EditPage from "./EditPage";
import ViewPage from "./ViewPage";

export interface Tag {
  id: number;
  name: string;
  createdDate: string;
}

const initialTags: Tag[] = [
  { id: 1, name: "Indie Pop", createdDate: "2026-05-12" },
  { id: 2, name: "Electronic", createdDate: "2026-04-08" },
  { id: 3, name: "K-Pop", createdDate: "2026-03-22" },
  { id: 4, name: "Chillwave", createdDate: "2026-03-01" },
  { id: 5, name: "Synthwave", createdDate: "2026-02-28" },
  { id: 6, name: "Hip Hop", createdDate: "2026-02-15" },
  { id: 7, name: "Rock", createdDate: "2026-01-20" },
  { id: 8, name: "Jazz", createdDate: "2026-01-05" },
  { id: 9, name: "Classical", createdDate: "2025-12-18" },
  { id: 10, name: "Lo-Fi", createdDate: "2025-11-30" },
  { id: 11, name: "Reggae", createdDate: "2025-11-12" },
  { id: 12, name: "R&B", createdDate: "2025-10-05" },
];

function TagList() {
  const [tags, setTags] = useState(initialTags);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [viewing, setViewing] = useState<Tag | null>(null);
  const [editing, setEditing] = useState<Tag | null>(null);
  const [deleting, setDeleting] = useState<Tag | null>(null);
  const limit = 5;

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tags.filter(
      (tag) =>
        !query ||
        tag.name.toLowerCase().includes(query) ||
        tag.createdDate.includes(query),
    );
  }, [search, tags]);

  useEffect(() => setPage(1), [search]);
  const visible = useMemo(
    () => filtered.slice((page - 1) * limit, page * limit),
    [filtered, page],
  );

  const addTag = (name: string) => {
    setTags((current) => [
      {
        id: Date.now(),
        name,
        createdDate: new Date().toISOString().slice(0, 10),
      },
      ...current,
    ]);
    setPage(1);
    setAddOpen(false);
  };

  const editTag = (name: string) => {
    if (!editing) return;
    setTags((current) =>
      current.map((tag) => (tag.id === editing.id ? { ...tag, name } : tag)),
    );
    setEditing(null);
  };

  const deleteTag = () => {
    if (!deleting) return;
    setTags((current) => current.filter((tag) => tag.id !== deleting.id));
    setDeleting(null);
    setPage(1);
  };

  return (
    <section className="w-full font-sans text-white">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search songs, genre, artists, albums ..."
            aria-label="Search tags"
            className="w-full rounded-lg border border-neutral-800 bg-[#161616] py-2.5 pl-11 pr-4 text-[15px] outline-none placeholder:text-sm placeholder:text-neutral-500 focus:border-[#00E625]/50 focus:ring-2 focus:ring-[#00E625]/10"
          />
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="flex cursor-pointer items-center gap-2 self-end rounded-full bg-[#00E625] px-6 py-2.5 text-sm font-bold text-black hover:bg-[#00cc21] sm:self-auto"
        >
          <Plus className="h-[18px] w-[18px]" />
          Add Tag
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-700 bg-[#0c0c0c] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-700 bg-[#00EF011A] text-xs font-semibold">
                <th className="px-5 py-4">Tag Name</th>
                <th className="px-5 py-4 text-center">Created Date</th>
                <th className="px-5 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-600">
              {visible.length ? (
                visible.map((tag) => (
                  <tr key={tag.id} className="hover:bg-white/[0.025]">
                    <td className="px-5 py-[18px] font-semibold">{tag.name}</td>
                    <td className="px-5 py-[18px] text-center text-neutral-200">
                      {tag.createdDate}
                    </td>
                    <td className="px-5 py-[18px] text-center">
                      <div className="inline-flex gap-1">
                        <button
                          type="button"
                          onClick={() => setViewing(tag)}
                          aria-label={`View ${tag.name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-white/10"
                        >
                          <Eye className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditing(tag)}
                          aria-label={`Edit ${tag.name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-[#00E625]/10 hover:text-[#00E625]"
                        >
                          <Pencil className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(tag)}
                          aria-label={`Delete ${tag.name}`}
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
                    colSpan={3}
                    className="py-12 text-center text-neutral-400"
                  >
                    No tags found.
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

      <TagFormDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        title="Add New Tag"
        description="Create a new tag."
      >
        <AddPage onCancel={() => setAddOpen(false)} onSubmit={addTag} />
      </TagFormDialog>
      <TagFormDialog
        open={editing !== null}
        onOpenChange={(open) => !open && setEditing(null)}
        title="Edit Tag"
        description="Update the tag name."
      >
        {editing && (
          <EditPage
            key={editing.id}
            tag={editing}
            onCancel={() => setEditing(null)}
            onSubmit={editTag}
          />
        )}
      </TagFormDialog>
      <Dialog
        open={viewing !== null}
        onOpenChange={(open) => !open && setViewing(null)}
      >
        <DialogContent className="border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Tag Details</DialogTitle>
            <DialogDescription className="sr-only">
              View tag details.
            </DialogDescription>
          </DialogHeader>
          {viewing && <ViewPage tag={viewing} />}
        </DialogContent>
      </Dialog>
      <DeleteModal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={deleteTag}
        title="Delete Tag"
        description={`Are you sure you want to delete ${deleting?.name || "this tag"}? This action cannot be undone.`}
      />
    </section>
  );
}

function TagFormDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"
      >
        <DialogHeader>
          <DialogTitle className="text-2xl">{title}</DialogTitle>
          <DialogDescription className="sr-only">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogClose
          className="absolute right-0 top-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black"
          aria-label={`Close ${title}`}
        >
          ×
        </DialogClose>
        {children}
      </DialogContent>
    </Dialog>
  );
}

export default TagList;
