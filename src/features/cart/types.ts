export type CartItem = {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  isAvailable: boolean;
  // From the proposed backend change. Optional so the cart still works without it.
  slug?: string;
  imageUrl?: string | null;
};

export type Cart = { items: CartItem[]; subTotal: number };

export const MAX_PER_PRODUCT = 10;