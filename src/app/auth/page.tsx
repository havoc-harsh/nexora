"use client";

import { AuthForm } from "@/components/auth/AuthForm";
import { Logo } from "@/components/logo";
import { ArrowLeft } from "lucide-react";

export default function AuthPage() {
  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />

      {/* Animated grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          maskImage: "radial-gradient(ellipse at center, black, transparent 80%)",
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary to-purple-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
              <div className="relative">
                <Logo showText={false} />
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Nexora</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" className="inline-flex h-9 items-center rounded-full border border-white/10 bg-white/5 px-4 text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white backdrop-blur-sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </a>
          </div>
        </div>
      </nav>

      {/* Auth Form Section */}
      <section className="relative flex items-center justify-center min-h-screen pt-20 px-4">
        <div className="w-full max-w-md relative z-10">
          <AuthForm />
        </div>
      </section>
    </main>
  );
}