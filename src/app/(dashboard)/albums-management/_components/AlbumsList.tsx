"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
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
import type { Album } from "./types";

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalData: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

interface AlbumsData {
  albums: Album[];
  paginationInfo?: PaginationInfo;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

type AlbumResponseData = Album | { album: Album };
type AlbumArtistRef = NonNullable<Album["artists"]>[number];

function getApiBaseUrl() {
  const baseUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;
  if (!baseUrl) throw new Error("Backend API URL is not configured.");
  return baseUrl.replace(/\/$/, "");
}

function initials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function displayDate(date?: string) {
  if (!date) return "N/A";
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "N/A";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
}

function albumFromResponse(data: AlbumResponseData) {
  return "album" in data ? data.album : data;
}

function artistName(artist: AlbumArtistRef) {
  return typeof artist === "string" ? "" : artist.name;
}

function albumArtistsText(album: Album) {
  return (album.artists ?? []).map(artistName).filter(Boolean).join(", ") || "N/A";
}

function AlbumsTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, index) => (
        <tr key={index}>
          <td className="px-5 py-[18px]">
            <div className="h-9 w-9 animate-pulse rounded-lg bg-neutral-800" />
          </td>
          <td className="px-5 py-[18px]">
            <div className="h-4 w-36 animate-pulse rounded-full bg-neutral-800" />
          </td>
          <td className="px-5 py-[18px]">
            <div className="h-4 w-44 animate-pulse rounded-full bg-neutral-800" />
          </td>
          <td className="px-5 py-[18px]">
            <div className="mx-auto h-4 w-28 animate-pulse rounded-full bg-neutral-800" />
          </td>
          <td className="px-5 py-[18px]">
            <div className="mx-auto h-4 w-10 animate-pulse rounded-full bg-neutral-800" />
          </td>
          <td className="px-5 py-[18px]">
            <div className="mx-auto flex justify-center gap-2">
              <div className="h-9 w-9 animate-pulse rounded-md bg-neutral-800" />
              <div className="h-9 w-9 animate-pulse rounded-md bg-neutral-800" />
              <div className="h-9 w-9 animate-pulse rounded-md bg-neutral-800" />
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}

function AlbumsList() {
  const { data: session } = useSession();
  const accessToken = (session?.user as { accessToken?: string } | undefined)
    ?.accessToken;
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [viewingAlbumId, setViewingAlbumId] = useState<string | null>(null);
  const [editingAlbumId, setEditingAlbumId] = useState<string | null>(null);
  const [deletingAlbum, setDeletingAlbum] = useState<Album | null>(null);
  const limit = 5;

  const albumsQuery = useQuery({
    queryKey: ["albums", page, limit, search],
    enabled: Boolean(accessToken),
    queryFn: async () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });

      if (search.trim()) {
        params.set("search", search.trim());
      }

      const response = await fetch(
        `${getApiBaseUrl()}/album?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      const data = (await response
        .json()
        .catch(() => null)) as ApiResponse<AlbumsData> | null;

      if (!response.ok || data?.success === false || !data?.data) {
        throw new Error(data?.message || "Unable to load albums.");
      }

      return data;
    },
  });

  const singleAlbumQuery = useQuery({
    queryKey: ["album", viewingAlbumId],
    enabled: Boolean(accessToken && viewingAlbumId),
    queryFn: async () => {
      const response = await fetch(
        `${getApiBaseUrl()}/album/${viewingAlbumId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      const data = (await response
        .json()
        .catch(() => null)) as ApiResponse<AlbumResponseData> | null;

      if (!response.ok || data?.success === false || !data?.data) {
        throw new Error(data?.message || "Unable to load album.");
      }

      return albumFromResponse(data.data);
    },
  });

  const deleteAlbumMutation = useMutation({
    mutationFn: async (albumId: string) => {
      if (!accessToken) throw new Error("You are not authorized.");

      const response = await fetch(`${getApiBaseUrl()}/album/${albumId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      const data = (await response
        .json()
        .catch(() => null)) as ApiResponse<unknown> | null;

      if (!response.ok || data?.success === false) {
        throw new Error(data?.message || "Unable to delete album.");
      }

      return data;
    },
    onSuccess: async (data) => {
      toast.success(data?.message || "Album deleted successfully.");
      await queryClient.invalidateQueries({ queryKey: ["albums"] });
      setDeletingAlbum(null);
    },
    onError: (error: unknown) => {
      toast.error(
        error instanceof Error ? error.message : "Unable to delete album.",
      );
    },
  });

  const albums = useMemo(
    () => albumsQuery.data?.data.albums || [],
    [albumsQuery.data?.data.albums],
  );
  const totalItems =
    albumsQuery.data?.data.paginationInfo?.totalData ??
    albumsQuery.data?.meta?.total ??
    albums.length;

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return albums;

    return albums.filter(
      (album) =>
        album.name.toLowerCase().includes(query) ||
        (album.artists ?? []).some((artist) =>
          artistName(artist).toLowerCase().includes(query),
        ),
    );
  }, [albums, search]);

  const viewingAlbum = useMemo(
    () => albums.find((album) => album._id === viewingAlbumId),
    [albums, viewingAlbumId],
  );

  useEffect(() => setPage(1), [search]);

  return (
    <section className="w-full font-sans text-white">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search artists, albums ..."
            aria-label="Search albums"
            className="w-full rounded-lg border border-neutral-800 bg-[#161616] py-2.5 pl-11 pr-4 text-[15px] outline-none placeholder:text-sm placeholder:text-neutral-500 focus:border-[#00E625]/50 focus:ring-2 focus:ring-[#00E625]/10"
          />
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          disabled={!accessToken}
          className="flex cursor-pointer items-center gap-2 self-end rounded-full bg-[#00E625] px-6 py-2.5 text-sm font-bold text-black hover:bg-[#00cc21] disabled:cursor-not-allowed disabled:opacity-60 sm:self-auto"
        >
          <Plus className="h-[18px] w-[18px]" />
          Add Album
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-700 bg-[#0c0c0c] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-neutral-700 bg-[#00EF011A] text-sm font-semibold">
                <th className="px-5 py-4">Cover</th>
                <th className="px-5 py-4">Album Name</th>
                <th className="px-5 py-4">Artist</th>
                <th className="px-5 py-4 text-center">Release Date</th>
                <th className="px-5 py-4 text-center">Songs</th>
                <th className="px-5 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-600">
              {albumsQuery.isLoading ? (
                <AlbumsTableSkeleton rows={limit} />
              ) : albumsQuery.error ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-rose-400">
                    {albumsQuery.error instanceof Error
                      ? albumsQuery.error.message
                      : "Unable to load albums."}
                  </td>
                </tr>
              ) : visible.length ? (
                visible.map((album) => (
                  <tr key={album._id} className="hover:bg-white/[0.025]">
                    <td className="px-5 py-[18px]">
                      {album.coverImage ? (
                        <img
                          src={album.coverImage}
                          alt={album.name}
                          className="h-9 w-9 rounded-lg object-cover"
                        />
                      ) : (
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-xs font-bold">
                          {initials(album.name)}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-[18px] font-medium">{album.name}</td>
                    <td className="px-5 py-[18px]">
                      {albumArtistsText(album)}
                    </td>
                    <td className="px-5 py-[18px] text-center">
                      {displayDate(album.releaseDate)}
                    </td>
                    <td className="px-5 py-[18px] text-center">
                      {album.songCount ?? 0}
                    </td>
                    <td className="px-5 py-[18px] text-center">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => setViewingAlbumId(album._id)}
                          aria-label={`View ${album.name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-white/10"
                        >
                          <Eye className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingAlbumId(album._id)}
                          aria-label={`Edit ${album.name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-[#00E625]/10 hover:text-[#00E625]"
                        >
                          <Pencil className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingAlbum(album)}
                          aria-label={`Delete ${album.name}`}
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
                    colSpan={6}
                    className="py-12 text-center text-neutral-400"
                  >
                    No albums found.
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
        total={totalItems}
        currentCount={visible.length}
        onPageChange={setPage}
        disabled={albumsQuery.isFetching}
      />

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent
          showCloseButton={false}
          className="max-h-[92vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"
        >
          <DialogHeader>
            <DialogTitle className="text-2xl">Add New Album</DialogTitle>
            <DialogDescription className="sr-only">
              Create a new album.
            </DialogDescription>
          </DialogHeader>
          <DialogClose
            className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black"
            aria-label="Close add album dialog"
          >
            x
          </DialogClose>
          {accessToken ? (
            <AddAlbums
              accessToken={accessToken}
              onCancel={() => setAddOpen(false)}
              onSuccess={() => setAddOpen(false)}
            />
          ) : (
            <p className="text-sm text-rose-400">You are not authorized.</p>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={editingAlbumId !== null}
        onOpenChange={(open) => !open && setEditingAlbumId(null)}
      >
        <DialogContent
          showCloseButton={false}
          className="max-h-[92vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"
        >
          <DialogHeader>
            <DialogTitle className="text-2xl">Edit Album</DialogTitle>
            <DialogDescription className="sr-only">
              Update album details.
            </DialogDescription>
          </DialogHeader>
          <DialogClose className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black">
            x
          </DialogClose>
          {editingAlbumId && accessToken ? (
            <EditAlbums
              key={editingAlbumId}
              albumId={editingAlbumId}
              accessToken={accessToken}
              onCancel={() => setEditingAlbumId(null)}
              onSuccess={() => setEditingAlbumId(null)}
            />
          ) : (
            <p className="text-sm text-rose-400">You are not authorized.</p>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={viewingAlbumId !== null}
        onOpenChange={(open) => !open && setViewingAlbumId(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>View Album</DialogTitle>
            <DialogDescription className="sr-only">
              View album details.
            </DialogDescription>
          </DialogHeader>
          {singleAlbumQuery.isLoading ? (
            <div className="space-y-4 border-t border-neutral-700 pt-5">
              <div className="h-4 w-36 animate-pulse rounded-full bg-neutral-800" />
              <div className="h-4 w-52 animate-pulse rounded-full bg-neutral-800" />
              <div className="h-20 w-full animate-pulse rounded-md bg-neutral-800" />
              <div className="h-32 w-32 animate-pulse rounded-md bg-neutral-800" />
            </div>
          ) : singleAlbumQuery.error ? (
            <p className="border-t border-neutral-700 pt-5 text-sm text-rose-400">
              {singleAlbumQuery.error instanceof Error
                ? singleAlbumQuery.error.message
                : "Unable to load album."}
            </p>
          ) : singleAlbumQuery.data ? (
            <ViewAlbums
              album={{
                ...viewingAlbum,
                ...singleAlbumQuery.data,
                artists:
                  singleAlbumQuery.data.artists ?? viewingAlbum?.artists ?? [],
                songCount:
                  singleAlbumQuery.data.songCount ?? viewingAlbum?.songCount,
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <DeleteModal
        open={deletingAlbum !== null}
        onClose={() => setDeletingAlbum(null)}
        onConfirm={() => {
          if (deletingAlbum) deleteAlbumMutation.mutate(deletingAlbum._id);
        }}
        title="Delete Album"
        description={`Are you sure you want to delete ${deletingAlbum?.name || "this album"}? This action cannot be undone.`}
      />
    </section>
  );
}

export default AlbumsList;
