export function withCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

export function sendJson(res, status, data) {
  withCors(res);
  res.status(status).json(data);
}

export function handleOptions(req, res) {
  if (req.method === "OPTIONS") {
    withCors(res);
    res.status(204).end();
    return true;
  }
  return false;
}
