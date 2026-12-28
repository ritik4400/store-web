export type Category = {
  id: string;
  name: string;
  slug: string;
  parentCategoryId: string | null;
  isActive: boolean;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string | null;
  price: number;
  stockQuantity: number;
  isActive: boolean;
  categoryId: string;
  categoryName: string;
  images: { id: string; url: string; displayOrder: number }[];
};

export type PagedResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};