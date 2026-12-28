import type { Address } from "../types";

/** Also used for the address snapshot on an order. */
export function AddressLines({ address }: { address: Omit<Address, "id" | "isDefault"> }) {
  return (
    <address className="text-sm not-italic">
      <strong className="block">{address.fullName}</strong>
      <span className="block">{[address.line1, address.line2].filter(Boolean).join(", ")}</span>
      <span className="block">{address.city}, {address.state} {address.postalCode}, {address.country}</span>
      <span className="block text-muted">{address.phoneNumber}</span>
    </address>
  );
}