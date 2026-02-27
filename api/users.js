import { users } from "./_lib/data.js";
import { handleOptions, sendJson } from "./_lib/http.js";

export default function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });

  if (req.query.id) {
    const id = Number(req.query.id);
    const user = users.find((item) => item.id === id);
    if (!user) return sendJson(res, 404, { error: "User not found" });
    return sendJson(res, 200, user);
  }

  return sendJson(res, 200, users);
}
