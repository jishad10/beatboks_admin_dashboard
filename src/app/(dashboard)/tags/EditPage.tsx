"use client";

import React, { FormEvent, useState } from "react";
import type { Tag } from "./TagList";

interface EditPageProps {
  tag: Tag;
  onCancel: () => void;
  onSubmit: (name: string) => void;
}

function EditPage({ tag, onCancel, onSubmit }: EditPageProps) {
  const [name, setName] = useState(tag.name);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(name.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-white">
      <div className="space-y-2">
        <label htmlFor="edit-tag-name" className="text-sm font-medium">Tag Name</label>
        <input id="edit-tag-name" required autoFocus value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none focus:border-[#00E625]/60 focus:ring-2 focus:ring-[#00E625]/10" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={onCancel} className="cursor-pointer rounded-full bg-neutral-600 px-5 py-3 text-sm font-medium hover:bg-neutral-500">Discard</button>
        <button type="submit" className="cursor-pointer rounded-full bg-[#00E625] px-5 py-3 text-sm font-bold text-black hover:bg-[#00cc21]">Update Tag</button>
      </div>
    </form>
  );
}

export default EditPage;
