import { carts, products } from "./_lib/data.js";
import { handleOptions, sendJson } from "./_lib/http.js";

function buildCartSummary(cart) {
  const items = cart.products
    .map((lineItem) => {
      const product = products.find((candidate) => candidate.id === lineItem.productId);
      if (!product) {
        return null;
      }

      return {
        id: product.id,
        title: product.title,
        image: product.image,
        price: product.price,
        quantity: lineItem.quantity,
      };
    })
    .filter(Boolean);

  const subtotal = Number(
    items
      .reduce((sum, item) => sum + item.price * item.quantity, 0)
      .toFixed(2),
  );
  const tax = Number((subtotal * 0.085).toFixed(2));
  const shipping = subtotal >= 100 ? 0 : 7.99;
  const total = Number((subtotal + tax + shipping).toFixed(2));

  return {
    cartId: cart.id,
    userId: cart.userId,
    date: cart.date,
    items,
    subtotal,
    tax,
    shipping,
    total,
  };
}

export default function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });

  if (req.query.id) {
    const id = Number(req.query.id);
    const cart = carts.find((item) => item.id === id);
    if (!cart) return sendJson(res, 404, { error: "Cart not found" });
    if (req.query.summary) {
      return sendJson(res, 200, buildCartSummary(cart));
    }
    return sendJson(res, 200, cart);
  }

  return sendJson(res, 200, carts);
}
