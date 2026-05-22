import { Swords } from "lucide-react";
import ProfileAvatar from "@/components/ProfileAvatar";
import { getDormStyle } from "@/lib/characterRules";
import type { CharacterData } from "@/lib/types";

type CharacterCardProps = {
  character: CharacterData;
  onAttack: (character: CharacterData) => void;
};

export default function CharacterCard({ character, onAttack }: CharacterCardProps) {
  const style = getDormStyle(character.dorm);

  return (
    <article className={`min-h-64 rounded-md border p-4 shadow-sm ${style.card}`}>
      <div className="flex items-start gap-3">
        <ProfileAvatar name={character.name} dorm={character.dorm} size="sm" />
        <div className="min-w-0">
          <h3 className="break-words text-base font-bold tracking-normal">{character.name}</h3>
          <p className="text-sm opacity-90">{character.className}</p>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-2 text-sm">
        <Info label="기숙사" value={character.dorm} />
        <Info label="레벨" value={`lv.${character.level}`} />
        <Info label="공격력" value={String(character.power)} />
        <Info label="타입" value={character.className} />
      </dl>
      <button
        type="button"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-stone-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
        onClick={() => onAttack(character)}
      >
        <Swords size={16} aria-hidden="true" />
        attack
      </button>
    </article>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded bg-white/20 px-2 py-2">
      <dt className="text-xs opacity-75">{label}</dt>
      <dd className="break-words font-semibold">{value}</dd>
    </div>
  );
}
