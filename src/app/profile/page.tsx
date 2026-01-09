"use client";

import * as React from "react";
import { Loader2, User, Mail, Phone, Upload, Trash2, Sparkles, Award, Building2, GraduationCap, Github, Linkedin, Globe, MapPin, BookOpen } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ResumeDropzone, ResumeParsedData } from "@/components/resume/ResumeDropzone";
import { useProfile, UserProfile } from "@/hooks/use-profile";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function ProfilePage() {
	const { user, loading } = useAuth();
	const router = useRouter();
	const { toast } = useToast();
	const { profile, saveProfile, loading: profileLoading } = useProfile();

	const [showUploader, setShowUploader] = React.useState(false);

	React.useEffect(() => {
		if (!loading && !user) router.push("/");
	}, [user, loading, router]);


	if (loading || profileLoading) {
		return (
			<div className="flex items-center justify-center min-h-screen bg-transparent">
				<Loader2 className="w-12 h-12 animate-spin text-primary" />
			</div>
		);
	}

	const autofill = (data: ResumeParsedData) => {
		const next: UserProfile = {
			name: data.name || "",
			email: data.email || "",
			phone: data.phone || "",
			skills: data.skills || [],
			education: data.education || [],
			experience: data.experience || [],
		};
		saveProfile(next);
		setShowUploader(false);

		toast({
			title: "Neural Sync Complete",
			description: "Profile metrics updated from uploaded document.",
			duration: 5000
		});
	};

	const onParseError = (message: string) => {
		toast({ variant: "destructive", title: "Parsing Protocol Failed", description: message });
	};

	const clearProfile = () => {
		saveProfile({
			name: "",
			email: "",
			phone: "",
			skills: [],
			education: [],
			experience: [],
		});
		toast({ title: "Profile Reset", description: "Identity parameters cleared." });
	};

	const hasProfile = profile && (profile.name || profile.email || (profile.skills && profile.skills.length > 0));

	return (
		<main className="min-h-screen p-4 sm:p-6 lg:p-8 pb-32 container mx-auto max-w-6xl animate-in fade-in zoom-in duration-500">
			<div className="mb-12 text-center">
				<h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-neon-blue drop-shadow-[0_0_15px_rgba(188,19,254,0.5)]">
					Identity Matrix
				</h1>
				<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
					Manage your professional persona and digital footprint.
				</p>
			</div>

			<div className="grid gap-8">
				{/* Profile Header Card */}
				{hasProfile && (
					<Card className="relative overflow-hidden border-white/10 bg-white/5 backdrop-blur-xl group hover:border-primary/30 transition-all duration-500">
						<div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
						<CardContent className="pt-8 pb-8 px-8">
							<div className="flex flex-col md:flex-row items-center gap-8">
								<div className="relative">
									<div className="absolute inset-0 bg-gradient-to-tr from-primary to-neon-blue rounded-full blur opacity-40 animate-pulse" />
									<Avatar className="h-32 w-32 border-2 border-white/20 relative z-10">
										<AvatarFallback className="text-4xl font-bold bg-black text-white">
											{profile?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U'}
										</AvatarFallback>
									</Avatar>
								</div>

								<div className="flex-1 text-center md:text-left space-y-2">
									<h2 className="text-3xl font-bold text-white tracking-wide">{profile?.name || "Anonymous User"}</h2>
									<div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-white/70">
										{profile?.email && (
											<span className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
												<Mail className="h-3.5 w-3.5 text-primary" />
												{profile.email}
											</span>
										)}
										{profile?.phone && (
											<span className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
												<Phone className="h-3.5 w-3.5 text-neon-blue" />
												{profile.phone}
											</span>
										)}
										<span className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
											<MapPin className="h-3.5 w-3.5 text-neon-purple" />
											Earth, Sector 7
										</span>
									</div>
								</div>

								<div className="flex gap-3">
									<Button variant="outline" size="sm" onClick={() => setShowUploader(true)} className="border-white/10 hover:bg-primary/20 hover:text-white transition-colors">
										<Upload className="h-4 w-4 mr-2" />
										Sync Data
									</Button>
									<Button variant="ghost" size="sm" onClick={clearProfile} className="text-destructive/80 hover:text-destructive hover:bg-destructive/10">
										<Trash2 className="h-4 w-4" />
									</Button>
								</div>
							</div>
						</CardContent>
					</Card>
				)}

				{/* Resume Upload Section */}
				{(!hasProfile || showUploader) && (
					<Card className="border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">
						<CardHeader>
							<CardTitle className="flex items-center gap-2 text-white">
								<Sparkles className="h-5 w-5 text-neon-blue" />
								{hasProfile ? "Data Ingestion" : "Initialize Profile"}
							</CardTitle>
							<CardDescription className="text-white/60">
								{hasProfile
									? "Upload updated documentation to refresh metrics."
									: "Upload resume for automated extraction and profile generation."}
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="bg-black/20 rounded-xl p-2 border border-white/5">
								<ResumeDropzone onParsed={autofill} onError={onParseError} />
							</div>
							{hasProfile && showUploader && (
								<div className="mt-4 text-center">
									<Button variant="ghost" onClick={() => setShowUploader(false)} className="text-white/60 hover:text-white">
										Cancel Operation
									</Button>
								</div>
							)}
						</CardContent>
					</Card>
				)}

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
					{/* Skills Section */}
					{profile?.skills && profile.skills.length > 0 && (
						<Card className="border-white/10 bg-white/5 backdrop-blur-md h-full">
							<CardHeader>
								<CardTitle className="flex items-center gap-2 text-white">
									<Award className="h-5 w-5 text-neon-purple" />
									Technical Competencies
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="flex flex-wrap gap-2">
									{profile.skills.map((skill, index) => (
										<Badge key={index} variant="secondary" className="group text-sm py-1.5 px-3 bg-white/5 text-white/90 border border-white/10 hover:bg-primary/20 hover:border-primary/40 transition-all duration-300 backdrop-blur-sm cursor-default">
											<span className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary mr-2 transition-colors" />
											{skill}
										</Badge>
									))}
								</div>
							</CardContent>
						</Card>
					)}

					{/* Experience Section */}
					{profile?.experience && profile.experience.length > 0 && (
						<Card className="border-white/10 bg-white/5 backdrop-blur-md h-full">
							<CardHeader>
								<CardTitle className="flex items-center gap-2 text-white">
									<Building2 className="h-5 w-5 text-neon-blue" />
									Professional History
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="space-y-4">
									{profile.experience.map((exp, index) => (
										<div key={index} className="p-4 rounded-xl bg-black/20 border border-white/5 hover:border-white/20 transition-colors group relative overflow-hidden">
											<div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
											<div className="text-sm text-white/90 leading-relaxed">{exp}</div>
										</div>
									))}
								</div>
							</CardContent>
						</Card>
					)}

					{/* Education Section */}
					{profile?.education && profile.education.length > 0 && (
						<Card className="border-white/10 bg-white/5 backdrop-blur-md h-full lg:col-span-2">
							<CardHeader>
								<CardTitle className="flex items-center gap-2 text-white">
									<GraduationCap className="h-5 w-5 text-primary" />
									Academic Verification
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="grid md:grid-cols-2 gap-4">
									{profile.education.map((edu, index) => (
										<div key={index} className="p-4 rounded-xl bg-black/20 border border-white/5 hover:border-white/20 transition-colors flex items-start gap-4">
											<div className="p-2 rounded-lg bg-white/5">
												<BookOpen className="w-5 h-5 text-muted-foreground" />
											</div>
											<div className="text-sm text-white/90 leading-relaxed pt-1">{edu}</div>
										</div>
									))}
								</div>
							</CardContent>
						</Card>
					)}
				</div>

				{/* Empty State */}
				{!hasProfile && !showUploader && (
					<Card className="border-dashed border-2 border-white/10 bg-transparent">
						<CardContent className="py-24 text-center">
							<div className="mx-auto w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 animate-pulse">
								<User className="h-10 w-10 text-white/40" />
							</div>
							<h3 className="text-2xl font-bold text-white mb-2">No Identity Found</h3>
							<p className="text-muted-foreground max-w-md mx-auto mb-8 text-lg">
								Upload resume to initialize neural profile generation.
							</p>
							<Button onClick={() => setShowUploader(true)} size="lg" className="px-8 shadow-[0_0_20px_rgba(188,19,254,0.3)]">
								<Upload className="h-5 w-5 mr-2" />
								Initialize Upload
							</Button>
						</CardContent>
					</Card>
				)}
			</div>
		</main>
	);
}
