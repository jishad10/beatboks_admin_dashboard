export type SubscriptionStatus = "Active" | "Inactive";

export interface Subscription {
  id: number;
  name: string;
  price: number;
  billingCycle: string;
  features: string[];
  activeUsers: number;
  status: SubscriptionStatus;
}

export type SubscriptionFormValues = Pick<
  Subscription,
  "name" | "price" | "billingCycle" | "features" | "status"
>;

export const billingCycleOptions = ["Basic", "Monthly", "Yearly"];
