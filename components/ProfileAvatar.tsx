import { Wand2 } from "lucide-react";
import { getDormStyle } from "@/lib/characterRules";

type ProfileAvatarProps = {
  name: string;
  dorm: string;
  size?: "sm" | "lg";
};

export default function ProfileAvatar({ name, dorm, size = "lg" }: ProfileAvatarProps) {
  const style = getDormStyle(dorm);
  const initials = name.trim().slice(0, 2) || "CH";
  const dimension = size === "lg" ? "h-28 w-28" : "h-16 w-16";
  const iconSize = size === "lg" ? 22 : 16;

  return (
    <div
      className={`${dimension} shrink-0 overflow-hidden rounded-lg border border-black/15 ${style.avatar}`}
      aria-label={`${name} profile`}
    >
      <div className="flex h-full flex-col items-center justify-center gap-2">
        <Wand2 size={iconSize} strokeWidth={2.2} aria-hidden="true" />
        <span className="text-center text-xl font-bold leading-none tracking-normal">{initials}</span>
      </div>
    </div>
  );
}
