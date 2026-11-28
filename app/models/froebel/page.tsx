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
} from "lucide-react";

export default function FroebelModelPage() {
  const [activeGiftTab, setActiveGiftTab] = useState<"life" | "knowledge" | "beauty">("life");
  const [activeOccupation, setActiveOccupation] = useState<number>(0);

  const giftsBreakdown = {
    life: {
      title: "Forms of Life (Real-World Architecture)",
      desc: "Children construct buildings, bridges, furniture, and familiar objects from everyday life, connecting mathematical blocks with their tangible world.",
      apparatus: "Gifts 3, 4, 5 & 6 (Divided architectural cubes, prisms & plinths)",
      skills: "Spatial orientation, architectural balance, structural stability & imaginative storytelling.",
      badge: "Real-World Exploration",
    },
    knowledge: {
      title: "Forms of Knowledge (Mathematical & Geometric Intuition)",
      desc: "Through hands-on block play, children intuitively grasp halves, quarters, symmetry, volume, fractions, and balance long before learning abstract symbols.",
      apparatus: "Gifts 1 to 6 (Spheres, cylinders, cubes, divided fractions)",
      skills: "Early arithmetic intuition, fraction concepts, tactile volume comprehension, algebraic foundation.",
      badge: "Concrete Math",
    },
    beauty: {
      title: "Forms of Beauty (Kaleidoscopic Symmetry & Art)",
      desc: "Arranging parquetry tiles, colored rings, and wooden tablets into rhythmic, rotating mandalas and symmetrical patterns that celebrate geometric harmony.",
      apparatus: "Gifts 7, 8, 9 & 10 (Parquetry tiles, wooden rings, sticks, and points)",
      skills: "Radial symmetry, aesthetic design, pattern recognition, and fine motor precision.",
      badge: "Aesthetic Design",
    },
  };

  const occupations = [
    {
      title: "Tactile Craft Workshops",
      icon: <Palette className="w-5 h-5 text-[#F65A36]" />,
      summary: "Children transform raw materials into lasting creations through clay modeling, paper weaving, origami folding, and wood-stick construction.",
      skills: "Fine motor finger dexterity, bilateral hand coordination, patience, and 3D sculpting sense.",
    },
    {
      title: "Mother Songs & Movement Circles",
      icon: <Music className="w-5 h-5 text-[#FDB813]" />,
      summary: "Daily rhythm circles, rhythmic finger-plays, folk melodies, and storytelling that enrich emotional expression, phonetic musicality, and group harmony.",
      skills: "Phonetic rhythm, expressive language, empathetic social bonding, body awareness.",
    },
    {
      title: "Garden Pedagogy (Kindergarten Patch)",
      icon: <Flower2 className="w-5 h-5 text-[#10B981]" />,
      summary: "Following Froebel's core tenet of the 'Children’s Garden,' every child tends real herb beds, flowering pots, and soil in our outdoor nature patch.",
      skills: "Reverence for living earth, botanical observation, sensory grounding, ecological responsibility.",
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
            <span>Pedagogical Pillar I</span>
            <span className="text-slate-300">•</span>
            <span className="text-[#F65A36]">Froebel Play Model</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Glow */}
        <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-[#FFEAE0] blur-3xl opacity-70 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF2EE] border border-[#F65A36]/30 text-[#F65A36] text-xs font-extrabold uppercase tracking-wide">
              <Shapes className="w-4 h-4" />
              <span>Pedagogical Pillar I • Friedrich Froebel Heritage</span>
            </div>

            <h1 className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-black text-[#0F2040] tracking-tight leading-tight">
              The Froebel Play School Model
            </h1>

            <p className="font-outfit text-lg sm:text-xl font-bold text-[#F65A36]">
              &ldquo;Where Play is the Serious, Joyful Work of Childhood&rdquo;
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              Founded on the pioneering work of <strong>Friedrich Froebel</strong>—the visionary creator of the world&apos;s first Kindergarten (&ldquo;Children&apos;s Garden&rdquo;) in 1837. Rather than forced memorization, children discover universal laws of mathematics, geometry, symmetry, and nature through purposeful, hands-on creative activity.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🌱 Kindergarten Garden Patch
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🪵 10 Sequenced Wooden Gifts
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🎨 Creative Occupations
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🎵 Mother Songs & Movement
              </span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Link
                href="/admission"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#F65A36] hover:bg-[#E04825] text-white font-outfit text-sm font-bold transition-all shadow-sm hover:shadow-md"
              >
                <span>Experience Froebel Classroom Tour</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/assets/Little_Cambridge_Global_Preschool_Brochure (1).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-[#0F2040] border border-slate-200/80 font-outfit text-sm font-bold transition-all shadow-xs"
              >
                <Download className="w-4 h-4 text-[#F65A36]" />
                <span>Brochure Curriculum Guide</span>
              </a>
            </div>
          </div>

          {/* Froebel Philosophy Card / Diagram */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft relative">
            <div className="relative -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-52 overflow-hidden rounded-t-3xl">
              <Image src="/programs/creative_play_lab.jpg" alt="Children building colorful shapes together through creative play" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2040]/65 to-transparent" />
              <p className="absolute bottom-4 left-5 text-sm font-bold text-white">Learning through play, making and discovery</p>
            </div>
            <div className="absolute top-4 right-4">
              <span className="w-3 h-3 rounded-full bg-[#F65A36] inline-block animate-ping" />
            </div>

            <h3 className="font-outfit text-lg font-black text-[#0F2040] mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FDB813]" />
              <span>Core Froebel Pedagogical Creed</span>
            </h3>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#FFF6F2] border border-[#F65A36]/20">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F65A36] mb-1">
                  1. Unity & Interconnectedness
                </p>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  All things in the universe are connected—from geometric spheres and cubes to living plants and human community.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#10B981]/20">
                <p className="text-xs font-bold uppercase tracking-wider text-[#10B981] mb-1">
                  2. Learning Through Self-Activity
                </p>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Children do not learn by passively receiving information; they learn by actively transforming raw materials with their own hands.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#EFF6FF] border border-[#3B82F6]/20">
                <p className="text-xs font-bold uppercase tracking-wider text-[#3B82F6] mb-1">
                  3. Nature as the Master Teacher
                </p>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Children are like tender seedlings in a garden; our educators are skilled gardeners who nurture growth rather than forcing it.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Ages: 1.5 to 6 Years</span>
              <span className="text-[#F65A36]">Little Cambridge Campus</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Froebel's "Gifts" Interactive Explorer */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="px-3 py-1 rounded-full bg-[#FFF2EE] text-[#F65A36] text-xs font-bold uppercase tracking-wider">
              Tactile Mathematical Geometry
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040] mt-3">
              Froebel&apos;s &ldquo;Gifts&rdquo; (Structured Play)
            </h2>
            <p className="mt-3 text-sm text-slate-600 font-medium">
              Carefully sequenced wooden spheres, cylinders, divided cubes, parquetry tiles, and rings that progress from simple unity to complex spatial geometry.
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
                  {tab === "life" && "1. Forms of Life"}
                  {tab === "knowledge" && "2. Forms of Knowledge"}
                  {tab === "beauty" && "3. Forms of Beauty"}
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
                    Gifts 1 to 10 Continuum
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

          {/* 3 Gift Spheres Visual Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-[#F65A36] font-bold mb-3">
                1-2
              </div>
              <h4 className="font-outfit text-base font-bold text-[#0F2040]">Gift 1 & 2: Sphere & Cylinder</h4>
              <p className="text-xs text-slate-600 mt-1 font-medium">
                Soft woolen yarn spheres in 6 primary/secondary colors followed by solid wooden sphere, cube, and cylinder exploring continuous motion vs rest.
              </p>
            </div>

            <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 font-bold mb-3">
                3-6
              </div>
              <h4 className="font-outfit text-base font-bold text-[#0F2040]">Gift 3–6: Divided Cubes</h4>
              <p className="text-xs text-slate-600 mt-1 font-medium">
                Cubes divided into 8 smaller cubes, oblong plinths, and triangular prisms. Children explore fractions, scale, stability, and architectural enclosure.
              </p>
            </div>

            <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-700 font-bold mb-3">
                7-9
              </div>
              <h4 className="font-outfit text-base font-bold text-[#0F2040]">Gift 7–9: Parquetry & Rings</h4>
              <p className="text-xs text-slate-600 mt-1 font-medium">
                Transitioning from 3D solids to 2D surfaces and lines. Wooden parquetry tablets, wire rings, and jointed sticks creating intricate kaleidoscopic mandalas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Froebel's "Occupations" (Creative Arts & Nature) */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="px-3 py-1 rounded-full bg-[#FFF2EE] text-[#F65A36] text-xs font-bold uppercase tracking-wider">
              Creative Arts & Nature
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040]">
              Froebel&apos;s &ldquo;Occupations&rdquo;
            </h2>
            <p className="text-sm text-slate-600 font-medium leading-relaxed">
              While &ldquo;Gifts&rdquo; are assembled and disassembled without altering the materials, &ldquo;Occupations&rdquo; empower children to permanently transform raw raw materials into lasting creations.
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
                Pillar I Workshop 0{activeOccupation + 1}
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
                <span className="text-[11px] font-bold text-slate-600">Organic & Non-Toxic Materials</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-center">
                <span className="text-lg font-black text-[#0F2040] block">Daily</span>
                <span className="text-[11px] font-bold text-slate-600">Outdoor Garden Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Developmental Outcomes & Daily Rhythm */}
      <section className="py-16 bg-[#FFF9F5] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040]">
              Developmental Outcomes
            </h2>
            <p className="mt-2 text-sm text-slate-600 font-medium">
              What your child accomplishes through the Froebel Play framework at Little Cambridge.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#F65A36] flex items-center justify-center mb-4">
                <Shapes className="w-5 h-5" />
              </div>
              <h3 className="font-outfit text-base font-bold text-[#0F2040] mb-1">Spatial Geometry</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Extraordinary 3D visual perception, architectural balance, and intuitive fraction mastery before elementary school.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-outfit text-base font-bold text-[#0F2040] mb-1">Emotional Warmth</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Nurtured through morning rhythm circles, empathetic group storytelling, and collaborative play without competition.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Flower2 className="w-5 h-5" />
              </div>
              <h3 className="font-outfit text-base font-bold text-[#0F2040] mb-1">Ecological Reverence</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                A lifelong love for nature cultivated through hands-in-dirt planting, seed germination, and outdoor butterfly gardens.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4">
                <Palette className="w-5 h-5" />
              </div>
              <h3 className="font-outfit text-base font-bold text-[#0F2040] mb-1">Creative Confidence</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Transforming raw materials into original artistic forms builds intrinsic creative problem-solving skills.
              </p>
            </div>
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
              <span className="text-xs font-bold text-slate-400">Next Pedagogical Pillar:</span>
              <Link
                href="/models/montessori"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#0284C7]/40 text-[#0284C7] text-xs font-bold hover:bg-[#F0F9FF] transition-colors shadow-2xs"
              >
                <span>The Montessori Model</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
