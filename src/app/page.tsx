"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/logo";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { Loader2, ArrowRight, CheckCircle, Star, TrendingUp, Users, BookOpen, Target, Sparkles, Zap, Award, Globe, Shield, Rocket } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
        {/* Superior Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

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

        {/* Orbital Glows */}
        <div className="pointer-events-none absolute left-1/2 top-[-20%] h-[1000px] w-[1000px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />

        {/* Navbar */}
        <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-primary to-purple-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
                <div className="relative">
                  <Logo showText={false} />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-glow transition-all duration-300">Nexora</span>
            </div>

            <div className="flex items-center gap-4">
              <a href="/auth" className="hidden sm:inline-flex text-sm font-medium text-slate-400 hover:text-white transition-colors">Sign in</a>
              <a href="/auth" className="group relative inline-flex h-9 items-center overflow-hidden rounded-full bg-primary px-6 text-sm font-medium text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]">
                <span className="relative z-10 flex items-center gap-2">
                  Get Started
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-20 text-center lg:pt-32">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-8 animate-fade-in-up backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            AI-Powered Career Architect
          </div>

          <h1 className="mx-auto max-w-5xl text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl mb-8 leading-tight">
            Design Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 animate-gradient-x">
              Future Self
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-slate-400 mb-10 leading-relaxed sm:text-xl">
            Experience the next evolution of career guidance. Precision AI analysis meets
            immersive learning pathways to sculpt the professional you are destined to become.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <a href="/auth" className="group relative inline-flex h-14 w-full sm:w-auto items-center justify-center overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
              <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
              <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-8 py-1 text-sm font-medium text-white backdrop-blur-3xl transition-all group-hover:bg-slate-900">
                Start Transformation
                <Sparkles className="ml-2 h-4 w-4" />
              </span>
            </a>

            <a href="#features" className="inline-flex h-14 w-full sm:w-auto items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 text-sm font-medium text-white transition-all hover:bg-white/10 hover:border-white/20 backdrop-blur-sm">
              Explore Intelligence
            </a>
          </div>

          {/* Floating UI Elements / Dashboard Preview */}
          <div className="relative mx-auto max-w-5xl rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl backdrop-blur-sm ring-1 ring-white/10">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/30 to-purple-600/30 blur-lg opacity-30"></div>
            <div className="relative rounded-xl border border-white/10 bg-slate-950/80 overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 bg-white/5">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                </div>
                <div className="text-xs font-mono text-slate-500 uppercase tracking-widest">System Online</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
                {/* Stats Column */}
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/50 transition-colors group">
                    <div className="text-slate-400 text-xs mb-1 uppercase tracking-wider">Skill Velocity</div>
                    <div className="text-2xl font-bold text-white group-hover:text-primary transition-colors flex items-center gap-2">
                      +124% <TrendingUp className="h-4 w-4 text-emerald-500" />
                    </div>
                    <div className="w-full h-1 bg-white/10 rounded-full mt-3 overflow-hidden">
                      <div className="h-full bg-primary w-3/4 rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-purple-500/50 transition-colors group">
                    <div className="text-slate-400 text-xs mb-1 uppercase tracking-wider">Next Milestone</div>
                    <div className="text-lg font-bold text-white mb-2">Senior Architect</div>
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-8 w-8 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-xs text-white">
                          <Users className="h-3 w-3" />
                        </div>
                      ))}
                      <div className="h-8 w-8 rounded-full border-2 border-slate-950 bg-primary/20 flex items-center justify-center text-xs text-white">+5</div>
                    </div>
                  </div>
                </div>

                {/* Main Graph Area */}
                <div className="md:col-span-2 rounded-xl bg-white/5 border border-white/5 p-6 relative overflow-hidden group hover:border-blue-500/30 transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-sm font-semibold text-white">Career Trajectory Projection</h3>
                    <div className="px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs">Optimal</div>
                  </div>

                  {/* Mock Chart */}
                  <div className="flex items-end gap-2 h-32 justify-between px-2">
                    {[30, 45, 35, 60, 55, 75, 65, 80, 70, 90, 85, 100].map((h, i) => (
                      <div key={i} className="w-full bg-white/10 rounded-t-sm relative group/bar hover:bg-primary/50 transition-colors" style={{ height: `${h}%` }}>
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap z-10">
                          Data Point {i + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with Glassmorphism */}
      <section className="py-10 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Active Learners', value: '10K+', icon: Users },
            { label: 'Skills Mapped', value: '500+', icon: Target },
            { label: 'Success Rate', value: '98%', icon: CheckCircle },
            { label: 'Data Points', value: '1M+', icon: Zap },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center text-center group">
              <div className="mb-3 p-3 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-primary/20 group-hover:border-primary/50 transition-all duration-300">
                <stat.icon className="h-6 w-6 text-slate-400 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-3xl font-bold text-white mb-1 group-hover:text-glow transition-all">{stat.value}</h4>
              <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
              Intelligence Built for <span className="text-primary">Dominance</span>
            </h2>
            <p className="text-lg text-slate-400">
              Outpace the competition with tools designed to amplify your potential.
              Our suite features cutting-edge AI analysis and predictive modeling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Adaptive Pathways",
                description: "Dynamic learning routes that evolve in real-time as you master new concepts.",
                icon: Rocket,
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                title: "Predictive Analytics",
                description: "AI that forecasts industry trends and prepares you for the roles of tomorrow.",
                icon: TrendingUp,
                gradient: "from-purple-500 to-pink-500"
              },
              {
                title: "Skill Verification",
                description: "Blockchain-ready credentialing system to prove your mastery instantly.",
                icon: Shield,
                gradient: "from-amber-500 to-orange-500"
              }
            ].map((feature, i) => (
              <div key={i} className="group relative rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.05] transition-all duration-500 hover:-translate-y-2">
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl`} />
                <div className="relative">
                  <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-8 flex items-center text-sm font-medium text-white/50 group-hover:text-white transition-colors cursor-pointer">
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="max-w-4xl mx-auto px-6 relative text-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-transparent via-primary/10 to-transparent blur-3xl -z-10" />

          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8 tracking-tight">
            Ready to <span className="text-primary">Ascend?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Join an elite community of learners shaping the future. Your personalized roadmap is generating...
          </p>

          <a href="/auth" className="inline-flex h-16 items-center justify-center rounded-full bg-white px-10 text-lg font-bold text-slate-900 transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            Begin Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="text-xl font-bold text-white tracking-tight">Nexora</span>
          </div>
          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Nexora. Designed for the Future.
          </div>
          <div className="flex gap-6">
            {['Twitter', 'GitHub', 'LinkedIn'].map((social) => (
              <a key={social} href="#" className="text-slate-500 hover:text-white transition-colors text-sm">{social}</a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
