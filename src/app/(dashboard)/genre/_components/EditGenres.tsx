"use client"

import React, { ChangeEvent, FormEvent, useState } from "react";
import { ImagePlus, Save, X } from "lucide-react";

interface EditGenresProps {
  genreName: string;
  onCancel: () => void;
  onSuccess: () => void;
}

function EditGenres({
  genreName: initialGenreName,
  onCancel,
  onSuccess,
}: EditGenresProps) {
  const [genreName, setGenreName] = useState(initialGenreName);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert(`Updated Genre: ${genreName}`);
    onSuccess();
  };

  return (
      <form onSubmit={handleSubmit} className="space-y-6 text-white">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
            Genre Cover Image
          </label>

          <div className="relative flex h-40 w-full items-center justify-center rounded-xl border border-dashed border-neutral-800 bg-[#0c0c0c] p-4 transition-colors hover:border-emerald-500/40">
            {imagePreview ? (
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <img
                  src={imagePreview}
                  alt="Genre cover preview"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImagePreview(null)}
                  aria-label="Remove selected cover image"
                  className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 text-neutral-300 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 text-center text-sm text-neutral-400 hover:text-neutral-200">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/10 bg-emerald-950/40 text-[#00E625]">
                  <ImagePlus className="h-5 w-5" />
                </span>
                <span>
                  <strong className="text-[#00E625]">Click to upload</strong>{" "}
                  a replacement image
                </span>
                <span className="text-xs text-neutral-500">
                  SVG, PNG, JPG or GIF (max. 800x400px)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="edit-genre-name"
            className="text-xs font-bold uppercase tracking-wider text-neutral-400"
          >
            Genre Name
          </label>
          <input
            id="edit-genre-name"
            type="text"
            required
            value={genreName}
            onChange={(event) => setGenreName(event.target.value)}
            className="w-full rounded-lg border border-neutral-800/80 bg-[#161616] p-3 text-sm text-neutral-200 transition-colors focus:border-[#00E625]/50 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-neutral-900 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg cursor-pointer border border-neutral-800 px-4 py-2.5 text-sm font-medium text-neutral-400 transition-colors hover:bg-neutral-900/40 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex items-center cursor-pointer gap-2 rounded-lg bg-[#00E625] px-4 py-2.5 text-sm font-bold text-black transition-colors hover:bg-[#00cc21]"
          >
            <Save className="h-4 w-4" />
            Update Genre
          </button>
        </div>
      </form>
  );
}

export default EditGenres;
