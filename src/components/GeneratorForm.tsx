// src/components/GeneratorForm.tsx
import { useState } from "react";

export default function GeneratorForm({ onGenerate, loading }: any) {
  const [prompt, setPrompt] = useState("");
  const [type, setType] = useState("product");
  const [tone, setTone] = useState("profesional");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onGenerate(prompt, type, tone);
      }}
      className="space-y-4 border rounded-lg p-4"
    >
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe lo que necesitas..."
        className="w-full border rounded p-2 h-24"
        required
      />
      <div className="flex gap-4">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border rounded p-2"
        >
          <option value="product">Descripción de producto</option>
          <option value="linkedin">Post de LinkedIn</option>
          <option value="email">Email</option>
        </select>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="border rounded p-2"
        >
          <option value="profesional">Profesional</option>
          <option value="casual">Casual</option>
          <option value="persuasivo">Persuasivo</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? "Generando..." : "Generar"}
      </button>
    </form>
  );
}
