import { cn } from "@/lib/utils";
import { Briefcase } from "lucide-react";

export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 text-lg font-bold text-primary tracking-tight group-data-[collapsible=icon]:justify-center",
        className
      )}
    >
      <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shadow-lg shadow-primary/20">
        <Briefcase
          className="shrink-0"
          size={18}
        />
      </div>
      {showText && <span className="group-data-[collapsible=icon]:hidden">Nexora</span>}
    </div>
  );
}
