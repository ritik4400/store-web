import { apiClient } from "@/lib/api/client";

export type Quote = {
  subTotal: number;
  shippingFee: number;
  totalAmount: number;
  freeShippingThreshold: number;
};

// Needs the backend endpoint GET /api/cart/quote.
export const getQuote = () => apiClient<Quote>("/api/backend/cart/quote");