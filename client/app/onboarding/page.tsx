"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Code2, Gamepad2, Skull, Rocket, Sparkles } from "lucide-react";

// Mocking the 4 Nano Banana PFPs (We will store real URLs in Supabase later)
const DEFAULT_PFPS = [
    { id: "pfp1", url: "https://api.dicebear.com/7.x/bottts/svg?seed=nano1", label: "Neon Bot" },
    { id: "pfp2", url: "https://api.dicebear.com/7.x/bottts/svg?seed=nano2", label: "Plasma Core" },
    { id: "pfp3", url: "https://api.dicebear.com/7.x/bottts/svg?seed=nano3", label: "Cyber Punk" },
    { id: "pfp4", url: "https://api.dicebear.com/7.x/bottts/svg?seed=nano4", label: "Vibe Knight" },
];

const INTERESTS = [
    { id: "tech", label: "Deep Tech", icon: <Code2 className="w-5 h-5" /> },
    { id: "gaming", label: "Gaming Arcades", icon: <Gamepad2 className="w-5 h-5" /> },
    { id: "hacking", label: "CyberSec & Hacking", icon: <Skull className="w-5 h-5" /> },
    { id: "startups", label: "Founders & Startups", icon: <Rocket className="w-5 h-5" /> },
];

export default function OnboardingPage() {
    const [step, setStep] = useState(1);
    const [selectedPfp, setSelectedPfp] = useState<string | null>(null);
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

    const handleInterestToggle = (id: string) => {
        setSelectedInterests(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const completeOnboarding = async () => {
        // API call to update user profile in DB would go here
        window.location.href = "/feed";
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

            <div className="glass-panel max-w-2xl w-full rounded-3xl p-8 relative z-10 border border-white/10 shadow-2xl">
                <AnimatePresence mode="wait">

                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="flex flex-col gap-8"
                        >
                            <div className="text-center">
                                <h1 className="text-3xl font-bold text-white mb-2">Configure Your Avatar</h1>
                                <p className="text-muted-foreground">Select your Nano Banana AI-generated PFP.</p>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {DEFAULT_PFPS.map((pfp) => (
                                    <button
                                        key={pfp.id}
                                        onClick={() => setSelectedPfp(pfp.id)}
                                        className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${selectedPfp === pfp.id ? 'border-primary ring-4 ring-primary/30 scale-105' : 'border-white/10 hover:border-white/30 hover:scale-105'}`}
                                    >
                                        <img src={pfp.url} alt={pfp.label} className="w-full h-full object-cover bg-white/5" />
                                        {selectedPfp === pfp.id && (
                                            <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                                                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                                                    <Check className="w-5 h-5" />
                                                </div>
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="flex justify-end mt-4">
                                <button
                                    onClick={() => setStep(2)}
                                    disabled={!selectedPfp}
                                    className="px-8 py-3 rounded-full bg-primary text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-all flex items-center gap-2"
                                >
                                    Next <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="flex flex-col gap-8"
                        >
                            <div className="text-center">
                                <h1 className="text-3xl font-bold text-white mb-2">What's Your Vibe?</h1>
                                <p className="text-muted-foreground">This tunes the GIGAI brainstorming engine.</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {INTERESTS.map((interest) => {
                                    const isSelected = selectedInterests.includes(interest.id);
                                    return (
                                        <button
                                            key={interest.id}
                                            onClick={() => handleInterestToggle(interest.id)}
                                            className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${isSelected ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10'}`}
                                        >
                                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isSelected ? 'bg-primary text-white' : 'bg-white/10 text-muted-foreground'}`}>
                                                {interest.icon}
                                            </div>
                                            <span className={`font-semibold ${isSelected ? 'text-white' : 'text-muted-foreground'}`}>
                                                {interest.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex justify-between mt-4">
                                <button
                                    onClick={() => setStep(1)}
                                    className="px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/5 transition-all"
                                >
                                    Back
                                </button>
                                <button
                                    onClick={completeOnboarding}
                                    disabled={selectedInterests.length === 0}
                                    className="px-8 py-3 rounded-full bg-white text-black font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-200 transition-all flex items-center gap-2"
                                >
                                    Complete Setup <Sparkles className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>
        </div>
    );
}
