import Image from "next/image";
import { getDormStyle } from "@/lib/characterRules";

type ProfileAvatarProps = {
  name: string;
  dorm: string;
  size?: "sm" | "lg";
};

export default function ProfileAvatar({ name, dorm, size = "lg" }: ProfileAvatarProps) {
  const style = getDormStyle(dorm);
  const dimension = size === "lg" ? "h-28 w-28" : "h-16 w-16";

  return (
    <div
      className={`${dimension} shrink-0 overflow-hidden rounded-full border border-black/15 bg-stone-100 ${style.avatar}`}
      aria-label={`${name} profile`}
    >
      <Image
        src="/wizard-profile.png"
        alt=""
        width={112}
        height={112}
        className="h-full w-full scale-110 object-cover"
        draggable={false}
      />
    </div>
  );
}
