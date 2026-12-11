export const stages = ["Received", "Packing", "Shipped", "Delivered"];
export type MemberView = {
  name: string;
  login: string;
  role: "admin" | "customer";
  temporary_until: number | null;
};
export type Delivery = {
  reference: string;
  total_rupees: number;
  status: string;
  created_at: string;
  carrier: string;
  tracking: string;
};
export type AdminOrder = Delivery & {
  customer: Record<string, string>;
  items: {
    id: string;
    name: string;
    qty: number;
    price: number;
    gift: boolean;
  }[];
  version: number;
};
