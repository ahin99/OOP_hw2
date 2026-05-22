import { GitBranch, Plus } from "lucide-react";
import { classDefaults, classOrder, getDormStyle } from "@/lib/characterRules";
import type { CharacterClass } from "@/lib/types";

type InheritancePanelProps = {
  onCreate: (className: CharacterClass) => void;
};

export default function InheritancePanel({ onCreate }: InheritancePanelProps) {
  const children = classOrder.filter((className) => className !== "Character");

  return (
    <aside className="flex min-h-[720px] flex-col bg-white">
      <div className="flex items-center gap-3 border-b border-stone-300 px-5 py-4">
        <GitBranch size={20} aria-hidden="true" />
        <h1 className="text-lg font-semibold tracking-normal">Class Structure</h1>
      </div>
      <div className="thin-scrollbar flex-1 overflow-y-auto px-4 py-5">
        <ClassNode classNameValue="Character" onCreate={onCreate} />
        <div className="mx-auto h-9 w-px bg-stone-500" aria-hidden="true" />
        <div className="mx-auto mb-3 h-px w-[88%] bg-stone-500" aria-hidden="true" />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
          {children.map((className) => (
            <ClassNode key={className} classNameValue={className} onCreate={onCreate} compact />
          ))}
        </div>
      </div>
    </aside>
  );
}

type ClassNodeProps = {
  classNameValue: CharacterClass;
  compact?: boolean;
  onCreate: (className: CharacterClass) => void;
};

function ClassNode({ classNameValue, compact = false, onCreate }: ClassNodeProps) {
  const defaults = classDefaults[classNameValue];
  const style = getDormStyle(defaults.dorm ?? "");
  const fields =
    classNameValue === "Character"
      ? ["- __name: String", "- __dorm: String", "- __level: int", "- __power: int"]
      : [];
  const behaviors =
    classNameValue === "Character"
      ? ["+ name()", "+ dorm()", "+ level()", "+ power()", "+ introduce()", "+ level_up(value)", "+ attack(item)"]
      : ["+ attack(item)"];

  return (
    <article className={`rounded-md border-2 bg-white shadow-sm ${style.node}`}>
      <div className="border-b border-stone-300 px-3 py-2 text-center text-sm font-semibold">
        Class: {defaults.label}
      </div>
      <div className="space-y-3 px-3 py-3 text-xs leading-5">
        {fields.length ? (
          <div>
            <p className="font-semibold">Fields:</p>
            {fields.map((field) => (
              <p key={field}>{field}</p>
            ))}
          </div>
        ) : null}
        <div>
          <p className="font-semibold">Behaviors:</p>
          {behaviors.map((behavior) => (
            <p key={behavior}>{behavior}</p>
          ))}
        </div>
        {!compact && defaults.dorm ? (
          <p className="rounded bg-stone-100 px-2 py-1">dorm = {defaults.dorm}</p>
        ) : null}
      </div>
      <div className="border-t border-stone-300 p-3">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-md bg-stone-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-stone-700"
          onClick={() => onCreate(classNameValue)}
        >
          <Plus size={16} aria-hidden="true" />
          Create New Character
        </button>
      </div>
    </article>
  );
}
