export type Address = {
  id: string;
  fullName: string;
  phoneNumber: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
};

export const MAX_ADDRESSES = 10;