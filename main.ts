import { Hono } from "jsr:@hono/hono";

const app = new Hono();

app.get("/", (c) => c.text("Hello Hono!"));

const port = Number(Deno.env.get("PORT") ?? 8002);
console.log(`Server running on http://localhost:${port}`);

Deno.serve({ port }, app.fetch);
