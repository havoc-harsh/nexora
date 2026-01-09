
"use client";

import * as React from "react";
import { Loader2, Bell, Shield, Trash2, RefreshCcw, LogOut, Moon, Sun, Monitor, Lock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-transparent">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <main className="min-h-screen p-4 sm:p-6 lg:p-8 pb-32 container mx-auto max-w-5xl animate-in fade-in zoom-in duration-500">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-neon-blue drop-shadow-[0_0_15px_rgba(188,19,254,0.5)]">
          System Configuration
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Manage your interface parameters and account security protocols.
        </p>
      </div>

      <div className="grid gap-8">
        {/* Profile Summary */}
        <Card className="border-white/10 bg-white/5 backdrop-blur-xl">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-white/20">
                <AvatarImage src={user.photoURL ?? ""} alt="User" />
                <AvatarFallback className="bg-primary/20 text-primary font-bold text-xl">{user.displayName?.[0] ?? 'U'}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-bold text-white">{user.displayName}</h3>
                <p className="text-sm text-white/60">{user.email}</p>
              </div>
            </div>
            <Button variant="outline" onClick={signOut} className="hidden sm:flex border-white/10 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30">
              <LogOut className="mr-2 h-4 w-4" />
              Terminate Session
            </Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="border-white/10 bg-white/5 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Bell className="h-5 w-5 text-neon-blue" />
              Notification Protocols
            </CardTitle>
            <CardDescription className="text-white/60">Configure signal reception and alert priorities.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-xl bg-black/20 border border-white/5">
              <div className="space-y-0.5">
                <Label htmlFor="email-notifications" className="text-base font-medium text-white">Email Signals</Label>
                <p className="text-sm text-white/50">Receive daily summaries and critical system updates.</p>
              </div>
              <Switch id="email-notifications" defaultChecked className="data-[state=checked]:bg-primary" />
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-black/20 border border-white/5">
              <div className="space-y-0.5">
                <Label htmlFor="push-notifications" className="text-base font-medium text-white">Push Alerts</Label>
                <p className="text-sm text-white/50">Immediate neural interface transmission for high-priority events.</p>
              </div>
              <Switch id="push-notifications" className="data-[state=checked]:bg-neon-blue" />
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card className="border-white/10 bg-white/5 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Shield className="h-5 w-5 text-neon-purple" />
              Security & Data
            </CardTitle>
            <CardDescription className="text-white/60">Manage account data persistence and security zones.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-xl bg-black/20 border border-white/5">
              <div>
                <h4 className="font-medium text-white mb-1">Reset Learning Matrix</h4>
                <p className="text-sm text-white/50">Clear all generated pathways and progress data.</p>
              </div>
              <Button variant="outline" className="border-white/10 hover:bg-white/10">
                <RefreshCcw className="mr-2 h-4 w-4" />
                Reset Data
              </Button>
            </div>

            <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-destructive mb-1 flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Delete Account
                  </h4>
                  <p className="text-sm text-white/50">Permanently delete your account and all associated data. This action is irreversible.</p>
                </div>
                <Button variant="destructive" className="bg-destructive hover:bg-destructive/90 text-white shadow-[0_0_10px_rgba(255,0,0,0.3)]">
                  Delete Account
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="sm:hidden text-center">
          <Button variant="outline" onClick={signOut} className="w-full border-white/10 hover:bg-destructive/10 hover:text-destructive text-muted-foreground">
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>

        <div className="text-center text-xs text-white/30 font-mono">
          System Version 2.4.9 | Sector 7 Node
        </div>
      </div>
    </main>
  );
}
