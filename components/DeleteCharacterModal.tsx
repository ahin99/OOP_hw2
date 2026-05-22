import { Trash2, X } from "lucide-react";
import ProfileAvatar from "@/components/ProfileAvatar";
import { getDormStyle } from "@/lib/characterRules";
import type { CharacterData } from "@/lib/types";

type DeleteCharacterModalProps = {
  character: CharacterData;
  onCancel: () => void;
  onDelete: (character: CharacterData) => void;
};

export default function DeleteCharacterModal({
  character,
  onCancel,
  onDelete,
}: DeleteCharacterModalProps) {
  const style = getDormStyle(character.dorm);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/35 p-4">
      <section className={`w-full max-w-md rounded-md border border-black/15 p-5 shadow-2xl ${style.modal}`}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <ProfileAvatar name={character.name} dorm={character.dorm} size="sm" />
            <div>
              <p className="text-sm font-semibold opacity-80">Class: {character.className}</p>
              <h2 className="mt-1 break-words text-2xl font-bold tracking-normal">{character.name}</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md bg-black/20 p-2 transition hover:bg-black/30"
            aria-label="close"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="rounded-md bg-white/85 px-3 py-3 text-sm font-semibold leading-6 text-stone-950">
          캐릭터가 삭제됩니다. 정말 삭제하시겠습니까?
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            className="rounded-md bg-black/20 px-4 py-3 font-bold transition hover:bg-black/30"
            onClick={onCancel}
          >
            취소
          </button>
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-md bg-stone-950 px-4 py-3 font-bold text-white transition hover:bg-stone-800"
            onClick={() => onDelete(character)}
          >
            <Trash2 size={18} aria-hidden="true" />
            삭제
          </button>
        </div>
      </section>
    </div>
  );
}
