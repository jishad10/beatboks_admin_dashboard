"use client";

import React, { ChangeEvent, FormEvent, useState } from "react";
import { Upload, X } from "lucide-react";
import { artistOptions, type AlbumFormValues } from "./types";

interface AddAlbumsProps {
  onCancel: () => void;
  onSubmit: (values: AlbumFormValues) => void;
}

function AddAlbums({ onCancel, onSubmit }: AddAlbumsProps) {
  const [name, setName] = useState("");
  const [artist, setArtist] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [cover, setCover] = useState<string>();

  const handleCover = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setCover(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({ name: name.trim(), artist, releaseDate, cover });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-white">
      <div className="space-y-2">
        <label htmlFor="add-album-name" className="text-sm font-medium">Album Name *</label>
        <input id="add-album-name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter album name" className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none placeholder:text-neutral-500 focus:border-[#00E625]/60 focus:ring-2 focus:ring-[#00E625]/10" />
      </div>

      <div className="space-y-2">
        <label htmlFor="add-album-artist" className="text-sm font-medium">Artist *</label>
        <select id="add-album-artist" required value={artist} onChange={(event) => setArtist(event.target.value)} className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm text-neutral-200 outline-none focus:border-[#00E625]/60">
          <option value="" disabled>Select</option>
          {artistOptions.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="add-album-date" className="text-sm font-medium">Release Date *</label>
        <input id="add-album-date" type="date" required value={releaseDate} onChange={(event) => setReleaseDate(event.target.value)} className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm text-neutral-300 outline-none [color-scheme:dark] focus:border-[#00E625]/60" />
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium">Cover Image</span>
        <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-md border border-dashed border-neutral-600 bg-[#1d1d1d]">
          {cover ? (
            <><img src={cover} alt="Album cover preview" className="h-full w-full object-cover" /><button type="button" onClick={() => setCover(undefined)} aria-label="Remove cover" className="absolute right-3 top-3 rounded-full bg-black/70 p-2 text-white"><X className="h-4 w-4" /></button></>
          ) : (
            <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 text-sm text-neutral-400 hover:text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00E625]/10 text-[#00E625]"><Upload className="h-5 w-5" /></span>
              Upload Cover Image (JPG, PNG)
              <input type="file" accept="image/png,image/jpeg" onChange={handleCover} className="hidden" />
            </label>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <button type="button" onClick={onCancel} className="cursor-pointer rounded-full bg-neutral-600 px-5 py-3 text-sm font-medium hover:bg-neutral-500">Discard</button>
        <button type="submit" className="cursor-pointer rounded-full bg-[#00E625] px-5 py-3 text-sm font-bold text-black hover:bg-[#00cc21]">Save</button>
      </div>
    </form>
  );
}

export default AddAlbums;
