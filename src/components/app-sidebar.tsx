"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Sidebar,
    SidebarHeader,
    SidebarContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarFooter,
} from "@/components/ui/sidebar";
import {
    LayoutDashboard,
    User,
    Settings,
    LifeBuoy,
    BookOpen,
    LogOut,
    Briefcase,
    GraduationCap
} from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/jobs", label: "Job Insights", icon: Briefcase },
    { href: "/internships", label: "Internships", icon: GraduationCap },
    { href: "/programs", label: "NSQF Programs", icon: BookOpen },
    { href: "/profile", label: "Profile", icon: User },
    { href: "/settings", label: "Settings", icon: Settings },
];

export function AppSidebar() {
    const pathname = usePathname();
    const { user, signOut } = useAuth();
    const { profile } = useProfile();

    // Use profile name/email if available, fallback to auth user
    const displayName = profile?.name || user?.displayName || 'User';
    const displayEmail = profile?.email || user?.email || '';

    return (
        <Sidebar>
            <SidebarHeader>
                <Logo />
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {navItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton
                                asChild
                                isActive={pathname === item.href}
                                tooltip={item.label}
                            >
                                <Link href={item.href}>
                                    <item.icon />
                                    {item.label}
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Support">
                            <Link href="#">
                                <LifeBuoy />
                                Support
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <Button variant="ghost" onClick={signOut} className="w-full justify-start text-sm">
                            <LogOut className="mr-2" /> Sign Out
                        </Button>
                    </SidebarMenuItem>
                </SidebarMenu>
                <div className="flex items-center gap-3 p-2 border-t mt-2">
                    <Avatar>
                        <AvatarImage src={user?.photoURL ?? ""} alt="User" />
                        <AvatarFallback>{displayName?.[0] ?? 'U'}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col text-sm group-data-[collapsible=icon]:hidden">
                        <span className="font-semibold text-sidebar-foreground">
                            {displayName}
                        </span>
                        <span className="text-xs text-sidebar-foreground/70">{displayEmail}</span>
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
