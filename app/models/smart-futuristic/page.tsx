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
  Coins,
  Monitor,
} from "lucide-react";

export default function SmartFuturisticModelPage() {
  const [activeSteamPillar, setActiveSteamPillar] = useState<number>(0);

  const steamPods = [
    {
      title: "Tactile Coding Bots",
      icon: <Bot className="w-5 h-5 text-[#059669]" />,
      tag: "Pure Screen-Free Logic",
      summary:
        "Children program wooden floor robots using physical directional tiles mastering sequencing, loops, and debugging before ever touching a keyboard.",
      skills: "Sequencing logic, algorithmic loops, spatial directionality, and collaborative debugging.",
      techHighlight: "100% Screen-Free Physical Programming Tiles",
    },
    {
      title: "Maker & Tinkering Studio",
      icon: <Cpu className="w-5 h-5 text-[#059669]" />,
      tag: "Design Engineering & Hands-On Physics",
      summary:
        "Safe magnetic circuits, wind-tunnel engineering, light-table optics, and recycled prototyping where young inventors test causal scientific principles.",
      skills: "Hands-on engineering, trial-and-iteration resilience, light optics, and materials mastery.",
      techHighlight: "Safe Magnetic Circuits & Wind-Tunnel Testing",
    },
    {
      title: "Interactive Projection Wall",
      icon: <Sparkles className="w-5 h-5 text-[#059669]" />,
      tag: "Kinesthetic Whole-Body Movement",
      summary:
        "Full-body kinetic walls turn numeracy, astronomy, and ocean ecology into active physical movement, combining gross-motor play with interactive concepts.",
      skills: "Gross-motor agility, kinesthetic learning, planetary astronomy, and marine ecology.",
      techHighlight: "Full-Body Kinetic Movement Tracking",
    },
  ];

  const smartCampusFeatures = [
    {
      title: "AI-Assisted Safety & Access",
      icon: <ShieldCheck className="w-5 h-5 text-[#059669]" />,
      details:
        "Facial-recognition / RFID pick-up authorization, live parent mobile updates, and real-time wellness logs.",
    },
    {
      title: "Smart Climate & HEPA Air",
      icon: <Leaf className="w-5 h-5 text-[#059669]" />,
      details:
        "Automated PM2.5 air purification and circadian daylight LEDs protect growing lungs and eyes.",
    },
    {
      title: "Little Eco-Scientists",
      icon: <Sun className="w-5 h-5 text-[#059669]" />,
      details:
        "Solar-powered garden stations and water-conservation experiments instill UN Sustainable Development values early.",
    },
    {
      title: "Smart Board Integration",
      icon: <Monitor className="w-5 h-5 text-[#059669]" />,
      details:
        "Smart visualized curriculum and AR app facilitating collaborative group engagement without passive individual screen isolation.",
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
            <span>Pedagogical Model 03</span>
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
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#059669]/30 text-[#059669] text-xs font-extrabold uppercase tracking-wide">
                <Bot className="w-4 h-4" />
                <span>Pedagogical Pillar III • 2040s Workforce Readiness</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#0F2040] text-xs font-extrabold shadow-2xs">
                <Coins className="w-3.5 h-3.5 text-[#059669]" />
                <span>Investment : ₹ 7 - 9 Lakh</span>
              </span>
            </div>

            <h1 className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-black text-[#0F2040] tracking-tight leading-tight">
              Smart Futuristic Model
            </h1>

            <p className="font-outfit text-lg sm:text-xl font-bold text-[#059669]">
              &ldquo;Where Tomorrow&apos;s Innovation Meets Responsible, Screen-Free Childhood&rdquo;
            </p>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Today&apos;s preschoolers will graduate into the workforce of the <strong>2040s</strong>. Our <strong>Smart Futuristic Model</strong> prepares young minds for a rapidly changing world through <strong>ethical, screen-free technology</strong>, early design thinking, sustainability labs, and intelligent campus infrastructure that keeps parents connected and children safe.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🤖 Tactile Floor Coding Bots
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🔬 Maker &amp; Tinkering Studio
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🛡️ AI-Assisted Safety &amp; Access
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                💨 Automated HEPA PM2.5 Air
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                ☀️ Little Eco-Scientists Lab
              </span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Link
                href="/admission"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white font-outfit text-sm font-bold transition-all shadow-sm hover:shadow-md"
              >
                <span>Tour Our Smart STEAM &amp; Robotics Pod</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/assests/Little Cambridge Global Preschool Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-[#0F2040] border border-slate-200/80 font-outfit text-sm font-bold transition-all shadow-xs"
              >
                <Download className="w-4 h-4 text-[#059669]" />
                <span>Download Official Brochure PDF</span>
              </a>
            </div>
          </div>

          {/* Smart Futuristic Visual Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-soft relative overflow-hidden">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
              <Image
                src="/assests/smart_futuristic.jpeg"
                alt="Little Cambridge Global Preschool & Day Care - Smart Lab setup"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2040]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FDB813] block">
                  Official Smart Lab Architecture
                </span>
                <p className="font-outfit text-sm sm:text-base font-bold">
                  Smart Lab with Tactile Coding Bots &amp; STEAM Pods
                </p>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-[#ECFDF5] border border-[#059669]/20">
              <div className="flex items-center justify-between text-xs font-bold text-[#059669] mb-1">
                <span>Model Investment Benchmark</span>
                <span>₹ 7 – 9 Lakh</span>
              </div>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Turnkey setup covering physical screen-free robots, magnetic tinkering stations, kinetic projection walls, AI access software, and hospital-grade HEPA H13 climate pods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Screen-Free Robotics & STEAM from Page 6 */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-bold uppercase tracking-wider">
              Screen-Free Robotics &amp; STEAM
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040] mt-3">
              Hands-On Innovation Studios
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              Explore the hands-on engineering, kinetic projection, and screen-free robotics pods detailed in the curriculum guide:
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
                  {pod.title}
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
                    Cognitive &amp; Engineering Skills Mastered:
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

      {/* SECTION 2: Smart Campus & Eco-Innovation from Page 6 */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-bold uppercase tracking-wider">
            Health, Eco-Awareness &amp; Security
          </span>
          <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040] mt-3">
            Smart Campus &amp; Eco-Innovation
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 font-medium">
            Intelligent campus infrastructure that keeps parents connected and children clinically safe.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {smartCampusFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center mb-4 shadow-2xs">
                  {feat.icon}
                </div>
                <h3 className="font-outfit text-base font-bold text-[#0F2040] mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {feat.details}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#059669]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified Standard</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Zero Passive Screen Policy Banner from Page 6 */}
      <section className="py-16 bg-[#F0FDF4] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#059669]/30 shadow-soft">
            <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-extrabold uppercase tracking-wider mb-4 inline-block">
              Institutional Mandate
            </span>
            <h3 className="font-outfit text-2xl sm:text-3xl font-black text-[#0F2040] leading-snug">
              Zero Passive Screen Policy: Children never sit passively in front of tablets or TVs. Every digital or robotic tool on campus is collaborative, kinesthetic, and teacher-facilitated.
            </h3>
          </div>

          {/* Navigation to other models */}
          <div className="mt-14 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/models/montessori"
              className="text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0F2040] inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous: Montessori Model (₹ 6 – 8 Lakh)</span>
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
        </div>
      </section>
    </div>
  );
}
