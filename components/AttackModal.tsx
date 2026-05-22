import { Play, X } from "lucide-react";
import { FormEvent, useState } from "react";
import ProfileAvatar from "@/components/ProfileAvatar";
import { getDormStyle, itemOptions } from "@/lib/characterRules";
import type { CharacterData } from "@/lib/types";

type AttackModalProps = {
  character: CharacterData;
  onClose: () => void;
  onRunAttack: (character: CharacterData, item: string) => string;
};

export default function AttackModal({ character, onClose, onRunAttack }: AttackModalProps) {
  const [selectedItem, setSelectedItem] = useState("없음");
  const [customItem, setCustomItem] = useState("");
  const [result, setResult] = useState("");
  const style = getDormStyle(character.dorm);
  const item = selectedItem === "직접 입력" ? customItem : selectedItem;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = onRunAttack(character, item);
    setResult(message);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/35 p-4">
      <form
        onSubmit={submit}
        className={`max-h-[calc(100vh-2rem)] w-full max-w-xl overflow-y-auto rounded-md border border-black/15 p-5 shadow-2xl ${style.modal}`}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <ProfileAvatar name={character.name} dorm={character.dorm} />
            <div>
              <p className="text-sm font-semibold opacity-80">Class: {character.className}</p>
              <h2 className="mt-1 break-words text-2xl font-bold tracking-normal">{character.name}</h2>
              <p className="mt-1 text-sm font-semibold opacity-85">
                {character.dorm} / lv.{character.level} / power {character.power}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-black/20 p-2 transition hover:bg-black/30"
            aria-label="close"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-3">
          <label className="grid gap-1 text-sm font-semibold">
            item
            <select
              value={selectedItem}
              onChange={(event) => setSelectedItem(event.target.value)}
              className="rounded-md border border-black/15 bg-white px-3 py-2 text-stone-950"
            >
              {itemOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          {selectedItem === "직접 입력" ? (
            <input
              value={customItem}
              onChange={(event) => setCustomItem(event.target.value)}
              placeholder="item 직접 입력"
              className="rounded-md border border-black/15 bg-white px-3 py-2 text-stone-950"
            />
          ) : null}

          {result ? (
            <div className="whitespace-pre-line rounded-md bg-white/85 px-3 py-3 text-sm font-semibold leading-6 text-stone-950">
              {result}
            </div>
          ) : null}

          <button
            type="submit"
            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-stone-950 px-4 py-3 font-bold text-white transition hover:bg-stone-800"
          >
            <Play size={18} aria-hidden="true" />
            attack!
          </button>
        </div>
      </form>
    </div>
  );
}
