import React from "react";

export interface ManagedUser {
  id: number;
  name: string;
  email: string;
  subscription: "Yearly" | "Monthly" | "Free";
  joined: string;
  playlists: number;
  active: boolean;
}

interface ViewUserDetailsProps {
  user: ManagedUser;
}

function ViewUserDetails({ user }: ViewUserDetailsProps) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-5 text-white">
      <div className="flex items-center gap-4 rounded-xl border border-neutral-700 bg-[#111111] p-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#00E625] text-lg font-bold text-black">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-base font-semibold">{user.name}</p>
          <p className="mt-1 truncate text-sm text-neutral-500">{user.email}</p>
          <div className="mt-2 flex gap-2">
            <span className="rounded-full bg-[#00E625] px-2 py-0.5 text-xs font-semibold text-black">
              {user.subscription}
            </span>
            <span className="rounded-full border border-[#00E625] px-2 py-0.5 text-xs font-semibold text-[#00E625]">
              {user.active ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-[#111111] px-4 py-4 text-center">
          <p className="font-semibold">{user.joined}</p>
          <p className="mt-1 text-xs text-neutral-500">Member Since</p>
        </div>
        <div className="rounded-lg bg-[#111111] px-4 py-4 text-center">
          <p className="font-semibold">{user.playlists}</p>
          <p className="mt-1 text-xs text-neutral-500">Playlists</p>
        </div>
        <div className="rounded-lg bg-[#111111] px-4 py-4 text-center">
          <p className="font-semibold">{user.subscription}</p>
          <p className="mt-1 text-xs text-neutral-500">Plan</p>
        </div>
      </div>
    </div>
  );
}

export default ViewUserDetails;
