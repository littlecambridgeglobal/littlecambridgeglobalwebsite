"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shapes,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Calendar,
  Flower2,
  Music,
  Palette,
  Box,
  Compass,
  Layers,
  Heart,
  Sun,
  ShieldCheck,
  ChevronRight,
  Download,
  BookOpen,
  Coins,
} from "lucide-react";

export default function FroebelModelPage() {
  const [activeGiftTab, setActiveGiftTab] = useState<"life" | "knowledge" | "beauty">("life");
  const [activeOccupation, setActiveOccupation] = useState<number>(0);

  const giftsBreakdown = {
    life: {
      title: "Forms of Life: Real-World Architecture",
      desc: "Building houses, bridges, towers, and familiar objects from everyday life. Children connect tactile geometrical blocks directly with tangible physical architecture.",
      apparatus: "Gifts 3, 4, 5 & 6 (Divided architectural cubes, oblong plinths & prisms)",
      skills: "Spatial orientation, architectural balance, structural stability & imaginative storytelling.",
      badge: "Everyday Architecture",
    },
    knowledge: {
      title: "Forms of Knowledge: Intuitive Mathematics",
      desc: "Exploring fractions, symmetry, balance, and spatial volume intuitively long before learning abstract symbols or rote formulas.",
      apparatus: "Gifts 1 to 6 (Spheres, cylinders, cubes, divided fractions)",
      skills: "Arithmetic intuition, tactile fractions, volumetric balance & geometric reasoning.",
      badge: "Tactile Mathematics",
    },
    beauty: {
      title: "Forms of Beauty: Kaleidoscopic Symmetry & Art",
      desc: "Creating kaleidoscopic mandalas, radial designs, and rhythmic rotating geometric patterns celebrating visual and artistic harmony.",
      apparatus: "Gifts 7, 8, 9 & 10 (Parquetry tiles, colored rings, sticks, and points)",
      skills: "Radial symmetry, aesthetic design, pattern recognition, and fine motor precision.",
      badge: "Artistic Harmony",
    },
  };

  const occupations = [
    {
      title: "Tactile Craft Workshops",
      icon: <Palette className="w-5 h-5 text-[#F65A36]" />,
      summary:
        "Open-ended artistic workshops where children transform raw materials into lasting creations: clay modeling, paper weaving, origami folding, and wood-stick construction.",
      skills: "Fine-motor finger dexterity, bilateral coordination, patience, and 3D sculpting sense.",
    },
    {
      title: "Mother Songs & Movement",
      icon: <Music className="w-5 h-5 text-[#FDB813]" />,
      summary:
        "Rhythm circles, finger-plays, and storytelling that enrich language, phonetic musicality, and warm social bonding among peers.",
      skills: "Phonetic rhythm, expressive language, empathetic social bonding, and gross-motor harmony.",
    },
    {
      title: "Garden Pedagogy (Kindergarten Patch)",
      icon: <Flower2 className="w-5 h-5 text-[#10B981]" />,
      summary:
        "Every child tends to real herbs and flowers in our outdoor Kindergarten patch, experiencing nature connection hands-in-dirt.",
      skills: "Reverence for living earth, botanical observation, sensory grounding, and ecological responsibility.",
    },
  ];

  const currentOccupation = occupations[activeOccupation] ?? occupations[0]!;

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#0F2040] font-jakarta selection:bg-[#FFEFE6] selection:text-[#F65A36]">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <Link
            href="/#models"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-600 hover:text-[#F65A36] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Models</span>
          </Link>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <span>Pedagogical Model 01</span>
            <span className="text-slate-300">•</span>
            <span className="text-[#F65A36]">Froebel / Playway Model</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Glow */}
        <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-[#FFEAE0] blur-3xl opacity-70 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF2EE] border border-[#F65A36]/30 text-[#F65A36] text-xs font-extrabold uppercase tracking-wide">
                <Shapes className="w-4 h-4" />
                <span>Pedagogical Pillar I • Friedrich Froebel Heritage</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#0F2040] text-xs font-extrabold shadow-2xs">
                <Coins className="w-3.5 h-3.5 text-[#F65A36]" />
                <span>Investment : ₹ 5 - 7 Lakh</span>
              </span>
            </div>

            <h1 className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-black text-[#0F2040] tracking-tight leading-tight">
              Froebel / Playway Model
            </h1>

            <p className="font-outfit text-lg sm:text-xl font-bold text-[#F65A36]">
              &ldquo;Where Play is the Serious, Joyful Work of Childhood&rdquo;
            </p>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Founded on the pioneering work of <strong>Friedrich Froebel</strong> — The creator of the world&apos;s first Kindergarten (&ldquo;Children&apos;s Garden&rdquo;). Our Froebel Play Model treats play as the serious, joyful work of childhood. Rather than rote memorization, children discover universal patterns of mathematics, symmetry, and harmony through self-directed creative activity.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🌱 Kindergarten Garden Patch
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🪵 Sequenced Wooden &ldquo;Gifts&rdquo;
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🎨 Creative &ldquo;Occupations&rdquo;
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🎵 Mother Songs & Movement Circles
              </span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Link
                href="/admission"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#F65A36] hover:bg-[#E04825] text-white font-outfit text-sm font-bold transition-all shadow-sm hover:shadow-md"
              >
                <span>Book Froebel Campus Walkthrough</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/assests/Little Cambridge Global Preschool Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-[#0F2040] border border-slate-200/80 font-outfit text-sm font-bold transition-all shadow-xs"
              >
                <Download className="w-4 h-4 text-[#F65A36]" />
                <span>Download Official Brochure PDF</span>
              </a>
            </div>
          </div>

          {/* Froebel Model Visual Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-soft relative overflow-hidden">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
              <Image
                src="/assests/frobel_model_School.jpeg"
                alt="Little Cambridge Global Preschool & Day Care - Froebel / Playway School campus"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2040]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FDB813] block">
                  Official Campus Architecture
                </span>
                <p className="font-outfit text-sm sm:text-base font-bold">
                  Froebel / Playway Campus & Outdoor Kindergarten Patch
                </p>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-[#FFF6F2] border border-[#F65A36]/20">
              <div className="flex items-center justify-between text-xs font-bold text-[#F65A36] mb-1">
                <span>Model Investment Benchmark</span>
                <span>₹ 5 – 7 Lakh</span>
              </div>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Turnkey setup covering wooden architectural blocks, nature garden infrastructure, child-safe ergonomic furniture, and certified teacher training manuals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Froebel's "Gifts" (Structured Play) */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="px-3 py-1 rounded-full bg-[#FFF2EE] text-[#F65A36] text-xs font-bold uppercase tracking-wider">
              From Unity to Complex Geometry
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040] mt-3">
              Froebel&apos;s &ldquo;Gifts&rdquo; (Structured Play)
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              Carefully sequenced wooden spheres, cylinders, divided cubes, parquetry tiles, and rings that progress from simple unity to complex geometry:
            </p>

            {/* Gift Forms Tabs */}
            <div className="mt-6 inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
              {(["life", "knowledge", "beauty"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveGiftTab(tab)}
                  className={`px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    activeGiftTab === tab
                      ? "bg-white text-[#F65A36] shadow-sm"
                      : "text-slate-600 hover:text-[#0F2040]"
                  }`}
                >
                  {tab === "life" && "Forms of Life"}
                  {tab === "knowledge" && "Forms of Knowledge"}
                  {tab === "beauty" && "Forms of Beauty"}
                </button>
              ))}
            </div>
          </div>

          {/* Active Tab Card */}
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#FFF8F5] via-white to-[#FFF3ED] rounded-3xl p-6 sm:p-10 border border-[#F65A36]/30 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGiftTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#F65A36]">
                      {giftsBreakdown[activeGiftTab].badge}
                    </span>
                    <h3 className="font-outfit text-xl sm:text-2xl font-bold text-[#0F2040]">
                      {giftsBreakdown[activeGiftTab].title}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-600">
                    Froebel Gifts Series
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  {giftsBreakdown[activeGiftTab].desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                    <p className="text-xs font-bold uppercase text-slate-400 mb-1">Signature Apparatus</p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0F2040]">
                      {giftsBreakdown[activeGiftTab].apparatus}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                    <p className="text-xs font-bold uppercase text-slate-400 mb-1">Core Cognitive Skills</p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0F2040]">
                      {giftsBreakdown[activeGiftTab].skills}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 2: Froebel's "Occupations" (Creative Arts) */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="px-3 py-1 rounded-full bg-[#FFF2EE] text-[#F65A36] text-xs font-bold uppercase tracking-wider">
              Creative Arts & Transformations
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040]">
              Froebel&apos;s &ldquo;Occupations&rdquo;
            </h2>
            <p className="text-sm text-slate-600 font-medium leading-relaxed">
              Open-ended artistic workshops where children transform raw materials into lasting creations:
            </p>

            <div className="space-y-3 pt-2">
              {occupations.map((occ, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveOccupation(idx)}
                  className={`w-full text-left p-4 rounded-2xl transition-all border ${
                    activeOccupation === idx
                      ? "bg-white border-[#F65A36] shadow-sm ring-1 ring-[#F65A36]/30"
                      : "bg-white/60 hover:bg-white border-slate-200/80"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                      {occ.icon}
                    </div>
                    <div>
                      <h4 className="font-outfit text-sm font-bold text-[#0F2040]">
                        {occ.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 font-medium line-clamp-1">
                        {occ.skills}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <span className="text-xs font-bold text-[#F65A36] uppercase tracking-wider">
                Hands-on Workshop Feature
              </span>
              <span className="text-xs font-bold text-slate-400">
                Froebel Occupation 0{activeOccupation + 1}
              </span>
            </div>

            <h3 className="font-outfit text-2xl font-bold text-[#0F2040] mb-3">
              {currentOccupation.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed mb-6">
              {currentOccupation.summary}
            </p>

            <div className="p-4 rounded-2xl bg-[#FFF6F2] border border-[#F65A36]/20 mb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F65A36] mb-1">
                Developmental Mastery:
              </p>
              <p className="text-xs sm:text-sm text-slate-700 font-semibold">
                {currentOccupation.skills}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-center">
                <span className="text-lg font-black text-[#F65A36] block">100%</span>
                <span className="text-[11px] font-bold text-slate-600">Child-Led Creative Expression</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-center">
                <span className="text-lg font-black text-[#0F2040] block">Daily</span>
                <span className="text-[11px] font-bold text-slate-600">Outdoor Herb & Flower Garden</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Developmental Outcome Banner */}
      <section className="py-16 bg-[#FFF9F5] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#F65A36]/30 shadow-soft">
            <span className="px-3 py-1 rounded-full bg-[#FFF2EE] text-[#F65A36] text-xs font-extrabold uppercase tracking-wider mb-4 inline-block">
              Developmental Outcome
            </span>
            <h3 className="font-outfit text-2xl sm:text-3xl font-black text-[#0F2040] leading-snug">
              Froebel learners develop extraordinary spatial reasoning, collaborative communication, emotional warmth, and an enduring love for nature and artistic expression.
            </h3>
          </div>

          {/* Navigation to other models */}
          <div className="mt-14 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/models"
              className="text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0F2040] inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Explore All 3 Models</span>
            </Link>

            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-400">Next Pedagogical Model:</span>
              <Link
                href="/models/montessori"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#0284C7]/40 text-[#0284C7] text-xs font-bold hover:bg-[#F0F9FF] transition-colors shadow-2xs"
              >
                <span>Montessori Model (₹ 6 – 8 Lakh)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
