
"use client";

import * as React from "react";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { Loader2, Search, BookOpen, ExternalLink, Globe, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { nsqfPrograms } from "@/lib/nsqfPrograms";
import { Badge } from "@/components/ui/badge";

export default function ProgramsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = React.useState("");

  React.useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  const filteredPrograms = nsqfPrograms.filter(program =>
    program.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-transparent">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <main className="min-h-screen p-4 sm:p-6 lg:p-8 pb-32 container mx-auto max-w-7xl animate-in fade-in zoom-in duration-500">
      <div className="mb-12 text-center">
        <div className="inline-flex items-center gap-2 mb-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/80">
          <BookOpen className="w-4 h-4 text-neon-blue" />
          <span>National Skill Qualification Framework</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-neon-blue drop-shadow-[0_0_15px_rgba(188,19,254,0.5)]">
          Program Database
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore diverse educational pathways and skill development programs.
        </p>
      </div>

      <Card className="mb-8 border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.3)]">
        <CardContent className="p-6">
          <div className="relative group max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              type="search"
              placeholder="Search protocols by title, level, or keyword..."
              className="w-full pl-12 h-14 bg-black/20 border-white/10 text-lg focus-visible:ring-primary/50 transition-all rounded-xl"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-white/10 bg-white/5 backdrop-blur-md overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow className="border-white/10 hover:bg-white/5">
                <TableHead className="text-white font-semibold pl-6 h-14">Program Designation</TableHead>
                <TableHead className="text-white font-semibold text-right pr-6 h-14">Access Portal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPrograms.length > 0 ? filteredPrograms.map((program) => (
                <TableRow key={program.name} className="border-white/10 hover:bg-white/5 transition-colors group">
                  <TableCell className="font-medium text-white/90 pl-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/5 group-hover:bg-primary/20 transition-colors">
                        <Sparkles className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                      </div>
                      {program.name}
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-6 py-4">
                    <a
                      href={program.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-neon-blue transition-colors text-sm font-medium hover:underline decoration-primary/50 underline-offset-4"
                    >
                      Visit Official Site
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={2} className="h-64 text-center">
                    <div className="flex flex-col items-center justify-center opacity-70">
                      <div className="h-16 w-16 mb-4 rounded-full bg-white/5 flex items-center justify-center">
                        <Search className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="text-lg font-medium text-white">No programs found matching criteria</h3>
                      <p className="text-sm text-muted-foreground mt-1">Adjust search parameters to find relevant results.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
