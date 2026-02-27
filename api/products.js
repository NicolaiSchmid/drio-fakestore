import { categories, products } from "./_lib/data.js";
import { handleOptions, sendJson } from "./_lib/http.js";

export default function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });

  if (req.query.categories) {
    return sendJson(res, 200, categories);
  }

  if (req.query.id) {
    const id = Number(req.query.id);
    const product = products.find((item) => item.id === id);
    if (!product) return sendJson(res, 404, { error: "Product not found" });
    return sendJson(res, 200, product);
  }

  let result = products;
  if (req.query.category) {
    result = result.filter((item) => item.category === req.query.category);
  }
  if (req.query.limit) {
    const limit = Number(req.query.limit);
    if (!Number.isNaN(limit) && limit > 0) {
      result = result.slice(0, limit);
    }
  }

  return sendJson(res, 200, result);
}
