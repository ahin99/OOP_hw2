"use client";

import { useMemo, useState } from "react";
import AttackModal from "@/components/AttackModal";
import CharacterBoard from "@/components/CharacterBoard";
import CodeViewer from "@/components/CodeViewer";
import CreateCharacterModal from "@/components/CreateCharacterModal";
import DeleteCharacterModal from "@/components/DeleteCharacterModal";
import InheritancePanel from "@/components/InheritancePanel";
import LevelUpModal from "@/components/LevelUpModal";
import { calculateAttack, createCharacterId } from "@/lib/characterRules";
import {
  attackSnippet,
  constructorResult,
  constructorSnippet,
  levelUpResult,
  levelUpSnippet,
} from "@/lib/codeSnippets";
import type { CharacterClass, CharacterData, CodeViewState } from "@/lib/types";

const initialCodeView: CodeViewState = {
  className: null,
  methodName: null,
  code: "",
  result: "",
  flow: [],
};

export default function Home() {
  const [characters, setCharacters] = useState<CharacterData[]>([]);
  const [selectedClass, setSelectedClass] = useState<CharacterClass | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterData | null>(null);
  const [isAttackModalOpen, setIsAttackModalOpen] = useState(false);
  const [levelUpCharacter, setLevelUpCharacter] = useState<CharacterData | null>(null);
  const [deleteCharacter, setDeleteCharacter] = useState<CharacterData | null>(null);
  const [codeView, setCodeView] = useState<CodeViewState>(initialCodeView);

  const slotCount = useMemo(() => Math.max(6, characters.length), [characters.length]);

  function openCreateModal(className: CharacterClass) {
    setSelectedClass(className);
    setIsCreateModalOpen(true);
  }

  function closeCreateModal() {
    setIsCreateModalOpen(false);
    setSelectedClass(null);
  }

  function createCharacter(data: Omit<CharacterData, "id">) {
    const character: CharacterData = {
      ...data,
      id: createCharacterId(),
    };

    setCharacters((current) => [...current, character]);
    setCodeView({
      className: character.className,
      methodName: "__init__()",
      code: constructorSnippet(character.className),
      result: constructorResult(character),
      flow:
        character.className === "Character"
          ? ["Character.__init__()"]
          : [`${character.className}.__init__()`, "Character.__init__()"],
    });
    closeCreateModal();
  }

  function openAttackModal(character: CharacterData) {
    setSelectedCharacter(character);
    setIsAttackModalOpen(true);
    setCodeView({
      className: character.className,
      methodName: "attack()",
      code: `${character.className}.attack(item) 실행 대기`,
      result: `${character.name}의 item을 선택하세요.`,
      flow: [`${character.className}.attack(item)`],
    });
  }

  function closeAttackModal() {
    setIsAttackModalOpen(false);
    setSelectedCharacter(null);
  }

  function openLevelUpModal(character: CharacterData) {
    setLevelUpCharacter(character);
  }

  function closeLevelUpModal() {
    setLevelUpCharacter(null);
  }

  function runLevelUp(character: CharacterData, value: number) {
    const beforeLevel = character.level;
    const afterLevel = beforeLevel + value;
    const result = levelUpResult(beforeLevel, afterLevel, value);

    setCharacters((current) =>
      current.map((item) =>
        item.id === character.id
          ? {
              ...item,
              level: afterLevel,
              statusMessage: result,
            }
          : item,
      ),
    );
    setCodeView({
      className: character.className,
      methodName: "level_up(value)",
      code: levelUpSnippet(value),
      result,
      flow: ["Character.level_up(value)"],
    });
    closeLevelUpModal();
  }

  function openDeleteModal(character: CharacterData) {
    setDeleteCharacter(character);
  }

  function closeDeleteModal() {
    setDeleteCharacter(null);
  }

  function removeCharacter(character: CharacterData) {
    setCharacters((current) => current.filter((item) => item.id !== character.id));

    if (selectedCharacter?.id === character.id) {
      closeAttackModal();
    }

    if (levelUpCharacter?.id === character.id) {
      closeLevelUpModal();
    }

    closeDeleteModal();
  }

  function runAttack(character: CharacterData, item: string) {
    const outcome = calculateAttack(character, item);

    setCodeView({
      className: character.className,
      methodName: "attack()",
      code: attackSnippet(character, outcome),
      result: outcome.message,
      flow: outcome.flow,
    });

    return outcome.message;
  }

  return (
    <main className="min-h-screen bg-stone-100 text-stone-950 xl:h-screen xl:overflow-hidden">
      <div className="grid min-h-screen grid-cols-1 gap-0 xl:h-screen xl:min-h-0 xl:grid-cols-[25%_45%_30%]">
        <InheritancePanel onCreate={openCreateModal} />
        <section className="relative min-h-[720px] overflow-hidden border-y border-stone-300 bg-stone-50 xl:min-h-0 xl:border-x xl:border-y-0">
          <CharacterBoard
            characters={characters}
            slotCount={slotCount}
            onAttack={openAttackModal}
            onLevelUp={openLevelUpModal}
            onDelete={openDeleteModal}
          />
          {isCreateModalOpen && selectedClass ? (
            <CreateCharacterModal
              className={selectedClass}
              onClose={closeCreateModal}
              onCreate={createCharacter}
            />
          ) : null}
          {isAttackModalOpen && selectedCharacter ? (
            <AttackModal
              character={selectedCharacter}
              onClose={closeAttackModal}
              onRunAttack={runAttack}
            />
          ) : null}
          {levelUpCharacter ? (
            <LevelUpModal
              character={levelUpCharacter}
              onClose={closeLevelUpModal}
              onLevelUp={runLevelUp}
            />
          ) : null}
          {deleteCharacter ? (
            <DeleteCharacterModal
              character={deleteCharacter}
              onCancel={closeDeleteModal}
              onDelete={removeCharacter}
            />
          ) : null}
        </section>
        <CodeViewer view={codeView} />
      </div>
    </main>
  );
}
