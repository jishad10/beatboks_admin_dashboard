"use client";

import React, { ChangeEvent, FormEvent, useState } from "react";
import { Check, Music, Upload, X } from "lucide-react";
import {
  albumOptions,
  artistOptions,
  genreOptions,
  type SongFormValues,
} from "./types";

interface AddSongsProps {
  onCancel: () => void;
  onSubmit: (values: SongFormValues) => void;
}

function AddSongs({ onCancel, onSubmit }: AddSongsProps) {
  const [name, setName] = useState("");
  const [artist, setArtist] = useState("");
  const [album, setAlbum] = useState("");
  const [genre, setGenre] = useState("");
  const [audioName, setAudioName] = useState<string>();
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
    onSubmit({ name: name.trim(), artist, album, genre, audioName, cover });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-white">
      <div className="space-y-2">
        <label htmlFor="add-song-name" className="text-sm font-medium">
          Song Name *
        </label>
        <input
          id="add-song-name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter song name"
          className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none placeholder:text-neutral-500 focus:border-[#00E625]/60"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="add-song-artist" className="text-sm font-medium">
          Artist *
        </label>
        <select
          id="add-song-artist"
          required
          value={artist}
          onChange={(event) => setArtist(event.target.value)}
          className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none"
        >
          <option value="" disabled>
            Select
          </option>
          {artistOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <label htmlFor="add-song-album" className="text-sm font-medium">
          Album
        </label>
        <select
          id="add-song-album"
          value={album}
          onChange={(event) => setAlbum(event.target.value)}
          className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none"
        >
          <option value="">Select</option>
          {albumOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <label htmlFor="add-song-genre" className="text-sm font-medium">
          Genre
        </label>
        <select
          id="add-song-genre"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none"
        >
          <option value="">Select</option>
          {genreOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium">Audio File</span>
        <label className="flex h-36 cursor-pointer flex-col items-center justify-center gap-3 rounded-md border border-dashed border-neutral-600 bg-[#1d1d1d] text-sm text-neutral-400 hover:text-white">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00E625]/10 text-[#00E625]">
            {audioName ? (
              <Check className="h-5 w-5" />
            ) : (
              <Music className="h-5 w-5" />
            )}
          </span>
          {audioName || "Upload Audio File (MP3, WAV, FLAC)"}
          <input
            type="file"
            accept="audio/mpeg,audio/wav,audio/flac"
            className="hidden"
            onChange={(event) => setAudioName(event.target.files?.[0]?.name)}
          />
        </label>
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium">Cover Image</span>
        <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-md border border-dashed border-neutral-600 bg-[#1d1d1d]">
          {cover ? (
            <>
              <img
                src={cover}
                alt="Song cover preview"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setCover(undefined)}
                aria-label="Remove cover"
                className="absolute right-3 top-3 rounded-full bg-black/70 p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </>
          ) : (
            <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 text-sm text-neutral-400 hover:text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00E625]/10 text-[#00E625]">
                <Upload className="h-5 w-5" />
              </span>
              Upload Cover Image (JPG, PNG)
              <input
                type="file"
                accept="image/png,image/jpeg"
                onChange={handleCover}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer rounded-full bg-neutral-600 px-5 py-3 text-sm font-medium hover:bg-neutral-500"
        >
          Discard
        </button>
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-[#00E625] px-5 py-3 text-sm font-bold text-black hover:bg-[#00cc21]"
        >
          Save
        </button>
      </div>
    </form>
  );
}

export default AddSongs;
