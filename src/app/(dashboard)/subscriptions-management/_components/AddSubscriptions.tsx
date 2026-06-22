"use client";

import React, { FormEvent, useState } from "react";
import { billingCycleOptions, type SubscriptionFormValues } from "./types";

interface AddSubscriptionsProps {
  onCancel: () => void;
  onSubmit: (values: SubscriptionFormValues) => void;
}

function AddSubscriptions({ onCancel, onSubmit }: AddSubscriptionsProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [features, setFeatures] = useState("");
  const [billingCycle, setBillingCycle] = useState("Basic");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({
      name: name.trim(),
      price: Number(price),
      features: features.split(/\n|,/).map((item) => item.trim()).filter(Boolean),
      billingCycle,
      status: "Active",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-white">
      <div className="space-y-2">
        <label htmlFor="add-subscription-name" className="text-sm font-medium">Subscription Name</label>
        <input id="add-subscription-name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter subscription name" className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none placeholder:text-neutral-500 focus:border-[#00E625]/60 focus:ring-2 focus:ring-[#00E625]/10" />
      </div>
      <div className="space-y-2">
        <label htmlFor="add-subscription-price" className="text-sm font-medium">Price</label>
        <input id="add-subscription-price" type="number" min="0" step="0.01" required value={price} onChange={(event) => setPrice(event.target.value)} placeholder="e.g. $0.00" className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none placeholder:text-neutral-500 focus:border-[#00E625]/60 focus:ring-2 focus:ring-[#00E625]/10" />
      </div>
      <div className="space-y-2">
        <label htmlFor="add-subscription-features" className="text-sm font-medium">Features</label>
        <textarea id="add-subscription-features" required rows={3} value={features} onChange={(event) => setFeatures(event.target.value)} placeholder="Enter features separated by commas or new lines" className="w-full resize-none rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none placeholder:text-neutral-500 focus:border-[#00E625]/60 focus:ring-2 focus:ring-[#00E625]/10" />
      </div>
      <div className="space-y-2">
        <label htmlFor="add-subscription-cycle" className="text-sm font-medium">Billing Cycle</label>
        <select id="add-subscription-cycle" value={billingCycle} onChange={(event) => setBillingCycle(event.target.value)} className="w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm text-neutral-200 outline-none focus:border-[#00E625]/60">
          {billingCycleOptions.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3 pt-1">
        <button type="button" onClick={onCancel} className="cursor-pointer rounded-full bg-neutral-600 px-5 py-3 text-sm font-medium hover:bg-neutral-500">Discard</button>
        <button type="submit" className="cursor-pointer rounded-full bg-[#00E625] px-5 py-3 text-sm font-bold text-black hover:bg-[#00cc21]">Save</button>
      </div>
    </form>
  );
}

export default AddSubscriptions;
