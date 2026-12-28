export type CurrentUser = {
  id: string;
  email: string;
  role: "Customer" | "Admin";
};