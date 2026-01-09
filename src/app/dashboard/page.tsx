
"use client";

import * as React from "react";
import {
  Loader2,
  Sparkles,
  BarChart3,
  Target,
  Zap
} from "lucide-react";
import { LearnerProfileForm, FormSchema } from "@/components/dashboard/learner-profile-form";
import { generatePathwaysAction } from "@/app/actions";
import type { GeneratePersonalizedTrainingPathwaysOutput } from "@/ai/flows/generate-personalized-training-pathways";
import { useToast } from "@/hooks/use-toast";
import { PathwayDisplay } from "@/components/dashboard/pathway-display";
import { PathwayFlowchart } from "@/components/dashboard/pathway-flowchart";
import { DifficultyFeedback } from "@/components/dashboard/difficulty-feedback";
import { ProgressTracker } from "@/components/dashboard/progress-tracker";
import { DashboardHeader } from "@/components/dashboard/header";
import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profile";
import { useRouter } from "next/navigation";
import type { Pathway } from "@/lib/types";
import { Card } from "@/components/ui/card";

function transformAiDataToPathways(data: GeneratePersonalizedTrainingPathwaysOutput): Pathway[] {
  return data.trainingPathways.map((pathway, index) => ({
    id: `pathway-${index}`,
    courses: pathway.courses.map(course => ({
      name: typeof course === 'string' ? course : course.name,
      completed: false,
      ...(course.substeps ? { substeps: course.substeps } : {})
    })),
    microCredentials: pathway.microCredentials.map(name => ({ name, completed: false })),
    certifications: pathway.certifications.map(name => ({ name, completed: false })),
    onTheJobTraining: pathway.onTheJobTraining.map(name => ({ name, completed: false })),
  }));
}


export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [aiData, setAiData] = React.useState<GeneratePersonalizedTrainingPathwaysOutput | null>(null);
  const [pathways, setPathways] = React.useState<Pathway[] | null>(null);
  const [showDifficultyFeedback, setShowDifficultyFeedback] = React.useState(false);
  const [showFlowchart, setShowFlowchart] = React.useState(false);
  const [currentFormData, setCurrentFormData] = React.useState<FormSchema | null>(null);
  const [completedPathways, setCompletedPathways] = React.useState<Set<string>>(new Set());

  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  // Load from LocalStorage on mount
  React.useEffect(() => {
    if (user && user.email) {
      const savedAiData = localStorage.getItem(`nexora_ai_data_${user.email}`);
      const savedPathways = localStorage.getItem(`nexora_pathways_${user.email}`);
      const savedCompleted = localStorage.getItem(`nexora_completed_${user.email}`);

      if (savedAiData) setAiData(JSON.parse(savedAiData));
      if (savedPathways) {
        setPathways(JSON.parse(savedPathways));
        setShowFlowchart(true);
      }
      if (savedCompleted) setCompletedPathways(new Set(JSON.parse(savedCompleted)));
    }
  }, [user]);

  // Save to LocalStorage whenever state changes
  React.useEffect(() => {
    if (user && user.email && aiData) {
      localStorage.setItem(`nexora_ai_data_${user.email}`, JSON.stringify(aiData));
    }
    if (user && user.email && pathways) {
      localStorage.setItem(`nexora_pathways_${user.email}`, JSON.stringify(pathways));
    }
    if (user && user.email) {
      localStorage.setItem(`nexora_completed_${user.email}`, JSON.stringify(Array.from(completedPathways)));
    }
  }, [user, aiData, pathways, completedPathways]);


  const handleFormSubmit = async (values: FormSchema) => {
    setIsLoading(true);
    // don't clear immediate state to allow seamless transition if needed, or clear if you want fresh start
    // keeping it clear for "Generate" behavior usually implies new generation
    setAiData(null);
    setPathways(null);
    setShowDifficultyFeedback(false);
    setShowFlowchart(false);
    setCurrentFormData(values);

    try {
      const result = await generatePathwaysAction(values);
      setAiData(result);
      if (result && result.trainingPathways) {
        const newPathways = transformAiDataToPathways(result);
        setPathways(newPathways);
        setShowFlowchart(true);
        setShowDifficultyFeedback(true);
        toast({
          title: "Pathways Generated",
          description: "Your personalized career pathways are ready.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "An Error Occurred",
          description: "AI response was not in the expected format.",
        });
      }
    } catch (error) {
      console.error("Error generating pathways:", error);
      toast({
        variant: "destructive",
        title: "An Error Occurred",
        description: "Failed to generate pathways. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDifficultySelected = async (difficulty: string) => {
    if (!currentFormData) return;

    setIsLoading(true);
    setShowDifficultyFeedback(false);

    try {
      const result = await generatePathwaysAction(currentFormData, difficulty as any);
      setAiData(result);
      if (result && result.trainingPathways) {
        const newPathways = transformAiDataToPathways(result);
        setPathways(newPathways);
        setShowFlowchart(true);
        toast({
          title: "Pathways Regenerated",
          description: `Your pathways have been adjusted for ${difficulty} level.`,
        });
      }
    } catch (error) {
      console.error("Error regenerating pathways:", error);
      toast({
        variant: "destructive",
        title: "An Error Occurred",
        description: "Failed to regenerate pathways. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = () => {
    setShowDifficultyFeedback(false);
    setShowFlowchart(true);
  };

  const handleToggleComplete = (pathwayIndex: number, itemType: keyof Omit<Pathway, 'id'>, itemIndex: number) => {
    let toastData: { title: string; description: string; duration?: number } | null = null;
    setPathways(prevPathways => {
      if (!prevPathways) return null;
      const newPathways = [...prevPathways];
      // Deep copy to ensure state update triggers properly
      newPathways[pathwayIndex] = {
        ...newPathways[pathwayIndex],
        [itemType]: [...newPathways[pathwayIndex][itemType]]
      };

      const item = newPathways[pathwayIndex][itemType][itemIndex];
      // Toggle completion status on the item
      const newItem = { ...item, completed: !item.completed };
      newPathways[pathwayIndex][itemType][itemIndex] = newItem;

      const wasCompleted = item.completed;

      // Check if entire pathway is complete
      const pathway = newPathways[pathwayIndex];
      const allItems = [
        ...pathway.courses,
        ...pathway.microCredentials,
        ...pathway.certifications,
        ...pathway.onTheJobTraining,
      ];
      const isPathwayComplete = allItems.every(i => i.completed);

      // We rely on 'wasCompleted' which captured the state BEFORE the toggle.
      // So if it WAS completed, now it is NOT. If it WAS NOT, now it IS.

      if (!wasCompleted) { // It is now completed
        if (isPathwayComplete && !completedPathways.has(pathway.id)) {
          setCompletedPathways(prev => new Set([...prev, pathway.id]));
          toastData = {
            title: "🏆 Pathway Complete!",
            description: `Congratulations! You've completed the entire pathway \"${pathway.id}\"!`,
            duration: 5000,
          };
        } else {
          toastData = {
            title: "🎉 Great job!",
            description: `You've completed \"${newItem.name}\"! Keep up the excellent work.`,
            duration: 3000,
          };
        }
      } else { // It is now un-completed
        if (completedPathways.has(pathway.id)) {
          setCompletedPathways(prev => {
            const newSet = new Set(prev);
            newSet.delete(pathway.id);
            return newSet;
          });
        }
        toastData = {
          title: "Item unchecked",
          description: `\"${newItem.name}\" has been marked as incomplete.`,
          duration: 2000,
        };
      }

      return newPathways;
    });

    if (toastData) {
      toast(toastData);
    }
  };

  // Calculate Progress accurately based on items, not just pathways
  const calculateProgress = () => {
    if (!pathways || pathways.length === 0) return 0;

    let totalItems = 0;
    let completedItems = 0;

    pathways.forEach(pathway => {
      const items = [
        ...pathway.courses,
        ...pathway.microCredentials,
        ...pathway.certifications,
        ...pathway.onTheJobTraining
      ];
      totalItems += items.length;
      completedItems += items.filter(i => i.completed).length;
    });

    return totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);
  };


  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-transparent">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }


  return (
    <main className="min-h-screen p-4 sm:p-6 lg:p-8 pb-32 container mx-auto max-w-7xl animate-in fade-in zoom-in duration-500">
      <DashboardHeader />

      {/* Quick Stats Row - Bento Grid Style */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 mb-8">
        <Card className="p-6 border-white/10 bg-white/5 backdrop-blur-xl flex flex-col justify-between hover:scale-[1.02] transition-transform">
          <div className="flex items-center gap-3 text-primary mb-2">
            <Zap className="w-5 h-5" />
            <h3 className="font-semibold">Current Streak</h3>
          </div>
          <p className="text-3xl font-bold text-white tracking-wider">3 Days</p>
          <p className="text-xs text-muted-foreground mt-1">Keep the momentum going!</p>
        </Card>

        <Card className="p-6 border-white/10 bg-white/5 backdrop-blur-xl flex flex-col justify-between hover:scale-[1.02] transition-transform">
          <div className="flex items-center gap-3 text-neon-blue mb-2">
            <Target className="w-5 h-5" />
            <h3 className="font-semibold">Active Goals</h3>
          </div>
          <p className="text-3xl font-bold text-white tracking-wider">{pathways ? pathways.length : 0}</p>
          <p className="text-xs text-muted-foreground mt-1">Pathways in progress</p>
        </Card>

        <Card className="p-6 border-white/10 bg-white/5 backdrop-blur-xl flex flex-col justify-between hover:scale-[1.02] transition-transform">
          <div className="flex items-center gap-3 text-neon-purple mb-2">
            <BarChart3 className="w-5 h-5" />
            <h3 className="font-semibold">Completion Rate</h3>
          </div>
          <p className="text-3xl font-bold text-white tracking-wider">
            {calculateProgress()}%
          </p>
          <p className="text-xs text-muted-foreground mt-1">Overall progress</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-6 border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Mission Control
              </h2>
            </div>
            <LearnerProfileForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </Card>

          <div className="mt-8">
            {isLoading && (
              <div className="flex flex-col gap-4 p-8 border border-primary/20 rounded-xl bg-primary/5 items-center justify-center text-center">
                <div className="relative">
                  <div className="absolute inset-0 animate-ping rounded-full bg-primary/20"></div>
                  <Loader2 className="w-12 h-12 animate-spin text-primary relative z-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">Analyzing Trajectory...</h3>
                  <p className="text-muted-foreground">Quantum algorithms are calculating your optimal path.</p>
                </div>
              </div>
            )}

            {showFlowchart && aiData && pathways && (
              <div className="space-y-8 animate-in slide-in-from-bottom-10 fade-in duration-700">
                <PathwayFlowchart
                  pathways={pathways}
                  onToggleComplete={handleToggleComplete}
                />
              </div>
            )}

            {showDifficultyFeedback && aiData && pathways && (
              <DifficultyFeedback
                onDifficultySelected={handleDifficultySelected}
                onRegenerate={handleRegenerate}
                isRegenerating={isLoading}
              />
            )}

            {!showDifficultyFeedback && !showFlowchart && !isLoading && (
              <div className="flex flex-col items-center justify-center text-center p-12 border border-dashed border-white/10 rounded-xl bg-white/5 mt-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(188,19,254,0.3)]">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">Awaiting Directives</h3>
                <p className="text-muted-foreground max-w-md">Initiate the sequence above to generate your custom career optimization protocol.</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <ProgressTracker pathways={pathways} />
          </div>
        </div>


      </div>
    </main>
  );
}
