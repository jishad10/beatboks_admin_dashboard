"use client"

import React, { ChangeEvent, FormEvent, useState } from 'react'
import { ImagePlus, X, Save } from 'lucide-react'

interface AddGenresProps {
  onCancel: () => void
  onSuccess: () => void
}

function AddGenres({ onCancel, onSuccess }: AddGenresProps) {
  const [genreName, setGenreName] = useState('')
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  // ইমেজ সিলেক্ট এবং প্রিভিউ হ্যান্ডলার
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // কভার ইমেজ রিমুভ করার হ্যান্ডলার
  const removeImage = () => {
    setImagePreview(null)
  }

  // ফর্ম সাবমিট হ্যান্ডলার
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert(`New Genre: ${genreName}`)
    onSuccess()
  }

  return (
      <form onSubmit={handleSubmit} className="space-y-6 text-white">
        
        {/* ১. কভার ইমেজ আপলোড জোন */}
        <div className="space-y-2">
          <label className="text-xs font-bold tracking-wider text-neutral-400 uppercase">
            Genre Cover Image
          </label>
          
          <div className="relative flex h-40 w-full items-center justify-center rounded-xl border border-dashed border-neutral-800 bg-[#0c0c0c] p-4 transition-all hover:border-emerald-500/40">
            {imagePreview ? (
              // ইমেজ প্রিভিউ মোড
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 text-neutral-400 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              // আপলোড করার খালি মোড
              <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 text-center text-xs text-neutral-400 hover:text-neutral-200">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-950/40 text-[#00E625] border border-emerald-500/10">
                  <ImagePlus className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-semibold text-[#00E625]">Click to upload</span> or drag and drop
                </div>
                <p className="text-[10px] text-neutral-500">SVG, PNG, JPG or GIF (max. 800x400px)</p>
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

        {/* ২. জেনার নেম টাইপ ইনপুট ফিল্ড */}
        <div className="space-y-2">
          <label className="text-xs font-bold tracking-wider text-neutral-400 uppercase">
            Genre Name
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Synthwave, Indie Pop, Techno..."
            value={genreName}
            onChange={(e) => setGenreName(e.target.value)}
            className="w-full rounded-lg bg-[#161616] p-3 text-sm text-neutral-200 placeholder-neutral-600 border border-neutral-800/80 focus:border-[#00E625]/50 focus:outline-none transition-colors"
          />
        </div>

        {/* ৩. অ্যাকশন বাটন */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-neutral-900">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg cursor-pointer border border-neutral-800 bg-transparent px-4 py-2.5 text-sm font-medium text-neutral-400 hover:text-white hover:bg-neutral-900/40 transition-colors"
          >
            Cancel
          </button>
          
          <button
            type="submit"
            className="flex items-center cursor-pointer gap-1.5 rounded-lg bg-[#00E625] px-4 py-2.5 text-sm font-bold text-black hover:bg-[#00cc21] transition-all"
          >
            <Save className="h-4 w-4" />
            Save Genre
          </button>
        </div>

      </form>
  )
}

export default AddGenres
