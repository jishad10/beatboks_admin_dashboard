"use client";

import React, { ChangeEvent, FormEvent, useState } from "react";
import { Pencil } from "lucide-react";

function PersonalInfo() {
  const [firstName, setFirstName] = useState("Jenny");
  const [lastName, setLastName] = useState("Wilson");
  const [email, setEmail] = useState("example@example.com");
  const [phone, setPhone] = useState("+1 (555) 123-4567");
  const [gender, setGender] = useState("male");
  const [avatar, setAvatar] = useState<string>();
  const [saved, setSaved] = useState(false);

  const handleAvatar = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setAvatar(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const inputClass = "w-full rounded-md border border-neutral-800 bg-[#1b1b1b] px-3 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-[#00E625]/60 focus:ring-2 focus:ring-[#00E625]/10";

  return (
    <div className="rounded-xl bg-[#0d0d0d] p-4 sm:p-6">
      <h2 className="text-2xl font-semibold">Profile</h2>
      <p className="mt-1 text-sm text-neutral-500">Manage your profile</p>

      <div className="mt-6 flex flex-col gap-5 rounded-lg bg-[#1b1b1b] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            {avatar ? <img src={avatar} alt="Profile preview" className="h-20 w-20 rounded-full border-2 border-white object-cover" /> : <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-emerald-700 to-neutral-800 text-xl font-bold">JW</div>}
            <label className="absolute bottom-0 right-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#00E625] text-black"><Pencil className="h-3.5 w-3.5" /><span className="sr-only">Change profile picture</span><input type="file" accept="image/png,image/jpeg" onChange={handleAvatar} className="hidden" /></label>
          </div>
          <div><p className="text-lg font-semibold">{firstName || "Jenny"} {lastName || "Wilson"}</p><p className="text-xs text-neutral-400">{email}</p><span className="mt-2 inline-flex rounded-full bg-[#164b20] px-4 py-1.5 text-xs text-white">Premium member</span></div>
        </div>
        <div className="sm:text-right"><p className="text-xs text-neutral-500">Member since</p><p className="mt-2 font-semibold">January 2024</p></div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6">
        <h3 className="text-xl font-semibold">Personal Information</h3>
        <p className="text-xs text-neutral-400">Manage your personal information and profile details.</p>
        <fieldset className="mt-6 flex gap-5"><legend className="sr-only">Gender</legend>{["male", "female"].map((option) => <label key={option} className="flex cursor-pointer items-center gap-2 text-xs capitalize"><input type="radio" name="gender" value={option} checked={gender === option} onChange={() => setGender(option)} className="h-4 w-4 accent-[#00E625]" />{option}</label>)}</fieldset>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field label="First Name"><input required value={firstName} onChange={(event) => setFirstName(event.target.value)} className={inputClass} /></Field>
          <Field label="Last Name"><input required value={lastName} onChange={(event) => setLastName(event.target.value)} className={inputClass} /></Field>
          <Field label="Email Address"><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} /></Field>
          <Field label="Phone Number"><input type="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} className={inputClass} /></Field>
        </div>
        <div className="mt-9 flex items-center justify-end gap-3">{saved && <span role="status" className="text-sm text-[#00E625]">Profile saved</span>}<button type="submit" className="cursor-pointer rounded-full bg-[#00E625] px-5 py-2.5 text-sm font-bold text-black hover:bg-[#00cc21]">Save Changes</button></div>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="space-y-2 text-xs font-medium"><span>{label}</span>{children}</label>; }

export default PersonalInfo;
