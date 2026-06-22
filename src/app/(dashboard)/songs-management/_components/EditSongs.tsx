"use client";

import React, { ChangeEvent, FormEvent, useState } from "react";
import { Check, Music, Upload, X } from "lucide-react";
import {
  albumOptions,
  artistOptions,
  genreOptions,
  type Song,
  type SongFormValues,
} from "./types";

interface EditSongsProps {
  song: Song;
  onCancel: () => void;
  onSubmit: (values: SongFormValues) => void;
}

function EditSongs({ song, onCancel, onSubmit }: EditSongsProps) {
  const [name, setName] = useState(song.name);
  const [artist, setArtist] = useState(song.artist);
  const [album, setAlbum] = useState(song.album);
  const [genre, setGenre] = useState(song.genre);
  const [audioName, setAudioName] = useState(song.audioName);
  const [cover, setCover] = useState(song.cover);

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
        <label htmlFor="edit-song-name" className="text-sm font-medium">
          Song Name *
        </label>
        <input
          id="edit-song-name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none focus:border-[#00E625]/60"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="edit-song-artist" className="text-sm font-medium">
          Artist *
        </label>
        <select
          id="edit-song-artist"
          required
          value={artist}
          onChange={(event) => setArtist(event.target.value)}
          className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm"
        >
          {artistOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <label htmlFor="edit-song-album" className="text-sm font-medium">
          Album
        </label>
        <select
          id="edit-song-album"
          value={album}
          onChange={(event) => setAlbum(event.target.value)}
          className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm"
        >
          <option value="">Select</option>
          {albumOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <label htmlFor="edit-song-genre" className="text-sm font-medium">
          Genre
        </label>
        <select
          id="edit-song-genre"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm"
        >
          <option value="">Select</option>
          {genreOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <span className="text-sm font-medium">Audio File</span>
        <label className="flex h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-neutral-600 bg-[#1d1d1d] text-sm text-neutral-400">
          <span className="text-[#00E625]">
            {audioName ? (
              <Check className="h-5 w-5" />
            ) : (
              <Music className="h-5 w-5" />
            )}
          </span>
          {audioName || "Upload replacement audio"}
          <input
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={(event) => setAudioName(event.target.files?.[0]?.name)}
          />
        </label>
      </div>
      <div className="space-y-2">
        <span className="text-sm font-medium">Cover Image</span>
        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-dashed border-neutral-600 bg-[#1d1d1d]">
          {cover ? (
            <>
              <img
                src={cover}
                alt="Song cover"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setCover(undefined)}
                className="absolute right-3 top-3 rounded-full bg-black/70 p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </>
          ) : (
            <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 text-sm text-neutral-400">
              <Upload className="h-5 w-5 text-[#00E625]" />
              Upload replacement cover
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleCover}
              />
            </label>
          )}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer rounded-full bg-neutral-600 py-3 text-sm"
        >
          Discard
        </button>
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-[#00E625] py-3 text-sm font-bold text-black"
        >
          Update
        </button>
      </div>
    </form>
  );
}

export default EditSongs;
