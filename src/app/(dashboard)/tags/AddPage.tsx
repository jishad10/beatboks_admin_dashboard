"use client";

import React, { FormEvent, useState } from "react";

interface AddPageProps {
  onCancel: () => void;
  onSubmit: (name: string) => void;
}

function AddPage({ onCancel, onSubmit }: AddPageProps) {
  const [name, setName] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(name.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-white">
      <div className="space-y-2">
        <label htmlFor="add-tag-name" className="text-sm font-medium">Tag Name</label>
        <input id="add-tag-name" required autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter tag name" className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none placeholder:text-neutral-500 focus:border-[#00E625]/60 focus:ring-2 focus:ring-[#00E625]/10" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={onCancel} className="cursor-pointer rounded-full bg-neutral-600 px-5 py-3 text-sm font-medium hover:bg-neutral-500">Discard</button>
        <button type="submit" className="cursor-pointer rounded-full bg-[#00E625] px-5 py-3 text-sm font-bold text-black hover:bg-[#00cc21]">Add Tag</button>
      </div>
    </form>
  );
}

export default AddPage;
