import { categories, products } from "./_lib/data.js";
import { handleOptions, sendJson } from "./_lib/http.js";

function normalizeSearchText(value) {
  return value.trim().toLowerCase();
}

function applyCategoryFilter(items, category) {
  if (!category) {
    return items;
  }

  const normalizedCategory = normalizeSearchText(category);
  return items.filter(
    (item) => normalizeSearchText(item.category) === normalizedCategory,
  );
}

function applySearchFilter(items, query) {
  if (!query) {
    return items;
  }

  const normalizedQuery = normalizeSearchText(query);
  return items.filter((item) => {
    const haystack = [
      item.title,
      item.description,
      item.category,
    ].join(" ").toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

function applyLimit(items, limitValue) {
  if (!limitValue) {
    return items;
  }

  const limit = Number(limitValue);
  if (Number.isNaN(limit) || limit <= 0) {
    return items;
  }

  return items.slice(0, limit);
}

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

  const searchQuery =
    typeof req.query.q === "string"
      ? req.query.q
      : typeof req.query.query === "string"
        ? req.query.query
        : "";

  let result = applyCategoryFilter(products, req.query.category);

  if (req.query.search || searchQuery) {
    result = applySearchFilter(result, searchQuery);
  }

  result = applyLimit(result, req.query.limit);

  return sendJson(res, 200, result);
}
