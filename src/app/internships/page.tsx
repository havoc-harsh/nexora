"use client";

import * as React from "react";
import {
  Loader2,
  Search,
  Filter,
  MapPin,
  Clock,
  DollarSign,
  ExternalLink,
  GraduationCap,
  Code,
  Building2,
  Users,
  Star,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

// Sample internship data (fallback)
const sampleInternships = [
  {
    id: 1,
    title: "Frontend Development Intern",
    company: "TechCorp Solutions",
    location: "Remote",
    duration: "3 months",
    mode: "Remote",
    salary: "₹15,000/month",
    skills: ["React", "JavaScript", "HTML", "CSS"],
    education: "Computer Science",
    requirements: "Basic knowledge of web development, portfolio projects",
    description: "Join our frontend team to work on cutting-edge web applications using React and modern JavaScript frameworks.",
    officialLink: "https://techcorp.com/careers",
    rating: 4.8,
    applicants: 245,
    posted: "2 days ago",
    category: "Development"
  },
  {
    id: 2,
    title: "Data Science Intern",
    company: "DataFlow Analytics",
    location: "Bangalore",
    duration: "6 months",
    mode: "Hybrid",
    salary: "₹20,000/month",
    skills: ["Python", "Machine Learning", "SQL", "Statistics"],
    education: "Data Science",
    requirements: "Python programming, statistics knowledge, GitHub profile",
    description: "Work with our data science team on real-world machine learning projects and data analysis.",
    officialLink: "https://dataflow.com/internships",
    rating: 4.6,
    applicants: 189,
    posted: "1 week ago",
    category: "Data Science"
  },
  {
    id: 3,
    title: "UI/UX Design Intern",
    company: "DesignStudio Pro",
    location: "Mumbai",
    duration: "4 months",
    mode: "On-site",
    salary: "₹12,000/month",
    skills: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping"],
    education: "Design",
    requirements: "Design portfolio, Figma experience, creative thinking",
    description: "Create beautiful and functional user interfaces for our mobile and web applications.",
    officialLink: "https://designstudio.com/jobs",
    rating: 4.7,
    applicants: 156,
    posted: "3 days ago",
    category: "Design"
  },
  {
    id: 4,
    title: "Backend Development Intern",
    company: "CloudTech Innovations",
    location: "Delhi",
    duration: "5 months",
    mode: "Hybrid",
    salary: "₹18,000/month",
    skills: ["Node.js", "Python", "MongoDB", "AWS"],
    education: "Computer Science",
    requirements: "Backend development experience, database knowledge, API design",
    description: "Build scalable backend systems and APIs for our cloud-based applications.",
    officialLink: "https://cloudtech.com/careers",
    rating: 4.9,
    applicants: 312,
    posted: "5 days ago",
    category: "Development"
  },
  {
    id: 5,
    title: "Digital Marketing Intern",
    company: "GrowthHackers Inc",
    location: "Remote",
    duration: "3 months",
    mode: "Remote",
    salary: "₹10,000/month",
    skills: ["Social Media", "SEO", "Google Analytics", "Content Creation"],
    education: "Marketing",
    requirements: "Social media experience, analytical skills, creative writing",
    description: "Drive our digital marketing campaigns and help grow our online presence.",
    officialLink: "https://growthhackers.com/internships",
    rating: 4.4,
    applicants: 98,
    posted: "1 day ago",
    category: "Marketing"
  },
  {
    id: 6,
    title: "Mobile App Development Intern",
    company: "AppCraft Studios",
    location: "Pune",
    duration: "4 months",
    mode: "On-site",
    salary: "₹16,000/month",
    skills: ["React Native", "Flutter", "iOS", "Android"],
    education: "Computer Science",
    requirements: "Mobile development experience, app store knowledge, cross-platform development",
    description: "Develop innovative mobile applications for iOS and Android platforms.",
    officialLink: "https://appcraft.com/jobs",
    rating: 4.5,
    applicants: 203,
    posted: "4 days ago",
    category: "Development"
  }
];

export default function InternshipsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [searchSkills, setSearchSkills] = React.useState("");
  const [searchEducation, setSearchEducation] = React.useState("");
  const [filteredInternships, setFilteredInternships] = React.useState(sampleInternships);
  const [selectedInternship, setSelectedInternship] = React.useState<any>(null);
  const [isSearching, setIsSearching] = React.useState(false);
  const [searchSummary, setSearchSummary] = React.useState("");
  const [suggestions, setSuggestions] = React.useState([]);
  const [showApplyDialog, setShowApplyDialog] = React.useState(false);
  const [coverLetter, setCoverLetter] = React.useState("");
  const [isApplying, setIsApplying] = React.useState(false);
  const [filters, setFilters] = React.useState({
    duration: "all",
    mode: "all",
    salaryRange: "all",
    category: "all"
  });

  React.useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  const handleSearch = async () => {
    if (!searchSkills.trim() && !searchEducation.trim()) {
      toast({
        title: "Search Required",
        description: "Please enter your skills or education background to search for internships.",
        variant: "destructive"
      });
      return;
    }

    setIsSearching(true);

    try {
      const response = await fetch('/api/internships/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          skills: searchSkills,
          education: searchEducation,
          filters: filters,
          userProfile: {
            experience: "Entry Level", // This could come from user profile
            location: "India", // This could come from user profile
            availability: "Immediate"
          }
        }),
      });

      const result = await response.json();
      console.log("Search API response:", result);

      if (result.success) {
        console.log("Setting internships:", result.data.internships);
        setFilteredInternships(result.data.internships);
        setSearchSummary(result.data.searchSummary);
        setSuggestions(result.data.suggestions);

        toast({
          title: "AI Search Complete",
          description: `Found ${result.data.internships.length} personalized internship matches!`,
        });
      } else {
        throw new Error(result.error || 'Search failed');
      }
    } catch (error) {
      console.error('Search error:', error);

      // Fallback to sample data
      setFilteredInternships(sampleInternships);
      setSearchSummary("Using sample data due to search error.");
      setSuggestions([]);

      toast({
        title: "Search Error",
        description: "Using sample internships. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleApplyInternship = async (internship: any) => {
    setSelectedInternship(internship);
    setShowApplyDialog(true);
  };

  const submitApplication = async () => {
    if (!selectedInternship || !user) return;

    setIsApplying(true);

    try {
      const response = await fetch('/api/internships/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          internshipId: selectedInternship.id,
          userId: user?.email || "unknown",
          userEmail: user.email,
          userName: user.displayName || "User",
          userSkills: searchSkills.split(',').map(s => s.trim()).filter(s => s),
          userEducation: searchEducation,
          coverLetter: coverLetter,
          applicationDate: new Date().toISOString(),
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Application Submitted!",
          description: `Your application to ${selectedInternship.company} has been submitted successfully.`,
        });

        setShowApplyDialog(false);
        setCoverLetter("");
        setSelectedInternship(null);
      } else {
        throw new Error(result.error || 'Application failed');
      }
    } catch (error) {
      console.error('Application error:', error);
      toast({
        title: "Application Failed",
        description: "There was an error submitting your application. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsApplying(false);
    }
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
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-neon-blue drop-shadow-[0_0_15px_rgba(188,19,254,0.5)]">
          Opportunity Nexus
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover internships curated by our neural network to match your skill matrix.
        </p>
      </div>

      {/* Search Section */}
      <Card className="mb-12 border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.3)] hover:border-white/20 transition-all duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl font-semibold text-white">
            <Search className="h-5 w-5 text-primary" />
            Initialize Criteria
          </CardTitle>
          <CardDescription className="text-muted-foreground/80">
            Input your current capabilities and academic background for optimal matching.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="skills" className="text-white/90">Skills (comma-separated)</Label>
              <div className="relative group">
                <Code className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  id="skills"
                  placeholder="e.g., React, JavaScript, Python"
                  value={searchSkills}
                  onChange={(e) => setSearchSkills(e.target.value)}
                  className="pl-9 bg-black/20 border-white/10 focus-visible:ring-primary/50"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="education" className="text-white/90">Education Background</Label>
              <div className="relative group">
                <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  id="education"
                  placeholder="e.g., Computer Science, Data Science"
                  value={searchEducation}
                  onChange={(e) => setSearchEducation(e.target.value)}
                  className="pl-9 bg-black/20 border-white/10 focus-visible:ring-primary/50"
                />
              </div>
            </div>
          </div>

          <Separator className="bg-white/10" />

          {/* Filters */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white/80">
              <Filter className="h-4 w-4" />
              <span className="font-medium text-sm uppercase tracking-wide">Refinement Protocols</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Duration</Label>
                <Select value={filters.duration} onValueChange={(value) => setFilters(prev => ({ ...prev, duration: value }))}>
                  <SelectTrigger className="bg-black/20 border-white/10 text-white">
                    <SelectValue placeholder="Duration" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/90 border-white/10 text-white backdrop-blur-xl">
                    <SelectItem value="all">All Durations</SelectItem>
                    <SelectItem value="short">Short (≤3 months)</SelectItem>
                    <SelectItem value="medium">Medium (3-6 months)</SelectItem>
                    <SelectItem value="long">Long (&gt;6 months)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Mode</Label>
                <Select value={filters.mode} onValueChange={(value) => setFilters(prev => ({ ...prev, mode: value }))}>
                  <SelectTrigger className="bg-black/20 border-white/10 text-white">
                    <SelectValue placeholder="Mode" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/90 border-white/10 text-white backdrop-blur-xl">
                    <SelectItem value="all">All Modes</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="on-site">On-site</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Category</Label>
                <Select value={filters.category} onValueChange={(value) => setFilters(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger className="bg-black/20 border-white/10 text-white">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/90 border-white/10 text-white backdrop-blur-xl">
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="development">Development</SelectItem>
                    <SelectItem value="data science">Data Science</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Salary Range</Label>
                <Select value={filters.salaryRange} onValueChange={(value) => setFilters(prev => ({ ...prev, salaryRange: value }))}>
                  <SelectTrigger className="bg-black/20 border-white/10 text-white">
                    <SelectValue placeholder="Salary" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/90 border-white/10 text-white backdrop-blur-xl">
                    <SelectItem value="all">All Ranges</SelectItem>
                    <SelectItem value="low">₹10k-15k</SelectItem>
                    <SelectItem value="medium">₹15k-20k</SelectItem>
                    <SelectItem value="high">₹20k+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Button onClick={handleSearch} className="w-full md:w-auto h-11 px-8 shadow-[0_0_15px_rgba(188,19,254,0.4)]" disabled={isSearching}>
            {isSearching ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Scanning Database...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Execute Search
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Search Summary */}
      {searchSummary && (
        <Card className="mb-8 border-primary/20 bg-primary/5 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Sparkles className="h-5 w-5" />
              Query Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-white/90 mb-4 leading-relaxed">{searchSummary}</p>
            {suggestions.length > 0 && (
              <div className="space-y-2 bg-white/5 p-4 rounded-lg">
                <h4 className="font-semibold text-white text-sm">Optimization Suggestions:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Results Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Opportunities</h2>
          <Badge variant="outline" className="border-white/20 text-white px-3 py-1">{filteredInternships.length} matches found</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInternships.map((internship) => (
            <Card key={internship.id} className="group border-white/10 bg-white/5 backdrop-blur-md hover:scale-[1.02] hover:bg-white/10 hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg font-bold text-white group-hover:text-primary transition-colors">{internship.title}</CardTitle>
                    <CardDescription className="flex items-center gap-1 text-white/70">
                      <Building2 className="h-4 w-4" />
                      {internship.company}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="bg-white/10 text-white/90 border-white/5">{internship.category}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground/80">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{internship.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{internship.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90 font-medium">
                    <DollarSign className="h-3.5 w-3.5" />
                    <span>{internship.salary}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5" />
                    <span>{internship.applicants}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-medium text-white">{internship.rating}</span>
                    <span className="text-xs text-muted-foreground">({internship.posted})</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {internship.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-[10px] border-white/10 text-white/70">
                        {skill}
                      </Badge>
                    ))}
                    {internship.skills.length > 3 && (
                      <Badge variant="outline" className="text-[10px] border-white/10 text-white/70">
                        +{internship.skills.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                <Separator className="bg-white/5" />

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleApplyInternship(internship)}
                    className="flex-1"
                    variant="default"
                  >
                    Apply Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredInternships.length === 0 && (
          <Card className="text-center py-16 border-white/5 bg-white/5 border-dashed">
            <CardContent>
              <div className="h-20 w-20 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                <Search className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">No matches in current sector</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                No internships found matching your specified criteria. Try broadening your filter parameters.
              </p>
              <Button variant="outline" onClick={() => {
                setSearchSkills("");
                setSearchEducation("");
                setFilters({ duration: "all", mode: "all", salaryRange: "all", category: "all" });
                setFilteredInternships(sampleInternships);
              }}>
                Reset Criteria
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Application Dialog */}
      <Dialog open={showApplyDialog} onOpenChange={setShowApplyDialog}>
        <DialogContent className="max-w-2xl bg-card border-white/10 backdrop-blur-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Apply for {selectedInternship?.title}</DialogTitle>
            <DialogDescription className="text-lg">
              {selectedInternship?.company} • {selectedInternship?.location}
            </DialogDescription>
          </DialogHeader>

          {selectedInternship && (
            <div className="space-y-6 mt-4">
              <div className="grid grid-cols-2 gap-4 text-sm p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="space-y-1">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">Duration</span>
                  <p className="text-white font-medium">{selectedInternship.duration}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">Mode</span>
                  <p className="text-white font-medium">{selectedInternship.mode}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">Salary</span>
                  <p className="text-white font-medium">{selectedInternship.salary}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">Rating</span>
                  <p className="text-white font-medium">{selectedInternship.rating}/5</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cover-letter">Cover Letter (Optional)</Label>
                <Textarea
                  id="cover-letter"
                  placeholder="Tell the company why you're interested in this internship and what you can bring to the role..."
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows={4}
                  className="bg-black/20 border-white/10 focus-visible:ring-primary/50"
                />
              </div>

              <div className="flex gap-3 justify-end pt-4">
                <Button variant="ghost" onClick={() => setShowApplyDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={submitApplication} disabled={isApplying}>
                  {isApplying ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Submit Application
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
