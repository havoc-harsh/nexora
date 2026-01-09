
"use client";

import * as React from "react";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { Loader2, Briefcase, Search, Sparkles, Wand2, DollarSign, Lightbulb, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { getJobInsightsAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { GetJobMarketInsightsOutput } from "@/ai/flows/get-job-market-insights";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";


const formSchema = z.object({
  jobTitle: z.string().min(3, {
    message: "Please enter a job title (e.g., 'Software Engineer').",
  }),
});


const InsightCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
  <Card className="h-full border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-colors">
    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
      <div className="p-2 rounded-full bg-white/5 border border-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)]">
        {icon}
      </div>
      <CardTitle className="text-base font-semibold text-white">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      {children}
    </CardContent>
  </Card>
);

const InsightsDisplay = ({ data }: { data: GetJobMarketInsightsOutput }) => (
  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-10 fade-in duration-700">
    <InsightCard icon={<DollarSign className="h-6 w-6 text-neon-blue" />} title="Average Salary">
      <p className="text-3xl font-bold text-white tracking-wide">{data.averageSalary}</p>
      <p className="text-xs text-muted-foreground mt-2">Based on global market data.</p>
    </InsightCard>

    <InsightCard icon={<Lightbulb className="h-6 w-6 text-neon-purple" />} title="Required Skills">
      <div className="flex flex-wrap gap-2">
        {data.requiredSkills.slice(0, 5).map(skill => (
          <Badge key={skill} variant="secondary" className="bg-white/10 text-white hover:bg-white/20 border-white/10">{skill}</Badge>
        ))}
        {data.requiredSkills.length > 5 && (
          <Badge variant="outline" className="border-white/20 text-muted-foreground">+{data.requiredSkills.length - 5}</Badge>
        )}
      </div>
    </InsightCard>

    <InsightCard icon={<TrendingUp className="h-6 w-6 text-primary" />} title="Future Outlook">
      <p className="text-muted-foreground leading-relaxed">{data.futureOutlook}</p>
    </InsightCard>
  </div>
);

const InsightsSkeleton = () => (
  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
    {[1, 2, 3].map((i) => (
      <Card key={i} className="border-white/5 bg-white/5">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
          <Skeleton className="h-10 w-10 rounded-full bg-white/10" />
          <Skeleton className="h-5 w-32 bg-white/10" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-24 mb-2 bg-white/10" />
          <Skeleton className="h-3 w-full bg-white/10" />
        </CardContent>
      </Card>
    ))}
  </div>
);


export default function JobsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [insights, setInsights] = React.useState<GetJobMarketInsightsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobTitle: "",
    },
  });

  React.useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setInsights(null);
    try {
      const result = await getJobInsightsAction(values);
      setInsights(result);
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch job insights. Please try again."
      })
    } finally {
      setIsLoading(false);
    }
  }


  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-transparent">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <main className="min-h-screen p-4 sm:p-6 lg:p-8 pb-32 container mx-auto max-w-6xl animate-in fade-in zoom-in duration-500">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-neon-blue drop-shadow-[0_0_15px_rgba(188,19,254,0.5)]">
          Market Intelligence
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Access real-time career data powered by our predictive neural network.
        </p>
      </div>

      <Card className="max-w-3xl mx-auto border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.3)]">
        <CardContent className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-center gap-4">
              <FormField
                control={form.control}
                name="jobTitle"
                render={({ field }) => (
                  <FormItem className="flex-1 w-full">
                    <FormControl>
                      <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                          placeholder="Enter target role (e.g. 'Cybersecurity Analyst')..."
                          className="pl-10 h-12 bg-black/20 border-white/10 text-lg focus-visible:ring-primary/50"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg" className="w-full sm:w-auto h-12 px-8">
                {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Wand2 className="mr-2" />}
                Analyze
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && <InsightsSkeleton />}

      {insights ? <InsightsDisplay data={insights} /> : !isLoading && (
        <div className="mt-16 flex flex-col items-center justify-center text-center opacity-70">
          <div className="h-24 w-24 rounded-full bg-white/5 flex items-center justify-center mb-6 animate-pulse">
            <Sparkles className="w-10 h-10 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground max-w-md">
            Systems ready. Awaiting input for market analysis.
          </p>
        </div>
      )}
    </main>
  );
}
