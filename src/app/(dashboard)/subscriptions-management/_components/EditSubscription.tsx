"use client";

import React, { FormEvent, useState } from "react";
import { billingCycleOptions, type Subscription, type SubscriptionFormValues, type SubscriptionStatus } from "./types";

interface EditSubscriptionProps {
  subscription: Subscription;
  onCancel: () => void;
  onSubmit: (values: SubscriptionFormValues) => void;
}

function EditSubscription({ subscription, onCancel, onSubmit }: EditSubscriptionProps) {
  const [name, setName] = useState(subscription.name);
  const [price, setPrice] = useState(String(subscription.price));
  const [features, setFeatures] = useState(subscription.features.join("\n"));
  const [billingCycle, setBillingCycle] = useState(subscription.billingCycle);
  const [status, setStatus] = useState<SubscriptionStatus>(subscription.status);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({ name: name.trim(), price: Number(price), billingCycle, status, features: features.split(/\n|,/).map((item) => item.trim()).filter(Boolean) });
  };

  const inputClass = "w-full rounded-md border border-neutral-700 bg-[#292929] px-4 py-3 text-sm outline-none focus:border-[#00E625]/60 focus:ring-2 focus:ring-[#00E625]/10";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-white">
      <div className="space-y-2"><label htmlFor="edit-subscription-name" className="text-sm font-medium">Subscription Name</label><input id="edit-subscription-name" required value={name} onChange={(event) => setName(event.target.value)} className={inputClass} /></div>
      <div className="space-y-2"><label htmlFor="edit-subscription-price" className="text-sm font-medium">Price</label><input id="edit-subscription-price" type="number" min="0" step="0.01" required value={price} onChange={(event) => setPrice(event.target.value)} className={inputClass} /></div>
      <div className="space-y-2"><label htmlFor="edit-subscription-features" className="text-sm font-medium">Features</label><textarea id="edit-subscription-features" required rows={3} value={features} onChange={(event) => setFeatures(event.target.value)} className={`${inputClass} resize-none`} /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2"><label htmlFor="edit-subscription-cycle" className="text-sm font-medium">Billing Cycle</label><select id="edit-subscription-cycle" value={billingCycle} onChange={(event) => setBillingCycle(event.target.value)} className={inputClass}>{billingCycleOptions.map((option) => <option key={option}>{option}</option>)}</select></div>
        <div className="space-y-2"><label htmlFor="edit-subscription-status" className="text-sm font-medium">Status</label><select id="edit-subscription-status" value={status} onChange={(event) => setStatus(event.target.value as SubscriptionStatus)} className={inputClass}><option>Active</option><option>Inactive</option></select></div>
      </div>
      <div className="grid grid-cols-2 gap-3 pt-1"><button type="button" onClick={onCancel} className="cursor-pointer rounded-full bg-neutral-600 px-5 py-3 text-sm font-medium hover:bg-neutral-500">Discard</button><button type="submit" className="cursor-pointer rounded-full bg-[#00E625] px-5 py-3 text-sm font-bold text-black hover:bg-[#00cc21]">Update</button></div>
    </form>
  );
}

export default EditSubscription;
