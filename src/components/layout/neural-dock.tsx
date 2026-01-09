"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Briefcase,
    GraduationCap,
    BookOpen,
    User,
    Settings,
    LogOut,
    Hexagon
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/jobs", label: "Job Market", icon: Briefcase },
    { href: "/internships", label: "Internships", icon: GraduationCap },
    { href: "/programs", label: "Skill Matrix", icon: BookOpen },
    { href: "/profile", label: "Identity", icon: User },
    { href: "/settings", label: "System", icon: Settings },
];

export function NeuralDock() {
    const pathname = usePathname();
    const { user, signOut } = useAuth();

    if (!user) return null;

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-105 hover:shadow-[0_0_30px_rgba(188,19,254,0.3)]">
            <TooltipProvider>
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Tooltip key={item.href}>
                            <TooltipTrigger asChild>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 group",
                                        isActive
                                            ? "bg-primary/20 text-primary shadow-[0_0_15px_rgba(188,19,254,0.5)]"
                                            : "text-muted-foreground hover:text-white hover:bg-white/10"
                                    )}
                                >
                                    <item.icon className={cn("w-5 h-5 transition-transform duration-300 group-hover:scale-110", isActive && "animate-pulse")} />
                                    {isActive && (
                                        <span className="absolute -bottom-1 w-1 h-1 rounded-full bg-primary shadow-[0_0_5px_var(--primary)]" />
                                    )}
                                </Link>
                            </TooltipTrigger>
                            <TooltipContent className="bg-black/90 border-white/10 text-white backdrop-blur-md">
                                <p>{item.label}</p>
                            </TooltipContent>
                        </Tooltip>
                    );
                })}

                <div className="w-[1px] h-8 bg-white/10 mx-2" />

                <Tooltip>
                    <TooltipTrigger asChild>
                        <button
                            onClick={signOut}
                            className="flex items-center justify-center w-12 h-12 rounded-full text-destructive hover:bg-destructive/10 transition-all duration-300"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent className="bg-black/90 border-white/10 text-white backdrop-blur-md">
                        <p>Disconnect</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
    );
}
