// src/components/ResultEditor.tsx
import { CopyTextToClipboard, ExportAsPdf } from "@siamf/react-export";

export default function ResultEditor({ content, onChange }: any) {
  return (
    <div className="space-y-2">
      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded p-3 h-48 font-mono text-sm"
      />
      <div className="flex gap-2">
        <CopyTextToClipboard text={content}>
          {({ onClick, isCopied }) => (
            <button onClick={onClick} className="border px-3 py-1 rounded">
              {isCopied ? "Copiado" : "Copiar"}
            </button>
          )}
        </CopyTextToClipboard>
        <ExportAsPdf
          data={[{ content }]}
          headers={["Contenido"]}
          title="Contenido generado"
        >
          {(props) => (
            <button {...props} className="border px-3 py-1 rounded">
              Exportar PDF
            </button>
          )}
        </ExportAsPdf>
      </div>
    </div>
  );
}
