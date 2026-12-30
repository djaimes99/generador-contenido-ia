// src/components/HistoryList.tsx
import type { GenerationRow } from "../lib/supabase";

type Props = {
  items: GenerationRow[];
  onSelect?: (content: string) => void;
};

export default function HistoryList({ items, onSelect }: Props) {
  if (!items || items.length === 0) {
    return <p className="text-gray-500">Todavía no hay contenido generado.</p>;
  }

  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold">Historial</h2>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            onClick={() => onSelect?.(item.content)}
            className="border rounded p-3 cursor-pointer hover:bg-gray-50"
          >
            <div className="flex justify-between text-xs text-gray-500">
              <span>
                {item.type} · {item.tone}
              </span>
              <span>{new Date(item.created_at).toLocaleString()}</span>
            </div>
            <p className="font-medium truncate">{item.prompt}</p>
            <p className="text-sm text-gray-700 line-clamp-2">{item.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
