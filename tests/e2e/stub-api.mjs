// A tiny in-memory stand-in for the .NET API, only for browser tests.
import { createServer } from "node:http";

const PASSWORD = "password123";
const category = { id: "00000000-0000-0000-0000-000000000001", name: "Audio", slug: "audio", parentCategoryId: null, isActive: true };
const product = {
  id: "00000000-0000-0000-0000-000000000100",
  name: "Test Speaker",
  slug: "test-speaker",
  sku: "SPK-1",
  description: "A small speaker.",
  price: 300,
  stockQuantity: 5,
  isActive: true,
  categoryId: category.id,
  categoryName: category.name,
  images: [],
};
const users = { "customer@test.dev": "Customer", "admin@test.dev": "Admin" };

let carts = {};
let addresses = {};
let orders = {};

function paged(items) {
  return { items, page: 1, pageSize: 50, totalCount: items.length, totalPages: items.length ? 1 : 0 };
}

function cartView(email) {
  const quantity = carts[email] ?? 0;
  const lineTotal = quantity * product.price;
  const items = quantity
    ? [{ productId: product.id, productName: product.name, slug: product.slug, imageUrl: null, unitPrice: product.price, quantity, lineTotal, isAvailable: true }]
    : [];
  return { items, subTotal: lineTotal };
}

function handle(method, url, email, body) {
  const path = url.pathname;

  if (path === "/api/categories") return [200, [category]];
  if (path === "/api/products") {
    const search = url.searchParams.get("search")?.toLowerCase() ?? "";
    return [200, paged(product.name.toLowerCase().includes(search) ? [product] : [])];
  }
  if (path === `/api/products/slug/${product.slug}`) return [200, product];
  if (path.startsWith("/api/products/slug/")) return [404, { title: "Not found." }];

  if (path === "/api/auth/login") {
    if (!users[body.email] || body.password !== PASSWORD) return [401, { title: "Invalid email or password." }];
    // Every sign-in starts with empty data, so tests do not depend on each other.
    delete carts[body.email];
    delete addresses[body.email];
    delete orders[body.email];
    const accessTokenExpiresAt = new Date(Date.now() + 900_000).toISOString();
    return [200, { accessToken: body.email, refreshToken: body.email, accessTokenExpiresAt }];
  }
  if (path === "/api/auth/logout") return [204];

  if (!users[email]) return [401];
  if (path === "/api/auth/me") return [200, { id: email, email, role: users[email] }];
  if (path.startsWith("/api/admin/")) return users[email] === "Admin" ? [200, paged([])] : [403];

  if (path === "/api/cart") return [200, cartView(email)];
  if (path === "/api/cart/items") {
    carts[email] = (carts[email] ?? 0) + body.quantity;
    return [200, cartView(email)];
  }
  if (path === "/api/cart/quote") {
    const { subTotal } = cartView(email);
    const shippingFee = subTotal === 0 || subTotal >= 500 ? 0 : 50;
    return [200, { subTotal, shippingFee, totalAmount: subTotal + shippingFee, freeShippingThreshold: 500 }];
  }
  if (path === "/api/addresses") {
    if (method === "GET") return [200, addresses[email] ?? []];
    const address = { ...body, id: "00000000-0000-0000-0000-000000000500", isDefault: true };
    addresses[email] = [address];
    return [201, address];
  }
  if (path === "/api/orders" && method === "POST") {
    const { items, subTotal } = cartView(email);
    const now = new Date().toISOString();
    const order = {
      id: "00000000-0000-0000-0000-000000000900",
      orderNumber: `ORD-${(orders[email]?.length ?? 0) + 1}`,
      status: "Pending",
      subTotal,
      shippingFee: 50,
      totalAmount: subTotal + 50,
      paymentMethod: "CashOnDelivery",
      paymentStatus: "Pending",
      shippingAddress: addresses[email][0],
      items,
      history: [{ status: "Pending", note: null, changedAt: now }],
      createdAt: now,
    };
    orders[email] = [...(orders[email] ?? []), order];
    delete carts[email];
    return [201, order];
  }
  if (path === "/api/orders") return [200, paged((orders[email] ?? []).map((o) => ({ ...o, itemCount: o.items.length })))];
  if (path.startsWith("/api/orders/")) {
    const order = orders[email]?.find((o) => path.endsWith(o.id));
    return order ? [200, order] : [404, { title: "Order not found." }];
  }
  return [404, { title: "Not found." }];
}

createServer((request, response) => {
  let raw = "";
  request.on("data", (chunk) => (raw += chunk));
  request.on("end", () => {
    const email = request.headers.authorization?.replace("Bearer ", "");
    const [status, data] = handle(request.method, new URL(request.url, "http://stub"), email, raw ? JSON.parse(raw) : {});
    const send = () => {
      response.writeHead(status, data ? { "Content-Type": "application/json" } : {});
      response.end(data ? JSON.stringify(data) : undefined);
    };
    // A price filter is answered slowly, to test a list that arrives late.
    setTimeout(send, request.url.includes("maxPrice") ? 1500 : 0);
  });
}).listen(5055);