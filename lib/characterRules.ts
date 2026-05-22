import type { AttackOutcome, CharacterClass, CharacterData } from "./types";

export const classOrder: CharacterClass[] = [
  "Character",
  "Gryffindor",
  "Hufflepuff",
  "Ravenclaw",
  "Slytherin",
];

export const classDefaults: Record<
  CharacterClass,
  {
    label: string;
    dorm: string | null;
    defaultLevel: number;
    defaultPower: number;
    specialItem: string | null;
  }
> = {
  Character: {
    label: "Character",
    dorm: null,
    defaultLevel: 1,
    defaultPower: 100,
    specialItem: null,
  },
  Gryffindor: {
    label: "Gryffindor",
    dorm: "그리핀도르",
    defaultLevel: 1,
    defaultPower: 100,
    specialItem: "그리핀도르의 검",
  },
  Hufflepuff: {
    label: "Hufflepuff",
    dorm: "후플푸프",
    defaultLevel: 1,
    defaultPower: 50,
    specialItem: "후플푸프의 잔",
  },
  Ravenclaw: {
    label: "Ravenclaw",
    dorm: "래번클로",
    defaultLevel: 1,
    defaultPower: 75,
    specialItem: "래번클로의 보관",
  },
  Slytherin: {
    label: "Slytherin",
    dorm: "슬리데린",
    defaultLevel: 1,
    defaultPower: 90,
    specialItem: "슬리데린의 로켓",
  },
};

export const dormOptions = ["그리핀도르", "후플푸프", "래번클로", "슬리데린"];

export const itemOptions = [
  "없음",
  "그리핀도르의 검",
  "후플푸프의 잔",
  "래번클로의 보관",
  "슬리데린의 로켓",
  "직접 입력",
];

export const dormStyles: Record<
  string,
  {
    modal: string;
    card: string;
    node: string;
    avatar: string;
    text: string;
  }
> = {
  그리핀도르: {
    modal: "bg-red-700 text-white",
    card: "bg-red-700 text-white border-red-950",
    node: "border-red-700",
    avatar: "bg-red-900 text-red-50",
    text: "text-white",
  },
  후플푸프: {
    modal: "bg-yellow-400 text-stone-950",
    card: "bg-yellow-400 text-stone-950 border-yellow-700",
    node: "border-yellow-600",
    avatar: "bg-yellow-700 text-yellow-50",
    text: "text-stone-950",
  },
  래번클로: {
    modal: "bg-blue-700 text-white",
    card: "bg-blue-700 text-white border-blue-950",
    node: "border-blue-700",
    avatar: "bg-blue-950 text-blue-50",
    text: "text-white",
  },
  슬리데린: {
    modal: "bg-green-700 text-white",
    card: "bg-green-700 text-white border-green-950",
    node: "border-green-700",
    avatar: "bg-green-950 text-green-50",
    text: "text-white",
  },
};

export const neutralStyle = {
  modal: "bg-white text-stone-950",
  card: "bg-white text-stone-950 border-stone-300",
  node: "border-stone-400",
  avatar: "bg-stone-200 text-stone-900",
  text: "text-stone-950",
};

export function getDormStyle(dorm: string) {
  return dormStyles[dorm] ?? neutralStyle;
}

export function calculateAttack(character: CharacterData, itemValue: string): AttackOutcome {
  const item = itemValue === "없음" ? "" : itemValue.trim();
  const baseDamage = character.level * character.power;
  const specialItem = classDefaults[character.className].specialItem;
  const flow = [`${character.className}.attack(item)`];

  if (specialItem && item === specialItem) {
    const damage = baseDamage * 10;
    return {
      damage,
      multiplier: 10,
      isSpecial: true,
      flow,
      message: `${item}을 사용한 특수 공격을 합니다.\n공격력이 10배 증가합니다.\n총 피해량 ${damage}을 입혔습니다.`,
    };
  }

  if (character.className !== "Character") {
    flow.push("Character.attack(item)");
  }

  if (item) {
    const damage = baseDamage * 2;
    return {
      damage,
      multiplier: 2,
      isSpecial: false,
      flow,
      message: `${item}을 사용한 일반 공격을 합니다.\n공격력이 2배 증가합니다.\n총 피해량 ${damage}을 입혔습니다.`,
    };
  }

  return {
    damage: baseDamage,
    multiplier: 1,
    isSpecial: false,
    flow,
    message: `아이템 없이 일반 공격을 합니다.\n공격력이 1배 증가합니다.\n총 피해량 ${baseDamage}을 입혔습니다.`,
  };
}

export function createCharacterId() {
  return `character-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
