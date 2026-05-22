import { Code2, FileCode2 } from "lucide-react";
import type { CodeViewState } from "@/lib/types";

type CodeViewerProps = {
  view: CodeViewState;
};

export default function CodeViewer({ view }: CodeViewerProps) {
  const overridingRows = getOverridingRows(view);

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

          <pre className="min-h-72 overflow-x-auto rounded-md border border-stone-800 bg-[#1e1e1e] p-4 font-mono text-sm leading-6 text-[#d4d4d4]">
            <code>
              <PythonCode code={view.code || "# 버튼을 누르면 실행된 Python 코드가 여기에 표시됩니다."} />
            </code>
          </pre>

          <section className="rounded-md border border-stone-800 bg-stone-900 p-4">
            <h3 className="mb-2 text-sm font-semibold text-stone-300">Overriding</h3>
            {overridingRows.length ? (
              <div className="space-y-2">
                {overridingRows.map((row) => (
                  <div key={row.title} className="rounded border border-stone-800 bg-stone-950 px-3 py-2">
                    <p className="font-mono text-sm text-[#4ec9b0]">{row.title}</p>
                    <p className="mt-1 text-sm leading-5 text-stone-300">{row.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-stone-500">-</p>
            )}
          </section>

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
            <p className="whitespace-pre-line break-words text-sm leading-6 text-stone-100">{view.result || "-"}</p>
          </section>
        </div>
      </div>
    </aside>
  );
}

function getOverridingRows(view: CodeViewState) {
  if (!view.className || view.className === "Character") {
    return [];
  }

  if (view.methodName === "__init__()") {
    return [
      {
        title: `${view.className}.__init__() -> Character.__init__()`,
        description: "자식 클래스의 생성자가 부모 클래스의 생성자를 오버라이딩하고, super().__init__()으로 공통 필드를 초기화합니다.",
      },
    ];
  }

  if (view.methodName === "attack()") {
    const usesParentAttack = view.flow.includes("Character.attack(item)");

    return [
      {
        title: `${view.className}.attack(item) -> Character.attack(item)`,
        description: usesParentAttack
          ? "자식 클래스의 attack(item)이 부모 메서드를 오버라이딩하며, 특수 아이템이 아닐 때 Character.attack(item)을 호출합니다."
          : "자식 클래스의 attack(item)이 부모 메서드를 오버라이딩하며, 전용 아이템 조건에서는 자식 클래스의 공격 로직을 실행합니다.",
      },
    ];
  }

  return [];
}

function PythonCode({ code }: { code: string }) {
  return code.split("\n").map((line, lineIndex) => (
    <span key={`${line}-${lineIndex}`} className="block min-h-6">
      <span className="select-none pr-4 text-right text-[#858585]">{String(lineIndex + 1).padStart(2, " ")}</span>
      {highlightPythonLine(line).map((token, tokenIndex) => (
        <span key={`${token.text}-${tokenIndex}`} className={token.className}>
          {token.text}
        </span>
      ))}
    </span>
  ));
}

function highlightPythonLine(line: string) {
  const tokens: Array<{ text: string; className: string }> = [];
  const tokenPattern =
    /(#.*$|f?["'][^"']*["']|\b(?:class|def|if|else|return|super|self|None|True|False|print)\b|\b\d+\b|__[A-Za-z_]\w*|[A-Za-z_]\w*)/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenPattern.exec(line)) !== null) {
    if (match.index > cursor) {
      tokens.push({ text: line.slice(cursor, match.index), className: "" });
    }

    const text = match[0];
    tokens.push({ text, className: getPythonTokenClass(text) });
    cursor = match.index + text.length;

    if (text.startsWith("#")) {
      break;
    }
  }

  if (cursor < line.length) {
    tokens.push({ text: line.slice(cursor), className: "" });
  }

  return tokens;
}

function getPythonTokenClass(token: string) {
  if (token.startsWith("#")) {
    return "text-[#6a9955]";
  }

  if (token.startsWith('"') || token.startsWith("'") || token.startsWith("f\"") || token.startsWith("f'")) {
    return "text-[#ce9178]";
  }

  if (/^\d+$/.test(token)) {
    return "text-[#b5cea8]";
  }

  if (["class", "def", "if", "else", "return"].includes(token)) {
    return "text-[#569cd6]";
  }

  if (["super", "print"].includes(token)) {
    return "text-[#dcdcaa]";
  }

  if (["self", "None", "True", "False"].includes(token)) {
    return "text-[#9cdcfe]";
  }

  if (token.startsWith("__")) {
    return "text-[#9cdcfe]";
  }

  return "text-[#d4d4d4]";
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-stone-800 bg-stone-900 px-3 py-2">
      <dt className="text-xs uppercase text-stone-500">{label}</dt>
      <dd className="mt-1 break-words text-sm font-semibold">{value}</dd>
    </div>
  );
}
