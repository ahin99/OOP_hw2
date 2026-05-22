export type CharacterClass =
  | "Character"
  | "Gryffindor"
  | "Hufflepuff"
  | "Ravenclaw"
  | "Slytherin";

export type DormName =
  | "그리핀도르"
  | "후플푸프"
  | "래번클로"
  | "슬리데린"
  | string;

export type CharacterData = {
  id: string;
  className: CharacterClass;
  name: string;
  dorm: DormName;
  level: number;
  power: number;
  profileTone: string;
  statusMessage?: string;
};

export type CodeViewState = {
  className: CharacterClass | null;
  methodName: "__init__()" | "attack()" | "level_up(value)" | null;
  code: string;
  result: string;
  flow: string[];
};

export type AttackOutcome = {
  damage: number;
  message: string;
  multiplier: 1 | 2 | 10;
  isSpecial: boolean;
  flow: string[];
};
