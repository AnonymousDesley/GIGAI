"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download, Sparkles, Bot } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="w-full bg-white text-black font-sans selection:bg-black selection:text-white">

      {/* HERO WRAPPER */}
      <div className="relative w-full min-h-screen overflow-hidden bg-[#207b73] text-white">

        {/* Background Image with blur and top-edge gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="/cool_background.jpg"
            alt="Background"
            className="w-full h-full object-cover blur-[10px]"
          />
          <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-black/80 to-transparent"></div>
        </div>

        {/* Navigation */}
        <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-10 relative">
          <div className="flex items-center gap-2">
            <Bot className="w-8 h-8 text-white" />
            <span className="text-xl font-black tracking-tight" style={{ fontFamily: 'var(--font-inter)' }}>GIGAI</span>
          </div>

          <div className="hidden md:flex gap-8 items-center font-bold text-sm">
            <Link href="#discover" className="hover:underline hover:text-white/80 transition-colors">Discover</Link>
            <Link href="#safety" className="hover:underline hover:text-white/80 transition-colors">Safety</Link>
            <Link href="#support" className="hover:underline hover:text-white/80 transition-colors">Support</Link>
            <Link href="#blog" className="hover:underline hover:text-white/80 transition-colors">Blog</Link>
            <Link href="#developers" className="hover:underline hover:text-white/80 transition-colors">Developers</Link>
          </div>

          <div className="flex gap-4 items-center">
            <Link
              href="/api/auth/signin"
              className="px-4 py-2 rounded-full bg-white text-[#207b73] text-sm font-bold hover:bg-zinc-100 hover:shadow-lg transition-all"
            >
              Log In
            </Link>
          </div>
        </nav>

        {/* Hero Content */}
        <main className="w-full max-w-7xl mx-auto px-6 pt-16 pb-32 flex flex-col items-center md:items-start text-center md:text-left relative z-10">

          {/* Organized Avatars (Discord Style tight grouping) */}
          <div className="absolute top-[40%] text-center -translate-y-1/2 right-10 w-[55%] h-[500px] hidden lg:flex items-end justify-center pointer-events-none z-0">

            {/* Hacker Guy Sitting (Left side of the group) */}
            <motion.img
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              src="/hacker_guy.png"
              alt="Hacker Guy"
              className="w-[380px] drop-shadow-2xl object-contain z-10 -mr-20 translate-y-10"
            />

            {/* Robot Mascot (Center, floating slightly higher) */}
            <motion.img
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: [0, -15, 0], opacity: 1 }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              src="/robot_mascot.png"
              alt="Robot Mascot"
              className="w-[220px] drop-shadow-2xl object-contain z-30 -translate-y-8"
            />

            {/* Coder Girl Standing (Right side of the group) */}
            <motion.img
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              src="/coder_girl.png"
              alt="Coder Girl"
              className="w-[320px] drop-shadow-2xl object-contain z-20 -ml-16 translate-y-4"
            />
          </div>

          <div className="max-w-2xl relative z-20 mt-12 md:mt-24 pointer-events-auto">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter leading-[0.9] mb-8 uppercase"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              CREATE APPS<br />
              THAT ARE ALL<br />
              FUN & GAMES
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg md:text-xl font-medium leading-relaxed max-w-xl mb-12"
            >
              GIGAI is great for brainstorming architectures and chilling
              with vibe coders, or even building an open-source movement.
              Customize your own workspace to think, code, and hang out.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-6 w-full justify-center md:justify-start"
            >
              <Link
                href="/onboarding"
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-zinc-100 hover:shadow-xl transition-all"
              >
                <Download className="w-6 h-6" />
                Start For Windows
              </Link>
              <Link
                href="/api/auth/signin"
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#185e57] text-white font-bold text-lg hover:bg-[#124b45] hover:shadow-xl transition-all"
              >
                Open GIGAI in your browser
              </Link>
            </motion.div>
          </div>
        </main>
      </div>

      {/* Feature Section with White Background (like Discord) */}
      <section className="bg-white text-black py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="w-full aspect-video bg-zinc-100 rounded-2xl flex items-center justify-center border-4 border-zinc-200">
                <Sparkles className="w-16 h-16 text-zinc-300" />
              </div>
            </div>
            <div className="flex-1 max-w-md">
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight uppercase tracking-tight">Create an invite-only place where you belong</h2>
              <p className="text-lg leading-relaxed text-zinc-700">
                GIGAI servers are organized into topic-based channels where you can collaborate, share, and just talk about your day without clogging up a group chat.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
