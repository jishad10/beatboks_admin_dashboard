"use client";

import React, { useMemo, useState } from "react";
import { Eye } from "lucide-react";
import Pagination from "@/reusable/Pagination";
import ViewUserDetails, { type ManagedUser } from "./ViewUserDetails";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const users: ManagedUser[] = [
  { id: 1, name: "Alex Morgan", email: "alex.morgan@email.com", subscription: "Yearly", joined: "2023-08-14", playlists: 7, active: true },
  { id: 2, name: "Priya Sharma", email: "priya.sharma@email.com", subscription: "Monthly", joined: "2024-01-03", playlists: 4, active: true },
  { id: 3, name: "Tom Chen", email: "tom.chen@email.com", subscription: "Free", joined: "2024-04-17", playlists: 2, active: true },
  { id: 4, name: "Sofia Reyes", email: "sofia.reyes@email.com", subscription: "Yearly", joined: "2023-11-29", playlists: 9, active: true },
  { id: 5, name: "Marcus Lee", email: "marcus.lee@email.com", subscription: "Monthly", joined: "2023-06-05", playlists: 5, active: true },
  { id: 6, name: "Emma Wilson", email: "emma.wilson@email.com", subscription: "Free", joined: "2024-05-22", playlists: 1, active: true },
  { id: 7, name: "James Park", email: "james.park@email.com", subscription: "Yearly", joined: "2022-12-10", playlists: 12, active: true },
  { id: 8, name: "Ava Thompson", email: "ava.thompson@email.com", subscription: "Monthly", joined: "2024-02-08", playlists: 3, active: true },
  { id: 9, name: "Noah Williams", email: "noah.williams@email.com", subscription: "Free", joined: "2024-03-19", playlists: 2, active: false },
  { id: 10, name: "Mia Garcia", email: "mia.garcia@email.com", subscription: "Yearly", joined: "2023-04-12", playlists: 8, active: true },
  { id: 11, name: "Ethan Brown", email: "ethan.brown@email.com", subscription: "Monthly", joined: "2023-09-26", playlists: 6, active: true },
  { id: 12, name: "Olivia Davis", email: "olivia.davis@email.com", subscription: "Free", joined: "2024-06-01", playlists: 1, active: true },
];

function UserList() {
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<ManagedUser | null>(null);
  const limit = 7;
  const visibleUsers = useMemo(
    () => users.slice((page - 1) * limit, page * limit),
    [page],
  );

  return (
    <section className="w-full text-white">
      <div className="overflow-hidden rounded-xl border border-neutral-700 bg-[#0c0c0c] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#00EF011A] text-center text-xs font-semibold">
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Subscription</th>
                <th className="px-5 py-4">Joined</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-700">
              {visibleUsers.map((user) => (
                <tr key={user.id} className="text-center transition-colors hover:bg-white/[0.025]">
                  <td className="px-5 py-5 font-medium">{user.name}</td>
                  <td className="px-5 py-5 text-neutral-200">{user.email}</td>
                  <td className="px-5 py-5 font-medium">{user.subscription}</td>
                  <td className="px-5 py-5">{user.joined}</td>
                  <td className="px-5 py-5">
                    <button
                      type="button"
                      onClick={() => setSelectedUser(user)}
                      aria-label={`View ${user.name}`}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-white/10"
                    >
                      <Eye className="h-[18px] w-[18px]" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination
        page={page}
        limit={limit}
        total={users.length}
        currentCount={visibleUsers.length}
        onPageChange={setPage}
      />

      <Dialog
        open={selectedUser !== null}
        onOpenChange={(open) => !open && setSelectedUser(null)}
      >
        <DialogContent
          showCloseButton={false}
          className="border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"
        >
          <DialogHeader>
            <DialogTitle className="text-2xl">User Details</DialogTitle>
            <DialogDescription className="sr-only">
              View the selected user&apos;s account information.
            </DialogDescription>
          </DialogHeader>
          <DialogClose
            aria-label="Close user details"
            className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black hover:bg-[#00cc21]"
          >
            ×
          </DialogClose>
          {selectedUser && <ViewUserDetails user={selectedUser} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

export default UserList;
