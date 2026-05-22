import CharacterCard from "@/components/CharacterCard";
import type { CharacterData } from "@/lib/types";

type CharacterBoardProps = {
  characters: CharacterData[];
  slotCount: number;
  onAttack: (character: CharacterData) => void;
  onLevelUp: (character: CharacterData) => void;
  onDelete: (character: CharacterData) => void;
};

export default function CharacterBoard({
  characters,
  slotCount,
  onAttack,
  onLevelUp,
  onDelete,
}: CharacterBoardProps) {
  return (
    <div className="flex h-full min-h-[720px] flex-col xl:min-h-0">
      <div className="shrink-0 border-b border-stone-300 px-5 py-4">
        <h2 className="text-lg font-semibold tracking-normal">Character Slots</h2>
      </div>
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {Array.from({ length: slotCount }).map((_, index) => {
            const character = characters[index];

            return character ? (
              <CharacterCard
                key={character.id}
                character={character}
                onAttack={onAttack}
                onLevelUp={onLevelUp}
                onDelete={onDelete}
              />
            ) : (
              <EmptySlot key={`slot-${index}`} index={index + 1} />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function EmptySlot({ index }: { index: number }) {
  return (
    <div className="flex min-h-64 items-center justify-center rounded-md border border-dashed border-stone-300 bg-white text-sm font-medium text-stone-400">
      Empty Slot {index}
    </div>
  );
}
