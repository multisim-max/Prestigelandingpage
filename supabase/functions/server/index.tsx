import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-c78aa7de/health", (c) => {
  return c.json({ status: "ok" });
});

// POST endpoint to save lead data
app.post("/make-server-c78aa7de/leads", async (c) => {
  try {
    const body = await c.req.json();
    const { nome, telefone, email } = body;

    // Validate required fields
    if (!nome || !telefone || !email) {
      return c.json({ error: "Campos obrigatórios: nome, telefone, email" }, 400);
    }

    // Create a unique key for this lead using timestamp
    const timestamp = new Date().toISOString();
    const key = `lead_prestige_${Date.now()}`;
    
    // Store lead data in KV store
    const leadData = {
      nome,
      telefone,
      email,
      created_at: timestamp
    };

    await kv.set(key, leadData);

    console.log(`Lead saved successfully: ${key}`, leadData);

    return c.json({ 
      success: true, 
      message: "Lead cadastrado com sucesso",
      data: leadData 
    }, 201);

  } catch (error) {
    console.error("Error saving lead:", error);
    return c.json({ 
      error: "Erro ao salvar lead", 
      details: error.message 
    }, 500);
  }
});

Deno.serve(app.fetch);