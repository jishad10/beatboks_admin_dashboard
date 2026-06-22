"use client";

import React, { useMemo, useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import DeleteModal from "@/reusable/DeleteModal";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AddSubscriptions from "./AddSubscriptions";
import EditSubscription from "./EditSubscription";
import ViewSubscription from "./ViewSubscription";
import type { Subscription, SubscriptionFormValues } from "./types";

const initialSubscriptions: Subscription[] = [
  {
    id: 1,
    name: "Free",
    price: 0,
    billingCycle: "Basic",
    features: [
      "Ad-supported listening",
      "Shuffle play only",
      "Standard audio quality",
      "Mobile only",
    ],
    activeUsers: 150,
    status: "Active",
  },
  {
    id: 2,
    name: "Premium",
    price: 9.99,
    billingCycle: "Monthly",
    features: [
      "Ad-free music",
      "Play any song",
      "Download 10,000 songs",
      "High quality audio",
      "Offline mode",
      "All devices",
    ],
    activeUsers: 150,
    status: "Active",
  },
  {
    id: 3,
    name: "Family",
    price: 15.99,
    billingCycle: "Yearly",
    features: [
      "6 accounts",
      "All premium features",
      "Parental controls",
      "Family mix playlists",
      "Ad-free",
    ],
    activeUsers: 150,
    status: "Active",
  },
];

function SubscriptionsManagementList() {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [viewing, setViewing] = useState<Subscription | null>(null);
  const [editing, setEditing] = useState<Subscription | null>(null);
  const [deleting, setDeleting] = useState<Subscription | null>(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return subscriptions.filter(
      (item) =>
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.billingCycle.toLowerCase().includes(query) ||
        item.features.some((feature) => feature.toLowerCase().includes(query)),
    );
  }, [search, subscriptions]);

  const addSubscription = (values: SubscriptionFormValues) => {
    setSubscriptions((current) => [
      { id: Date.now(), ...values, activeUsers: 0 },
      ...current,
    ]);
    setAddOpen(false);
  };

  const editSubscription = (values: SubscriptionFormValues) => {
    if (!editing) return;
    setSubscriptions((current) =>
      current.map((item) =>
        item.id === editing.id ? { ...item, ...values } : item,
      ),
    );
    setEditing(null);
  };

  const deleteSubscription = () => {
    if (!deleting) return;
    setSubscriptions((current) =>
      current.filter((item) => item.id !== deleting.id),
    );
    setDeleting(null);
  };

  return (
    <section className="w-full font-sans text-white">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search plans, billing, features ..."
            aria-label="Search subscriptions"
            className="w-full rounded-lg border border-neutral-800 bg-[#161616] py-2.5 pl-11 pr-4 text-[15px] outline-none placeholder:text-sm placeholder:text-neutral-500 focus:border-[#00E625]/50 focus:ring-2 focus:ring-[#00E625]/10"
          />
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="flex cursor-pointer items-center gap-2 self-end rounded-full bg-[#00E625] px-6 py-2.5 text-sm font-bold text-black hover:bg-[#00cc21] sm:self-auto"
        >
          <Plus className="h-[18px] w-[18px]" />
          Add Subscription
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#0c0c0c] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-800 bg-[#00EF011A] text-xs font-semibold">
                <th className="px-5 py-4 text-center">Plan Name</th>
                <th className="px-5 py-4 text-center">Price</th>
                <th className="px-5 py-4 text-center">Billing</th>
                <th className="px-5 py-4 text-center">Features</th>
                <th className="px-5 py-4 text-center">Active User</th>
                <th className="px-5 py-4 text-center">Status</th>
                <th className="px-5 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-700">
              {filtered.length ? (
                filtered.map((subscription) => (
                  <tr key={subscription.id} className="hover:bg-white/[0.025]">
                    <td className="px-5 py-5 text-center">
                      <button
                        type="button"
                        onClick={() => setViewing(subscription)}
                        className="cursor-pointer font-medium hover:text-[#00E625] hover:underline"
                      >
                        {subscription.name}
                      </button>
                    </td>
                    <td className="px-5 py-5 text-center">
                      ${subscription.price.toFixed(2)}
                    </td>
                    <td className="px-5 py-5 text-center">
                      {subscription.billingCycle}
                    </td>
                    <td className="px-5 py-3 text-center">
                      <ul className="space-y-1 leading-5">
                        {subscription.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-5 py-5 text-center">
                      {subscription.activeUsers.toLocaleString()}
                    </td>
                    <td className="px-5 py-5 text-center">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${subscription.status === "Active" ? "border-[#00E625] text-[#00E625]" : "border-neutral-500 text-neutral-400"}`}
                      >
                        {subscription.status}
                      </span>
                    </td>
                    <td className="px-5 py-5 text-center">
                      <div className="inline-flex gap-1">
                        <button
                          type="button"
                          onClick={() => setViewing(subscription)}
                          aria-label={`View ${subscription.name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-white/10"
                        >
                          <Eye className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditing(subscription)}
                          aria-label={`Edit ${subscription.name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-[#00E625]/10 hover:text-[#00E625]"
                        >
                          <Pencil className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(subscription)}
                          aria-label={`Delete ${subscription.name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-rose-500/10 hover:text-rose-500"
                        >
                          <Trash2 className="h-[18px] w-[18px]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 text-center text-neutral-400"
                  >
                    No subscriptions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <SubscriptionDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        title="Add New Subscription"
        description="Create a new subscription plan."
      >
        <AddSubscriptions
          onCancel={() => setAddOpen(false)}
          onSubmit={addSubscription}
        />
      </SubscriptionDialog>
      <SubscriptionDialog
        open={editing !== null}
        onOpenChange={(open) => !open && setEditing(null)}
        title="Edit Subscription"
        description="Update subscription details."
      >
        {editing && (
          <EditSubscription
            key={editing.id}
            subscription={editing}
            onCancel={() => setEditing(null)}
            onSubmit={editSubscription}
          />
        )}
      </SubscriptionDialog>
      <Dialog
        open={viewing !== null}
        onOpenChange={(open) => !open && setViewing(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Subscription Details</DialogTitle>
            <DialogDescription className="sr-only">
              View subscription details.
            </DialogDescription>
          </DialogHeader>
          {viewing && <ViewSubscription subscription={viewing} />}
        </DialogContent>
      </Dialog>
      <DeleteModal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={deleteSubscription}
        title="Delete Subscription"
        description={`Are you sure you want to delete ${deleting?.name || "this subscription"}? This action cannot be undone.`}
      />
    </section>
  );
}

function SubscriptionDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[92vh] overflow-y-auto border-neutral-700 bg-[#191919] p-5 text-white sm:max-w-xl"
      >
        <DialogHeader>
          <DialogTitle className="text-2xl">{title}</DialogTitle>
          <DialogDescription className="sr-only">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogClose
          className="absolute right-0 top-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-bl-xl bg-[#00E625] text-2xl text-black"
          aria-label={`Close ${title}`}
        >
          ×
        </DialogClose>
        {children}
      </DialogContent>
    </Dialog>
  );
}

export default SubscriptionsManagementList;
