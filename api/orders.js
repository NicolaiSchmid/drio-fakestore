import { carts } from "./_lib/data.js";
import { handleOptions, sendJson } from "./_lib/http.js";

function formatDateLabel(value) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function addDays(value, days) {
  const next = new Date(value);
  next.setDate(next.getDate() + days);
  return next;
}

function buildTrackingRecord(orderId) {
  const digits = String(orderId).replace(/\D/g, "");
  const numericOrderId = Number(digits || 1);
  const cart = carts.find((item) => item.id === numericOrderId) || carts[0];
  const baseDate = new Date(cart.date);

  return {
    orderId: String(orderId),
    carrier: numericOrderId % 2 === 0 ? "UPS" : "FedEx",
    tracking: `TRK-${String(orderId).padStart(8, "0")}`,
    steps: [
      { label: "Ordered", done: true, date: formatDateLabel(baseDate) },
      {
        label: "Packed",
        done: true,
        date: formatDateLabel(addDays(baseDate, 1)),
      },
      {
        label: "Shipped",
        done: true,
        date: formatDateLabel(addDays(baseDate, 2)),
      },
      {
        label: "Out for delivery",
        done: false,
        date: formatDateLabel(addDays(baseDate, 3)),
      },
      { label: "Delivered", done: false },
    ],
  };
}

export default function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });

  if (!req.query.id) {
    return sendJson(res, 400, { error: "Order id is required" });
  }

  if (!req.query.tracking) {
    return sendJson(res, 400, { error: "Unsupported order operation" });
  }

  return sendJson(res, 200, buildTrackingRecord(req.query.id));
}
