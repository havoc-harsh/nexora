"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, ArrowRight } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export function AuthForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { signIn, user, loading } = useAuth();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");

  React.useEffect(() => {
    // Only redirect if we have a user, with a small delay to allow the page to render
    if (!loading && user) {
      const timer = setTimeout(() => {
        router.push("/dashboard");
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [user, loading, router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please enter both your name and email.",
      });
      return;
    }
    signIn("credentials", { callbackUrl: "/dashboard" }, { displayName: name, email });
    toast({ title: "Login Successful", description: "Redirecting you to the dashboard..." });
  };

  const handleGoogleSignIn = async () => {
    try {
      await signIn("google", { callbackUrl: "/dashboard" });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to sign in with Google. Please try again.",
      });
    }
  };

  if (loading || user) {
    return (
      <div className="flex items-center justify-center min-h-[500px]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-slate-400">Authenticating...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Enhanced glow effect */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary/50 via-purple-500/50 to-pink-500/50 blur-xl opacity-30 animate-pulse" />

      <Card className="relative w-full max-w-lg border border-white/10 bg-black/60 shadow-2xl backdrop-blur-xl">
        <CardHeader className="text-center pb-8 pt-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary-foreground backdrop-blur-sm shadow-sm mb-6 mx-auto">
            <Sparkles className="h-4 w-4 animate-pulse text-yellow-300" />
            <span>Gateway to Intelligence</span>
          </div>

          <CardTitle className="text-3xl font-bold text-white mb-3 tracking-tight">
            Initialize Session
          </CardTitle>
          <CardDescription className="text-slate-400 text-lg">
            Enter your credentials to access the neural network.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8 pb-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="name" className="text-sm font-semibold text-slate-300">Identity Name</Label>
              <Input
                id="name"
                placeholder="Required for personalization"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12 text-base border-white/10 bg-white/5 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20 transition-all"
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="email" className="text-sm font-semibold text-slate-300">Comms Link (Email)</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 text-base border-white/10 bg-white/5 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20 transition-all"
              />
            </div>

            <div className="space-y-4 pt-4">
              <Button
                type="submit"
                className="group relative w-full h-12 overflow-hidden rounded-xl bg-primary text-base font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-primary/25"
                onClick={handleLogin}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Access Dashboard
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-0 transition-opacity group-hover:opacity-100" />
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-black/60 px-2 text-slate-500 backdrop-blur-xl">Or connect via</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full h-12 flex items-center gap-3 rounded-xl border-white/10 bg-white/5 text-base font-semibold text-white transition-all hover:bg-white/10 hover:border-white/20"
                onClick={handleGoogleSignIn}
              >
                <FcGoogle className="w-6 h-6" />
                Google Workspace
              </Button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500">
              By accessing, you accept the{" "}
              <a href="#" className="text-primary hover:text-primary/80 font-medium transition-colors">Protocols</a>
              {" "}and{" "}
              <a href="#" className="text-primary hover:text-primary/80 font-medium transition-colors">Privacy Database</a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}