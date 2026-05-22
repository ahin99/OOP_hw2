import { classDefaults } from "./characterRules";
import type { AttackOutcome, CharacterClass, CharacterData } from "./types";

export function constructorSnippet(className: CharacterClass) {
  if (className === "Character") {
    return `class Character(CharacterADT):
    def __init__(self, name, dorm, level=1, power=100):
        self.__name = name
        self.__dorm = dorm
        self.__level = level
        self.__power = power`;
  }

  const dorm = classDefaults[className].dorm;
  const power = classDefaults[className].defaultPower;

  return `class ${className}(Character):
    def __init__(self, name, level=1, power=${power}):
        super().__init__(name, "${dorm}", level, power)`;
}

export function constructorResult(character: CharacterData) {
  if (character.className === "Character") {
    return `Character("${character.name}", "${character.dorm}", level=${character.level}, power=${character.power}) 인스턴스가 생성되었습니다.`;
  }

  return `${character.className}("${character.name}", level=${character.level}, power=${character.power}) 인스턴스가 생성되었습니다.`;
}

export function attackSnippet(character: CharacterData, outcome: AttackOutcome) {
  const specialItem = classDefaults[character.className].specialItem;

  if (outcome.isSpecial && specialItem) {
    return `def attack(self, item=None):
    if item == "${specialItem}":
        damage = self.level * self.power * 10
        print(f"{self.name} -> 특수 아이템 [{item}] 을 사용한 공격!")`;
  }

  if (character.className !== "Character") {
    return `def attack(self, item=None):
    if item == "${specialItem}":
        damage = self.level * self.power * 10
    else:
        super().attack(item)

def attack(self, item=None):
    damage = self.__level * self.__power
    if item:
        damage *= 2`;
  }

  return `def attack(self, item=None):
    damage = self.__level * self.__power
    if item:
        damage *= 2
        print(f"{self.name} -> [{item}] 을 사용한 공격!")
    else:
        print(f"{self.name} -> 일반 공격!")`;
}

export function levelUpSnippet(value: number) {
  return `def level_up(self, value=1):
    if value <= 0:
        print("(오류!) 레벨 업은 양수만 가능합니다.")
    else:
        self.__level += value
        print(f"[레벨 업!] {self.__name} -> {value} 레벨 증가, 총 {self.__level}레벨이 되었습니다.")

level_up(${value})`;
}

export function levelUpResult(beforeLevel: number, afterLevel: number, increasedLevel: number) {
  return `${beforeLevel} 레벨에서 ${afterLevel} 레벨이 되었습니다.\n총 ${increasedLevel} 증가했습니다.`;
}
