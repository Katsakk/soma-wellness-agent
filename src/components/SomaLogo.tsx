import somaLogoWhite from "@/assets/soma-logo-white.png";
import { cn } from "@/lib/utils";

interface SomaLogoProps {
  className?: string;
}

// White SOMA mark inside a dark circle; size it with h-/w- classes
export default function SomaLogo({ className }: SomaLogoProps) {
  return (
    <div
      className={cn(
        "flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border bg-background",
        className
      )}
    >
      <img src={somaLogoWhite} alt="SOMA" className="w-[72%] object-contain" />
    </div>
  );
}
