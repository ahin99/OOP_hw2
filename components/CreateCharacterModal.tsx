import { Check, RotateCcw, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import ProfileAvatar from "@/components/ProfileAvatar";
import { classDefaults, dormOptions, getDormStyle } from "@/lib/characterRules";
import type { CharacterClass, CharacterData } from "@/lib/types";

type CreateCharacterModalProps = {
  className: CharacterClass;
  onClose: () => void;
  onCreate: (data: Omit<CharacterData, "id">) => void;
};

export default function CreateCharacterModal({
  className,
  onClose,
  onCreate,
}: CreateCharacterModalProps) {
  const defaults = classDefaults[className];
  const fixedDorm = defaults.dorm;
  const [name, setName] = useState("");
  const [selectedDorm, setSelectedDorm] = useState(fixedDorm ?? dormOptions[0]);
  const [customDorm, setCustomDorm] = useState("");
  const [useCustomDorm, setUseCustomDorm] = useState(false);
  const [level, setLevel] = useState(String(defaults.defaultLevel));
  const [power, setPower] = useState(String(defaults.defaultPower));
  const [error, setError] = useState("");

  const dorm = useMemo(() => {
    if (fixedDorm) {
      return fixedDorm;
    }

    return useCustomDorm ? customDorm.trim() : selectedDorm;
  }, [customDorm, fixedDorm, selectedDorm, useCustomDorm]);

  const style = getDormStyle(dorm);
  const previewName = name.trim() || "New";

  function useDefaults() {
    setLevel(String(defaults.defaultLevel));
    setPower(String(defaults.defaultPower));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedLevel = Number(level);
    const parsedPower = Number(power);

    if (!name.trim()) {
      setError("이름을 입력하세요.");
      return;
    }

    if (!dorm) {
      setError("기숙사를 선택하거나 입력하세요.");
      return;
    }

    if (!Number.isFinite(parsedLevel) || parsedLevel < 1) {
      setError("레벨은 1 이상의 숫자여야 합니다.");
      return;
    }

    if (!Number.isFinite(parsedPower) || parsedPower < 1) {
      setError("공격력은 1 이상의 숫자여야 합니다.");
      return;
    }

    onCreate({
      className,
      name: name.trim(),
      dorm,
      level: parsedLevel,
      power: parsedPower,
      profileTone: dorm,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/35 p-4">
      <form
        onSubmit={submit}
        className={`max-h-[calc(100vh-2rem)] w-full max-w-xl overflow-y-auto rounded-md border border-black/15 p-5 shadow-2xl ${style.modal}`}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <ProfileAvatar name={previewName} dorm={dorm} />
            <div>
              <p className="text-sm font-semibold opacity-80">Class: {className}</p>
              <h2 className="mt-1 text-2xl font-bold tracking-normal">Create New Character</h2>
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
            기숙사
            {fixedDorm ? (
              <input
                value={fixedDorm}
                readOnly
                className="rounded-md border border-black/15 bg-white/80 px-3 py-2 text-stone-950"
              />
            ) : (
              <div className="grid gap-2">
                <select
                  value={useCustomDorm ? "직접 입력" : selectedDorm}
                  onChange={(event) => {
                    const value = event.target.value;
                    setUseCustomDorm(value === "직접 입력");
                    if (value !== "직접 입력") {
                      setSelectedDorm(value);
                    }
                  }}
                  className="rounded-md border border-black/15 bg-white px-3 py-2 text-stone-950"
                >
                  {dormOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                  <option>직접 입력</option>
                </select>
                {useCustomDorm ? (
                  <input
                    value={customDorm}
                    onChange={(event) => setCustomDorm(event.target.value)}
                    placeholder="기숙사 직접 입력"
                    className="rounded-md border border-black/15 bg-white px-3 py-2 text-stone-950"
                  />
                ) : null}
              </div>
            )}
          </label>

          <label className="grid gap-1 text-sm font-semibold">
            이름
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="캐릭터 이름"
              className="rounded-md border border-black/15 bg-white px-3 py-2 text-stone-950"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1 text-sm font-semibold">
              레벨
              <input
                type="number"
                min={1}
                value={level}
                onChange={(event) => setLevel(event.target.value)}
                className="rounded-md border border-black/15 bg-white px-3 py-2 text-stone-950"
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold">
              공격력
              <input
                type="number"
                min={1}
                value={power}
                onChange={(event) => setPower(event.target.value)}
                className="rounded-md border border-black/15 bg-white px-3 py-2 text-stone-950"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={useDefaults}
            className="flex items-center justify-center gap-2 rounded-md bg-black/20 px-3 py-2 text-sm font-semibold transition hover:bg-black/30"
          >
            <RotateCcw size={16} aria-hidden="true" />
            기본 레벨 / 기본 공격력
          </button>

          {error ? <p className="rounded-md bg-white/80 px-3 py-2 text-sm font-semibold text-red-700">{error}</p> : null}

          <button
            type="submit"
            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-stone-950 px-4 py-3 font-bold text-white transition hover:bg-stone-800"
          >
            <Check size={18} aria-hidden="true" />
            캐릭터 생성 완료
          </button>
        </div>
      </form>
    </div>
  );
}
