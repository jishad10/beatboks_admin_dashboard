"use client";

import React, { ChangeEvent, FormEvent, useState } from "react";
import { Upload, X } from "lucide-react";
import type { Artist, ArtistFormValues } from "./types";

interface EditArtistsProps {
  artist: Artist;
  onCancel: () => void;
  onSubmit: (values: ArtistFormValues) => void;
}

function EditArtists({ artist, onCancel, onSubmit }: EditArtistsProps) {
  const [name, setName] = useState(artist.name);
  const [biography, setBiography] = useState(artist.biography);
  const [image, setImage] = useState(artist.image);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({ name: name.trim(), biography: biography.trim(), image });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-white">
      <div className="space-y-2">
        <label htmlFor="edit-artist-name" className="text-sm font-medium">Artist Name *</label>
        <input id="edit-artist-name" required value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none focus:border-[#00E625]/60 focus:ring-2 focus:ring-[#00E625]/10" />
      </div>

      <div className="space-y-2">
        <label htmlFor="edit-artist-biography" className="text-sm font-medium">Description</label>
        <textarea id="edit-artist-biography" rows={4} value={biography} onChange={(event) => setBiography(event.target.value)} className="w-full resize-none rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none focus:border-[#00E625]/60 focus:ring-2 focus:ring-[#00E625]/10" />
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium">Image</span>
        <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-md border border-dashed border-neutral-600 bg-[#1d1d1d]">
          {image ? (
            <>
              <img src={image} alt={`${artist.name} preview`} className="h-full w-full object-cover" />
              <button type="button" onClick={() => setImage(undefined)} aria-label="Remove artist image" className="absolute right-3 top-3 rounded-full bg-black/70 p-2 text-white hover:bg-black">
                <X className="h-4 w-4" />
              </button>
            </>
          ) : (
            <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 text-sm text-neutral-400 hover:text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00E625]/10 text-[#00E625]"><Upload className="h-5 w-5" /></span>
              Upload artist image (JPG, PNG)
              <input type="file" accept="image/png,image/jpeg" onChange={handleImageChange} className="hidden" />
            </label>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <button type="button" onClick={onCancel} className="cursor-pointer rounded-full bg-neutral-600 px-5 py-3 text-sm font-medium hover:bg-neutral-500">Discard</button>
        <button type="submit" className="cursor-pointer rounded-full bg-[#00E625] px-5 py-3 text-sm font-bold text-black hover:bg-[#00cc21]">Update</button>
      </div>
    </form>
  );
}

export default EditArtists;
