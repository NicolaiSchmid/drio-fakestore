import { token, users } from "../_lib/data.js";
import { handleOptions, sendJson } from "../_lib/http.js";

export default function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed" });

  const { username, password } = req.body || {};
  const user = users.find((item) => item.username === username && item.password === password);

  if (!user) {
    return sendJson(res, 401, { error: "Invalid credentials" });
  }

  return sendJson(res, 200, { token });
}
