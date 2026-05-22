import { Check, X } from "lucide-react";
import { FormEvent, useState } from "react";
import ProfileAvatar from "@/components/ProfileAvatar";
import { getDormStyle } from "@/lib/characterRules";
import type { CharacterData } from "@/lib/types";

type LevelUpModalProps = {
  character: CharacterData;
  onClose: () => void;
  onLevelUp: (character: CharacterData, value: number) => string;
};

export default function LevelUpModal({ character, onClose, onLevelUp }: LevelUpModalProps) {
  const [value, setValue] = useState("1");
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
  const style = getDormStyle(character.dorm);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedValue = Number(value);

    if (!Number.isInteger(parsedValue) || parsedValue <= 0) {
      setError("레벨 업은 양수만 가능합니다.");
      return;
    }

    const message = onLevelUp(character, parsedValue);
    setResult(message);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/35 p-4">
      <form
        onSubmit={submit}
        className={`max-h-[calc(100vh-2rem)] w-full max-w-md overflow-y-auto rounded-md border border-black/15 p-5 shadow-2xl ${style.modal}`}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <ProfileAvatar name={character.name} dorm={character.dorm} size="sm" />
            <div>
              <p className="text-sm font-semibold opacity-80">Class: {character.className}</p>
              <h2 className="mt-1 break-words text-2xl font-bold tracking-normal">level up</h2>
              <p className="mt-1 text-sm font-semibold opacity-85">
                {character.name} / lv.{character.level}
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
            증가할 레벨
            <input
              type="number"
              min={1}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              className="rounded-md border border-black/15 bg-white px-3 py-2 text-stone-950"
            />
          </label>

          {error ? <p className="rounded-md bg-white/80 px-3 py-2 text-sm font-semibold text-red-700">{error}</p> : null}

          {result ? (
            <div className="whitespace-pre-line rounded-md bg-white/85 px-3 py-3 text-sm font-semibold leading-6 text-stone-950">
              {result}
            </div>
          ) : null}

          <button
            type="submit"
            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-stone-950 px-4 py-3 font-bold text-white transition hover:bg-stone-800"
          >
            <Check size={18} aria-hidden="true" />
            level up
          </button>
        </div>
      </form>
    </div>
  );
}
