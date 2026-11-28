"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Calendar,
  Cpu,
  ShieldCheck,
  Zap,
  Leaf,
  Wifi,
  Sun,
  EyeOff,
  Activity,
  Layers,
  ChevronRight,
  Download,
  Lightbulb,
} from "lucide-react";

export default function SmartFuturisticModelPage() {
  const [activeSteamPillar, setActiveSteamPillar] = useState<number>(0);
  const [activeSafetyTab, setActiveSafetyTab] = useState<number>(0);

  const steamPods = [
    {
      title: "Tactile Coding Floor Bots (Screen-Free)",
      icon: <Bot className="w-5 h-5 text-[#059669]" />,
      tag: "Pure Kinesthetic Logic",
      summary: "Children program tactile wooden robots using physical directional tiles (Forward, Turn Right, Loop, Debug). They master foundational algorithmic logic, computational sequencing, and conditional branching without ever touching a keyboard or glass screen.",
      skills: "Algorithmic thinking, debugging patience, spatial orientation, early computer science concepts.",
      techHighlight: "100% Screen-Free Physical Programming Tiles",
    },
    {
      title: "Maker & Tinkering Studio",
      icon: <Cpu className="w-5 h-5 text-[#059669]" />,
      tag: "Design Engineering & Hands-On Physics",
      summary: "A wonderland of safe magnetic circuitry, wind-tunnel aerodynamics, light-table color optics, and upcycled rapid prototyping. Children test why bridges hold weight and how electricity travels through closed circuits safely.",
      skills: "Hands-on engineering, trial-and-iteration resilience, causal scientific inquiry, materials mastery.",
      techHighlight: "Safe Low-Voltage Magnetic Circuits & Aero-Tunnels",
    },
    {
      title: "Interactive Kinetic Projection Wall",
      icon: <Sparkles className="w-5 h-5 text-[#059669]" />,
      tag: "Full-Body Physical Movement Learning",
      summary: "High-definition motion-sensing projection turns floor-to-ceiling walls into active learning arenas. Children tap, run, jump, and touch cosmic constellations, coral reef ecosystems, and giant number lines.",
      skills: "Gross-motor coordination, active sensory immersion, collaborative group gameplay, scientific visualization.",
      techHighlight: "Full-Body Kinetic Motion Tracking (No Handheld Devices)",
    },
  ];

  const smartCampusFeatures = [
    {
      title: "AI-Assisted Safety & Access Control",
      icon: <ShieldCheck className="w-5 h-5 text-[#059669]" />,
      details: "Biometric & RFID access at all campus entry points. Children are released exclusively to pre-verified guardians with OTP verification. Automated real-time mobile app alerts notify parents the second their child is checked in or out.",
    },
    {
      title: "Smart Climate & True HEPA H13 Clean Air",
      icon: <Leaf className="w-5 h-5 text-[#059669]" />,
      details: "Continuous automated PM2.5 monitoring and hospital-grade HEPA H13 air filtration in every classroom ensure pristine air quality. Circadian daylight LED systems adjust temperature throughout the day to protect developing eyes.",
    },
    {
      title: "Little Eco-Scientists & Sustainability Lab",
      icon: <Sun className="w-5 h-5 text-[#059669]" />,
      details: "Solar-powered garden irrigation stations, rainwater harvesting demonstration tubes, and compost sorting modules. Children learn United Nations Sustainable Development Goals (SDGs) naturally through practical daily care.",
    },
  ];

  const currentPod = steamPods[activeSteamPillar] ?? steamPods[0]!;

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#0F2040] font-jakarta selection:bg-[#DCFCE7] selection:text-[#059669]">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <Link
            href="/#models"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-600 hover:text-[#059669] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Models</span>
          </Link>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <span>Pedagogical Pillar III</span>
            <span className="text-slate-300">•</span>
            <span className="text-[#059669]">Smart Futuristic Model</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-[#DCFCE7] blur-3xl opacity-70 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#059669]/30 text-[#059669] text-xs font-extrabold uppercase tracking-wide">
              <Bot className="w-4 h-4" />
              <span>Pedagogical Pillar III • 2040s Workforce Readiness</span>
            </div>

            <h1 className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-black text-[#0F2040] tracking-tight leading-tight">
              Smart Futuristic Preschool Model
            </h1>

            <p className="font-outfit text-lg sm:text-xl font-bold text-[#059669]">
              &ldquo;Where Tomorrow&apos;s Innovation Meets Responsible, Screen-Free Childhood&rdquo;
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              Today&apos;s preschoolers will graduate into the university and workforce landscape of the <strong>2040s</strong>. Our Smart Futuristic Model prepares young minds for a tech-augmented world through <strong>ethical, screen-free technology</strong>, hands-on STEAM engineering, ecological literacy, and intelligent campus infrastructure that keeps parents connected and children 100% safe.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🤖 Tactile Floor Coding Bots (No Screens)
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🛡️ AI-Assisted Safety & Access Control
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                💨 True HEPA H13 Air Purification
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                ☀️ Solar-Powered Eco-Labs
              </span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Link
                href="/admission"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white font-outfit text-sm font-bold transition-all shadow-sm hover:shadow-md"
              >
                <span>Tour Our Smart STEAM & Robotics Pod</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/assets/Little_Cambridge_Global_Preschool_Brochure (1).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-[#0F2040] border border-slate-200/80 font-outfit text-sm font-bold transition-all shadow-xs"
              >
                <Download className="w-4 h-4 text-[#059669]" />
                <span>Prospectus & Tech Matrix</span>
              </a>
            </div>
          </div>

          {/* Zero Passive Screen Policy Hero Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
            <div className="relative -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-52 overflow-hidden rounded-t-3xl">
              <Image src="/programs/stem_explorers.jpg" alt="Children exploring science and nature together" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2040]/65 to-transparent" />
              <p className="absolute bottom-4 left-5 text-sm font-bold text-white">Curiosity powered by hands-on discovery</p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-[#059669] text-xs font-black uppercase tracking-wider mb-3">
              <EyeOff className="w-3.5 h-3.5" />
              <span>Core Institutional Mandate</span>
            </div>

            <h3 className="font-outfit text-2xl font-black text-[#0F2040] mb-3">
              Our Zero Passive Screen Policy
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed font-medium mb-5">
              Unlike many modern schools that hand preschoolers iPads or leave YouTube cartoons playing, Little Cambridge enforces a strict <strong>Zero Passive Screen Rule</strong>.
            </p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#FEF2F2] border border-red-200 flex items-start gap-3">
                <span className="text-red-500 font-bold text-sm shrink-0">✕</span>
                <p className="text-xs text-slate-700 font-medium">
                  <strong>Zero Individual Tablets & Smartphones:</strong> Children never stare blankly into blue-light touchscreens.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#ECFDF5] border border-[#059669]/20 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 font-medium">
                  <strong>100% Tangible & Kinesthetic:</strong> Robots are wooden blocks with tangible wheel gears. Coding is done with wooden directional arrows on the floor.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#ECFDF5] border border-[#059669]/20 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 font-medium">
                  <strong>Collaborative & Teacher-Guided:</strong> Every technology interaction is collaborative, highly physical, and mediated by certified mentors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Interactive STEAM & Robotics Pods */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-bold uppercase tracking-wider">
              Screen-Free Robotics & STEAM
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040] mt-3">
              Hands-On Innovation Studios
            </h2>
            <p className="mt-3 text-sm text-slate-600 font-medium">
              Explore the three interactive technology labs where our young learners build the foundation for 21st-century problem solving.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {steamPods.map((pod, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSteamPillar(idx)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                    activeSteamPillar === idx
                      ? "bg-[#059669] text-white border-[#059669] shadow-sm scale-105"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {pod.title.split(" ")[0]} Studio
                </button>
              ))}
            </div>
          </div>

          {/* Active STEAM Pod Card */}
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#F2FBF6] via-white to-[#E8F8EE] rounded-3xl p-6 sm:p-10 border border-[#059669]/30 shadow-soft">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSteamPillar}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center">
                      {currentPod.icon}
                    </div>
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#059669]">
                        {currentPod.tag}
                      </span>
                      <h3 className="font-outfit text-2xl font-black text-[#0F2040]">
                        {currentPod.title}
                      </h3>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-extrabold text-[#059669]">
                    {currentPod.techHighlight}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  {currentPod.summary}
                </p>

                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#059669] mb-1">
                    Cognitive & Engineering Skills Mastered:
                  </p>
                  <p className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed">
                    {currentPod.skills}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 2: Smart Campus & Eco-Innovation */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-bold uppercase tracking-wider">
            Health, Eco-Awareness & Security
          </span>
          <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040] mt-3">
            Smart Campus Infrastructure
          </h2>
          <p className="mt-2 text-sm text-slate-600 font-medium">
            Intelligent design ensuring children grow in an environment that is clinically safe, biophilic, and parents remain connected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {smartCampusFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-soft flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center mb-4 shadow-2xs">
                  {feat.icon}
                </div>
                <h3 className="font-outfit text-lg font-bold text-[#0F2040] mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {feat.details}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#059669]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Active Across All Campuses</span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation to other models */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/models/montessori"
            className="text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0F2040] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous: The Montessori Model</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400">View Full Architecture:</span>
            <Link
              href="/models"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F2040] text-white text-xs font-bold hover:bg-[#1a3464] transition-colors shadow-2xs"
            >
              <span>Compare All 3 Models</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#FDB813]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
