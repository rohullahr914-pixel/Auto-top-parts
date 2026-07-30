import Image from "next/image";
import { settings } from "@/lib/data";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center">
      <Image
        src={settings.logoUrl}
        alt="Auto Top Parts logo"
        width={compact ? 96 : 180}
        height={compact ? 51 : 96}
        priority
        className={compact ? "h-10 w-auto object-contain" : "h-14 w-auto object-contain sm:h-16"}
      />
    </div>
  );
}
