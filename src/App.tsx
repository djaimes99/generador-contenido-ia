// src/App.tsx
import { useState, useEffect } from "react";
import GeneratorForm from "./components/GeneratorForm";
import ResultEditor from "./components/ResultEditor";
import HistoryList from "./components/HistoryList";
import { supabase, type GenerationRow } from "./lib/supabase";

const GEMINI_KEY = import.meta.env.VITE_GEMINI_API_KEY as string;
const WORKER_URL = "https://gemini-proxy.deivie92.workers.dev";

function buildPrompt(type: string, tone: string): string {
  const prompts: Record<string, string> = {
    product: `Escribe una descripción de producto persuasiva. Tono: ${tone}. Incluye beneficios, características y un CTA sutil.`,
    linkedin: `Escribe un post de LinkedIn engaging. Tono: ${tone}. Máximo 200 palabras. Incluye hook, desarrollo y cierre con pregunta.`,
    email: `Escribe un email profesional. Tono: ${tone}. Asunto + cuerpo. Máximo 150 palabras.`,
  };
  return prompts[type] || prompts.product;
}

export default function App() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<GenerationRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  const userId = localStorage.getItem("userId") || crypto.randomUUID();
  localStorage.setItem("userId", userId);

  const generate = async (prompt: string, type: string, tone: string) => {
    setLoading(true);
    setError(null);
    setResult("");

    try {
      // 1) Generar con Gemini a través del Worker (desde el navegador)
      const systemPrompt = buildPrompt(type, tone);
      const resGemini = await fetch(
        `${WORKER_URL}/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${GEMINI_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              { parts: [{ text: `${systemPrompt}\n\n${prompt}` }] },
            ],
          }),
        }
      );

      const geminiData = await resGemini.json();

      if (!resGemini.ok) {
        const msg =
          geminiData?.error?.message || `Error HTTP ${resGemini.status}`;
        throw new Error(msg);
      }

      const text = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error("Respuesta vacía de Gemini");

      setResult(text);

      // 2) Guardar directamente en Supabase (desde el navegador)
      const { error: insertError } = await supabase
        .from("generations")
        .insert({ user_id: userId, prompt, type, tone, content: text });

      if (insertError) {
        console.warn("No se pudo guardar en Supabase:", insertError.message);
      } else {
        await loadHistory();
      }
    } catch (e: any) {
      setError(e?.message || "Error generando contenido");
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = async () => {
    const { data, error } = await supabase
      .from("generations")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      console.warn("Error cargando historial:", error.message);
      return;
    }
    setHistory((data as GenerationRow[]) ?? []);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Generador de Contenido IA</h1>
      <GeneratorForm onGenerate={generate} loading={loading} />
      {error && (
        <p className="text-red-600 border border-red-300 rounded p-2">
          {error}
        </p>
      )}
      {result && <ResultEditor content={result} onChange={setResult} />}
      <HistoryList items={history} onSelect={setResult} />
    </div>
  );
}