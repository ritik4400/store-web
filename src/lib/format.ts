const dateTime = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });

export const formatPrice = (amount: number) => currency.format(amount);
export const formatDate = (iso: string) => date.format(new Date(iso));

export const formatDateTime = (iso: string) => dateTime.format(new Date(iso));