"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Download, Sparkles, Bot } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="w-full bg-white text-black font-sans selection:bg-black selection:text-white">

      {/* HERO WRAPPER */}
      <div className="relative w-full min-h-screen overflow-hidden bg-[#207b73] text-white">

        {/* Background Layers with consistent grounded shading */}
        <div className="absolute inset-0 bg-[#207b73]">
          <div className="absolute inset-0 bg-stars-fixed blur-sm opacity-60"></div>
          {/* Subtle Right-side shadow for hero character grounding */}
          <div className="absolute inset-0 bg-gradient-to-l from-black/60 to-transparent z-10 hidden lg:block"></div>
          <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-black/80 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
        </div>

        {/* Navigation */}
        <nav className="w-full max-w-5xl mx-auto px-6 py-6 flex justify-between items-center z-10 relative">
          <div className="flex items-center gap-2">
            <Image src="/favicon.ico" alt="GIGAI Logo" width={32} height={32} className="object-contain" />
            <span className="text-xl font-tt-runs tracking-tight uppercase">GIGAI</span>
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
        <main className="w-full max-w-5xl mx-auto px-6 pt-16 pb-32 flex flex-col items-center md:items-start text-center md:text-left relative z-10">

          {/* Hero Image Group (Consolidated asset) */}
          <div className="absolute inset-y-0 right-0 z-10 pointer-events-none w-[50%] h-full hidden lg:block overflow-visible">
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="absolute bottom-[5%] right-[-20%] w-[580px] aspect-square z-30"
            >
              <Image
                src="/Group.png"
                alt="GIGAI Team"
                fill
                unoptimized
                className="object-contain drop-shadow-2xl"
              />
            </motion.div>
          </div>

          <div className="max-w-2xl relative z-40 mt-12 md:mt-24 pointer-events-auto">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl lg:text-[3.2rem] font-tt-runs tracking-tight leading-[1] mb-8 uppercase"
            >
              CREATE APPS THAT<br />
              ARE ALL FUN & GAMES
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg md:text-xl font-medium leading-relaxed max-w-xl mb-8"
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
                className="flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-white text-black font-bold text-base hover:bg-zinc-100 hover:shadow-xl transition-all"
              >
                <Download className="w-6 h-6" />
                Start For Windows
              </Link>
              <Link
                href="/api/auth/signin"
                className="flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-[#185e57] text-white font-bold text-base hover:bg-[#124b45] hover:shadow-xl transition-all"
              >
                Open GIGAI in your browser
              </Link>
            </motion.div>
          </div>
        </main>

        {/* Seamless Light Teal Wave (Transition to Marquee) */}
        <div className="absolute bottom-[-2px] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
          <svg className="block w-full h-[130px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 130" preserveAspectRatio="none">
            <path fill="#409e96" d="M0,0 C240,130 480,130 720,60 C960,-10 1200,100 1440,0 L1440,130 L0,130 Z" />
          </svg>
        </div>
      </div>

      {/* Light Teal block with marquee banner */}
      <div className="bg-[#409e96] relative z-10">
        <div className="overflow-hidden py-14 bg-[#409e96] border-y-2 border-white/10 relative z-30">
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .marquee-track {
              display: flex;
              animation: marquee 20s linear infinite;
              width: max-content;
            }
          `}</style>
          <div className="marquee-track">
            {[...Array(2)].map((_, dupeIdx) => (
              <div key={dupeIdx} className="flex items-center">
                {["BRAINSTORM", "SHOWCASE", "RANK", "VIBE CODE", "BUILD", "COLLABORATE", "LAUNCH", "IDEATE"].map((item, i) => (
                  <div key={i} className="flex items-center gap-12 px-14">
                    <span className="text-white font-tt-runs text-4xl md:text-6xl tracking-[0.2em] whitespace-nowrap">{item}</span>
                    <Image src="/favicon.ico" alt="" width={40} height={40} className="object-contain opacity-80" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 1. Robot Mascot Feature Section */}
      <section className="bg-[#207b73] text-white pt-12 pb-16 px-6 relative z-20 overflow-visible">
        {/* Layered Hanging Curves for depth */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-10 pointer-events-none">
          {/* Secondary wave layer (slightly deeper) */}
          <svg className="absolute top-0 left-0 w-full h-[160px] opacity-40" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 160" preserveAspectRatio="none">
            <path fill="#185E57" d="M0,0 H1440 V40 C1250,40 1100,-10 900,30 C700,70 550,160 0,70 Z" />
          </svg>
          {/* Primary wave layer */}
          <svg className="relative block w-full h-[140px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 140" preserveAspectRatio="none">
            <path fill="#409e96" d="M0,0 H1440 V30 C1200,30 1050,0 850,20 C650,40 500,120 0,50 Z" />
          </svg>
        </div>
        {/* Repeating Background Image with synchronized fixed alignment */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-stars-fixed blur-sm opacity-40"></div>
          <div className="absolute inset-0 bg-black/50"></div>
          {/* Gradient to darken the left side (where the character is) for a grounded look */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/10 to-transparent"></div>
        </div>

        <div className="relative z-20 max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 flex justify-center">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  x: { duration: 0.8 },
                  opacity: { duration: 0.8 }
                }}
                viewport={{ once: true }}
                className="w-full max-w-[360px] aspect-square relative z-50 -mt-20"
              >
                <Image
                  src="/robot_mascot3d.png"
                  alt="3D Robot Mascot"
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </motion.div>
            </div>
            <div className="flex-1 max-w-md">
              <h2 className="text-2xl md:text-3xl font-tt-runs mb-6 leading-tight uppercase tracking-tight">Create an invite-only place where you belong</h2>
              <p className="text-lg leading-relaxed text-zinc-300">
                GIGAI servers are organized into topic-based channels where you can collaborate, share, and just talk about your day without clogging up a group chat.
              </p>
            </div>
          </div>
        </div>

        {/* Transition wave to next section */}
        <div className="absolute bottom-[-2px] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
          <svg className="block w-full h-[150px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path fill="#185E57" d="M0,0 C240,130 480,130 720,60 C960,-10 1200,100 1440,0 L1440,150 L0,150 Z" />
          </svg>
        </div>
      </section>

      {/* 2. Hacker Guy Feature Section */}
      <section className="bg-[#185E57] text-white py-16 px-6 relative z-10 overflow-hidden">
        {/* Repeating Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-stars-fixed blur-sm opacity-40"></div>
          <div className="absolute inset-0 bg-black/50"></div>
          {/* Gradient to darken the left side for reversed layout text contrast */}
          <div className="absolute inset-0 bg-gradient-to-tl from-black/60 via-black/10 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <div className="flex-1 flex justify-center">
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="w-full max-w-[360px] aspect-square relative"
              >
                <Image
                  src="/hacker_guy2d.png"
                  alt="Hacker Guy"
                  fill
                  className="object-contain drop-shadow-xl"
                />
              </motion.div>
            </div>
            <div className="flex-1 max-w-md">
              <h2 className="text-2xl md:text-3xl font-tt-runs mb-6 leading-tight uppercase tracking-tight">Where hanging out is easy</h2>
              <p className="text-lg leading-relaxed text-zinc-300">
                Grab a seat in a voice channel when you’re free. Friends in your server can see you’re around and instantly pop in to talk without having to call.
              </p>
            </div>
          </div>
        </div>

        {/* Transition wave to next section - Divider between dark sections */}
        <div className="absolute bottom-[-2px] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
          <svg className="block w-full h-[150px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path fill="#207b73" d="M0,150 C240,150 480,150 720,80 C960,10 1200,120 1440,20 L1440,150 L0,150 Z" transform="rotate(180 720 75)" />
          </svg>
        </div>
      </section>

      {/* 3. Coder Girl Feature Section */}
      <section className="bg-[#185E57] text-white py-16 px-6 relative z-10 overflow-hidden">
        {/* Repeating Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-stars-fixed blur-sm opacity-40"></div>
          <div className="absolute inset-0 bg-black/50"></div>
          {/* Gradient to darken the left side (where the character is) for a grounded look */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/10 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 flex justify-center">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="w-full max-w-[360px] aspect-square relative"
              >
                <Image
                  src="/coder_girl2d.png"
                  alt="Coder Girl"
                  fill
                  className="object-contain drop-shadow-xl"
                />
              </motion.div>
            </div>
            <div className="flex-1 max-w-md">
              <h2 className="text-2xl md:text-3xl font-tt-runs mb-6 leading-tight uppercase tracking-tight">From few to a fandom</h2>
              <p className="text-lg leading-relaxed text-zinc-300">
                Get any community running with moderation tools and custom member access. Give members special powers, set up private channels, and more.
              </p>
            </div>
          </div>
        </div>

        {/* Transition wave to next section */}
        <div className="absolute bottom-[-2px] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
          <svg className="block w-full h-[150px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path fill="#207b73" d="M0,0 C240,130 480,130 720,60 C960,-10 1200,100 1440,0 L1440,150 L0,150 Z" />
          </svg>
        </div>
      </section>

      {/* 4. Reliable AI Technology Section */}
      <section className="bg-[#185E57] text-white py-16 px-6 relative z-10 overflow-hidden">
        {/* Repeating Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-stars-fixed blur-sm opacity-40"></div>
          <div className="absolute inset-0 bg-black/50"></div>
          {/* Subtle bottom-up shadow to ground the centered character */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center px-4 relative z-10">
          <h2 className="text-2xl md:text-4xl font-tt-runs mb-8 uppercase tracking-tighter">Reliable AI for staying ahead</h2>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-zinc-300 leading-relaxed mb-12">
            Low-latency high-concurrency AI brainstorming means you're never stuck on an architecture again. Whether you're a vibe coder or a seasoned engineer, GIGAI scales with your imagination.
          </p>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full -z-10 transform scale-75"></div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full max-w-[360px] aspect-video mx-auto relative drop-shadow-2xl"
            >
              <Image
                src="/robot_mascot.png"
                alt="AI Tech"
                fill
                className="object-contain"
              />
            </motion.div>
          </div>
        </div>

        {/* Wave SVG blending into About section */}
        <div className="absolute bottom-[-2px] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
          <svg className="block w-full h-[130px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 130" preserveAspectRatio="none">
            <path fill="#ffffff" d="M0,0 C240,130 480,130 720,60 C960,-10 1200,100 1440,0 L1440,130 L0,130 Z" />
          </svg>
        </div>
      </section>

      {/* About Section with Repeated Background Image */}
      <section className="relative w-full py-40 bg-[#207b73] text-white overflow-hidden">
        {/* Repeating Background Image */}
        <div className="absolute inset-0 z-0 bg-[#207b73]">
          <div className="absolute inset-0 bg-stars-fixed blur-sm opacity-40"></div>
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#207b73] to-transparent z-10"></div>
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-2xl md:text-4xl font-tt-runs mb-8 tracking-tight uppercase leading-tight">
              Where Open Source <br className="hidden md:block" /> Meets Vibe Coding
            </h2>
            <div className="max-w-3xl mx-auto space-y-6 text-lg md:text-xl font-medium leading-relaxed text-zinc-200">
              <p>
                GIGAI is the ultimate hub for developers, creators, and tinkerers. It's not just a project generator; it's an entire ecosystem built to turbocharge your development workflow.
              </p>
              <p>
                <strong className="text-white">Brainstorm with AI.</strong> Tap into a high-concurrency gateway of top-tier AI models (Llama 3, Gemini, Mistral) to craft entire system architectures, debug complex logic, and discover your next big project idea instantly.
              </p>
              <p>
                <strong className="text-white">Showcase your Vibes.</strong> Post your open-source repositories and "vibe coded" products. Compete on the global leaderboards to become a Vibe Coded King and gather feedback from dedicated developers just like you.
              </p>
            </div>

            <Link
              href="/onboarding"
              className="mt-8 inline-block px-8 py-3.5 rounded-full bg-white text-[#207b73] font-bold text-lg hover:bg-zinc-100 hover:scale-105 transition-all shadow-2xl"
            >
              Start Building Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#23272a] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Bot className="w-8 h-8 text-white" />
                <span className="text-2xl font-tt-runs tracking-tight uppercase">GIGAI</span>
              </div>
              <p className="text-zinc-400 text-sm mb-6 max-w-[200px]">
                The ultimate space for vibe coders and open source pioneers.
              </p>
            </div>
            <div>
              <h4 className="text-primary font-bold mb-6 text-sm uppercase tracking-wider">Product</h4>
              <ul className="space-y-4 text-zinc-300">
                <li><Link href="#" className="hover:underline">Brainstorm</Link></li>
                <li><Link href="#" className="hover:underline">Showcase</Link></li>
                <li><Link href="#" className="hover:underline">Leaderboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary font-bold mb-6 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-4 text-zinc-300">
                <li><Link href="#" className="hover:underline">About</Link></li>
                <li><Link href="#" className="hover:underline">Jobs</Link></li>
                <li><Link href="#" className="hover:underline">Brand</Link></li>
                <li><Link href="#" className="hover:underline">Newsroom</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary font-bold mb-6 text-sm uppercase tracking-wider">Resources</h4>
              <ul className="space-y-4 text-zinc-300">
                <li><Link href="#" className="hover:underline">College</Link></li>
                <li><Link href="#" className="hover:underline">Support</Link></li>
                <li><Link href="#" className="hover:underline">Safety</Link></li>
                <li><Link href="#" className="hover:underline">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary font-bold mb-6 text-sm uppercase tracking-wider">Policies</h4>
              <ul className="space-y-4 text-zinc-300">
                <li><Link href="#" className="hover:underline">Terms</Link></li>
                <li><Link href="#" className="hover:underline">Privacy</Link></li>
                <li><Link href="#" className="hover:underline">Cookie Settings</Link></li>
                <li><Link href="#" className="hover:underline">Guidelines</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-zinc-500 text-sm">© {new Date().getFullYear()} GIGAI. All rights reserved.</p>
            <Link
              href="/onboarding"
              className="px-6 py-2 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
