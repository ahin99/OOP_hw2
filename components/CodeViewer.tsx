import { Code2, FileCode2 } from "lucide-react";
import type { CodeViewState } from "@/lib/types";

type CodeViewerProps = {
  view: CodeViewState;
};

export default function CodeViewer({ view }: CodeViewerProps) {
  return (
    <aside className="flex min-h-[720px] flex-col bg-stone-950 text-stone-100">
      <div className="flex items-center gap-3 border-b border-stone-800 px-5 py-4">
        <Code2 size={20} aria-hidden="true" />
        <h2 className="text-lg font-semibold tracking-normal">Code Viewer</h2>
      </div>

      <div className="flex border-b border-stone-800 bg-stone-900 px-4 pt-3">
        <div className="flex items-center gap-2 rounded-t-md bg-stone-950 px-3 py-2 text-sm">
          <FileCode2 size={15} aria-hidden="true" />
          {view.className ? `${view.className}.py` : "waiting.py"}
        </div>
      </div>

      <div className="thin-scrollbar flex-1 overflow-y-auto p-5">
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Meta label="class" value={view.className ?? "-"} />
            <Meta label="method" value={view.methodName ?? "-"} />
          </div>

          <pre className="min-h-72 overflow-x-auto rounded-md border border-stone-800 bg-[#111827] p-4 text-sm leading-6 text-stone-100">
            <code>{view.code || "# 버튼을 누르면 실행된 Python 코드가 여기에 표시됩니다."}</code>
          </pre>

          <section className="rounded-md border border-stone-800 bg-stone-900 p-4">
            <h3 className="mb-2 text-sm font-semibold text-stone-300">Execution Flow</h3>
            {view.flow.length ? (
              <ol className="space-y-2">
                {view.flow.map((step, index) => (
                  <li key={`${step}-${index}`} className="flex items-center gap-2 text-sm">
                    <span className="flex h-6 w-6 items-center justify-center rounded bg-teal-700 text-xs font-bold">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-stone-500">-</p>
            )}
          </section>

          <section className="rounded-md border border-stone-800 bg-stone-900 p-4">
            <h3 className="mb-2 text-sm font-semibold text-stone-300">Result</h3>
            <p className="break-words text-sm leading-6 text-stone-100">{view.result || "-"}</p>
          </section>
        </div>
      </div>
    </aside>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-stone-800 bg-stone-900 px-3 py-2">
      <dt className="text-xs uppercase text-stone-500">{label}</dt>
      <dd className="mt-1 break-words text-sm font-semibold">{value}</dd>
    </div>
  );
}
