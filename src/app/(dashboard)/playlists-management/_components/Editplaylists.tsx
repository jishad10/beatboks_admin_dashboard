"use client";

import React, { ChangeEvent, FormEvent, useState } from "react";
import { Upload, X } from "lucide-react";
import type { Playlist, PlaylistFormValues } from "./types";

interface EditPlaylistsProps { playlist: Playlist; onCancel: () => void; onSubmit: (values: PlaylistFormValues) => void; }

function EditPlaylists({ playlist, onCancel, onSubmit }: EditPlaylistsProps) {
  const [name, setName] = useState(playlist.name);
  const [cover, setCover] = useState(playlist.cover);
  const handleCover = (event: ChangeEvent<HTMLInputElement>) => { const file = event.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onloadend = () => setCover(reader.result as string); reader.readAsDataURL(file); };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); onSubmit({ name: name.trim(), cover }); };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-white">
      <div className="space-y-2"><label htmlFor="edit-playlist-name" className="text-sm font-medium">Playlist Name</label><input id="edit-playlist-name" required value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none focus:border-[#00E625]/60" /></div>
      <div className="space-y-2"><span className="text-sm font-medium">Cover Image</span><div className="relative flex h-44 items-center justify-center overflow-hidden rounded-md border border-dashed border-neutral-600 bg-[#1d1d1d]">{cover ? <><img src={cover} alt={`${playlist.name} cover`} className="h-full w-full object-cover" /><button type="button" onClick={() => setCover(undefined)} aria-label="Remove cover" className="absolute right-3 top-3 rounded-full bg-black/70 p-2"><X className="h-4 w-4" /></button></> : <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 text-sm text-neutral-400"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00E625]/10 text-[#00E625]"><Upload className="h-5 w-5" /></span>Upload Cover Image (JPG, PNG)<input type="file" accept="image/*" onChange={handleCover} className="hidden" /></label>}</div></div>
      <div className="grid grid-cols-2 gap-3"><button type="button" onClick={onCancel} className="cursor-pointer rounded-full bg-neutral-600 py-3 text-sm">Discard</button><button type="submit" className="cursor-pointer rounded-full bg-[#00E625] py-3 text-sm font-bold text-black">Update Playlist</button></div>
    </form>
  );
}

export default EditPlaylists;
