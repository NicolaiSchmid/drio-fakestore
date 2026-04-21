# drio-fakestore

Static FakeStore-compatible API for reliable demos and MCP testing.

This project hardcodes a snapshot of the real FakeStore data and serves it
through Vercel Serverless Functions, so responses stay stable and do not get
blocked by upstream bot protection.

## Endpoints

- `GET /products`
- `GET /products?limit=10`
- `GET /products/search?q=shirt`
- `GET /products/search?q=shirt&category=men's clothing&limit=3`
- `GET /products/:id`
- `GET /products/categories`
- `GET /products/category/:category`
- `GET /carts`
- `GET /carts/:id`
- `GET /carts/:id/summary`
- `GET /orders/:id/tracking`
- `GET /users`
- `GET /users/:id`
- `POST /auth/login`

## Login

`POST /auth/login` expects JSON:

```json
{
  "username": "johnd",
  "password": "m38rmF$"
}
```

Returns:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fakeStore.static.signature"
}
```

## Local dev

```bash
pnpm install
pnpm dev
```

## Deploy

Deploy as a normal Vercel project. `vercel.json` rewrites keep FakeStore-style
paths (for example `/products/1`) while routing internally to serverless API
files.

## Search behavior

`GET /products/search` performs a basic case-insensitive substring search across:

- product title
- product description
- product category

Supported query params:

- `q` or `query`
- optional `category`
- optional `limit`

## Post-purchase endpoints

`GET /carts/:id/summary` returns a widget-ready cart payload with:

- `items` enriched with product title, image, price, and quantity
- `subtotal`
- `tax`
- `shipping`
- `total`

`GET /orders/:id/tracking` returns a widget-ready tracking payload with:

- `orderId`
- `carrier`
- `tracking`
- `steps` for a delivery timeline
