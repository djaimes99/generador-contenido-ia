// api/index.ts
import { Hono } from "hono";
import { cors } from "hono/cors";
import { createClient } from "@supabase/supabase-js";

const app = new Hono();
app.use("*", cors());

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!,
);

// Guardar el contenido ya generado (lo genera el navegador)
app.post("/api/save", async (c) => {
  const { prompt, type, tone, userId, content } = await c.req.json<{
    prompt: string;
    type: string;
    tone: string;
    userId: string;
    content: string;
  }>();

  if (!prompt || !userId || !content) {
    return c.json({ error: "Faltan prompt, userId o content" }, 400);
  }

  try {
    const { data, error } = await supabase
      .from("generations")
      .insert({ user_id: userId, prompt, type, tone, content })
      .select()
      .single();

    if (error) return c.json({ error: error.message }, 500);
    return c.json({ content, id: data.id });
  } catch (err: any) {
    console.error("Error guardando:", err);
    return c.json({ error: err?.message || "Error guardando contenido" }, 500);
  }
});

// Historial del usuario
app.get("/api/history", async (c) => {
  const userId = c.req.query("userId");
  if (!userId) return c.json({ history: [] });

  const { data, error } = await supabase
    .from("generations")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) return c.json({ error: error.message }, 500);
  return c.json({ history: data ?? [] });
});

export default app;