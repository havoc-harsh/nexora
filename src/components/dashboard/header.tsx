"use client";

import { useProfile } from "@/hooks/use-profile";

export function DashboardHeader() {
  const { profile } = useProfile();
  const firstName = profile?.name?.split(' ')[0];

  return (
    <div className="flex items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-neon-blue drop-shadow-[0_0_10px_rgba(188,19,254,0.3)]">
          {firstName ? `Welcome back, ${firstName}` : 'Welcome to Nexora'}
        </h1>
        <p className="text-muted-foreground mt-1">
          Your AI-powered career intelligence platform.
        </p>
      </div>
    </div>
  );
}
