"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Calendar,
  Layers,
  Search,
  BookOpen,
  Globe2,
  Calculator,
  HandMetal,
  Check,
  ChevronRight,
  Download,
  ShieldCheck,
  Scale,
} from "lucide-react";

interface MontessoriZone {
  id: string;
  name: string;
  icon: React.ReactNode;
  tag: string;
  apparatus: string[];
  skills: string;
  description: string;
  controlOfErrorExample: string;
}

const montessoriZones: MontessoriZone[] = [
  {
    id: "practical-life",
    name: "Exercises of Practical Life",
    icon: <HandMetal className="w-5 h-5 text-[#0284C7]" />,
    tag: "Motor Independence & Focus",
    apparatus: [
      "Glass pouring pitchers & grain transfer",
      "Dressing frames (buttoning, zipping, lacing)",
      "Plant watering & leaf polishing",
      "Table setting & sweeping trays",
      "Grace & courtesy greeting rituals",
    ],
    skills: "Fine-motor coordination, executive focus, spatial sequencing, and authentic care for self and community.",
    description: "Practical Life acts as the cornerstone of the Montessori studio. When a child learns to balance a pitcher of water or button a cloth frame, they are building long-span executive concentration, wrist stamina, and true autonomy.",
    controlOfErrorExample: "If water spills or buttons are misaligned, the child visually notices without adult correction and cleans or re-aligns independently.",
  },
  {
    id: "sensorial",
    name: "Sensorial Exploration",
    icon: <Layers className="w-5 h-5 text-[#0284C7]" />,
    tag: "Refining 9 Human Senses",
    apparatus: [
      "Pink Tower (1cm to 10cm graduated cubes)",
      "Brown Broad Stair & Red Long Rods",
      "Color Tablets (chromatic grading)",
      "Sound Cylinders & Smelling Jars",
      "Geometric Solids & Touch Fabrics",
    ],
    skills: "Visual discrimination, dimension grading, tactile refinement, and internal cognitive order.",
    description: "Children isolate specific physical properties—size, dimension, weight, texture, sound, and tone. By physically ordering wooden rods from 10cm to 1 meter, the mind internalizes the decimal base and mathematical order.",
    controlOfErrorExample: "The Pink Tower cannot stand stably if a cube is skipped; the physical law of balance guides the child.",
  },
  {
    id: "language",
    name: "Language & Phonics",
    icon: <BookOpen className="w-5 h-5 text-[#0284C7]" />,
    tag: "Multi-Sensory Phonics & Literacy",
    apparatus: [
      "Sandpaper Letters (tactile cursive tracing)",
      "Large Wooden Movable Alphabet",
      "Metal Insets for pencil control & design",
      "Phonetic 3D object miniatures",
      "Classified nomenclature picture cards",
    ],
    skills: "Phonemic awareness, muscle memory for cursive writing, phonetic spelling, and joyful early reading.",
    description: "Montessori separates the muscular act of holding a pencil from the intellectual act of composing words. Tracing rough sandpaper letters burns phonetic sound into tactile, visual, and auditory memory simultaneously.",
    controlOfErrorExample: "Children trace sandpaper letters; if their finger slips off the rough sand onto smooth wood, their touch immediately alerts them.",
  },
  {
    id: "mathematics",
    name: "Concrete Mathematics",
    icon: <Calculator className="w-5 h-5 text-[#0284C7]" />,
    tag: "Hands-On Math & Place Value",
    apparatus: [
      "Number Rods (quantities 1 to 10)",
      "Spindle Boxes (understanding the concept of zero)",
      "Golden Bead Decimal System (Units, Tens, Hundreds, Thousands)",
      "Seguin Teen & Ten Boards",
      "Addition & Subtraction Strip Boards",
    ],
    skills: "Tactile understanding of place value (1 to 1,000), 4 operations (+, -, ×, ÷), and logical deduction.",
    description: "Math is never an abstract chore. Children hold a golden thousand-cube weighing 1kg in their hands, comparing it with a tiny single unit bead. They grasp large numbers concretely before ever writing them on paper.",
    controlOfErrorExample: "In the Spindle Box, if spindles run short or remain at the end, the child immediately realizes an error in counting.",
  },
  {
    id: "cultural",
    name: "Cultural & Cosmic Studies",
    icon: <Globe2 className="w-5 h-5 text-[#0284C7]" />,
    tag: "Science, Biology & World Empathy",
    apparatus: [
      "Sandpaper Globe (Land vs Ocean textures)",
      "Wooden Continent Puzzle Maps with pin flags",
      "Botany Leaf Cabinets & Seed Dissection",
      "Animal Kingdom Life Cycle Models",
      "Timeline of Living Earth & Cultural Artifacts",
    ],
    skills: "Global empathy, environmental stewardship, geography, and scientific inquiry into the living universe.",
    description: "Dr. Montessori termed this 'Cosmic Education'—giving the child a vision of the whole universe and their responsible place in it. Children learn to respect all living species and world cultures.",
    controlOfErrorExample: "Puzzle pieces of continents and botany leaves only fit into their exact geographic cut-out.",
  },
];

export default function MontessoriModelPage() {
  const [selectedZoneId, setSelectedZoneId] = useState<string>("practical-life");

  const currentZone: MontessoriZone = montessoriZones.find((z) => z.id === selectedZoneId) ?? montessoriZones[0]!;

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#0F2040] font-jakarta selection:bg-[#E0F2FE] selection:text-[#0284C7]">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <Link
            href="/#models"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0284C7] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Models</span>
          </Link>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <span>Pedagogical Pillar II</span>
            <span className="text-slate-300">•</span>
            <span className="text-[#0284C7]">The Montessori Model</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-[#E0F2FE] blur-3xl opacity-70 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF8FF] border border-[#0284C7]/30 text-[#0284C7] text-xs font-extrabold uppercase tracking-wide">
              <Brain className="w-4 h-4" />
              <span>Pedagogical Pillar II • Dr. Maria Montessori</span>
            </div>

            <h1 className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-black text-[#0F2040] tracking-tight leading-tight">
              The Montessori Preschool Model
            </h1>

            <p className="font-outfit text-lg sm:text-xl font-bold text-[#0284C7]">
              &ldquo;Help Me To Do It Myself — The Prepared Environment&rdquo;
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              Inspired by <strong>Dr. Maria Montessori&apos;s</strong> scientific observation of human development, our sunlit Montessori studios feature child-sized wooden shelving, self-correcting tactile apparatus, and uninterrupted work cycles. Children choose activities aligned with their developmental &ldquo;sensitive periods,&rdquo; fostering deep focus and authentic self-confidence.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🪵 Child-Sized Low Birch Shelving
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                ✨ Self-Correcting Control of Error
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                ⏳ Uninterrupted Work Cycles
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                🎯 5 Specialized Learning Zones
              </span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Link
                href="/admission"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-outfit text-sm font-bold transition-all shadow-sm hover:shadow-md"
              >
                <span>Book a Montessori Studio Walkthrough</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/assets/Little_Cambridge_Global_Preschool_Brochure (1).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-[#0F2040] border border-slate-200/80 font-outfit text-sm font-bold transition-all shadow-xs"
              >
                <Download className="w-4 h-4 text-[#0284C7]" />
                <span>Download Prospectus</span>
              </a>
            </div>
          </div>

          {/* Control of Error Highlight Box */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
            <div className="relative -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-52 overflow-hidden rounded-t-3xl">
              <Image src="/programs/storytellers_phonics.jpg" alt="Children exploring books and early literacy together" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2040]/65 to-transparent" />
              <p className="absolute bottom-4 left-5 text-sm font-bold text-white">A prepared space for focus and independence</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#0284C7] mb-2 tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Scientific Hallmark</span>
            </div>

            <h3 className="font-outfit text-2xl font-black text-[#0F2040] mb-3">
              The &ldquo;Control of Error&rdquo;
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed font-medium mb-4">
              In a traditional classroom, an adult red-pens errors, creating fear of judgment. In our Montessori studios, <strong>every material has built-in control of error</strong>.
            </p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#F0F9FF] border border-[#0284C7]/20 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  <strong>Independent Self-Correction:</strong> If a puzzle cylinder doesn&apos;t fit or the Pink Tower tilts, the material itself signals the discrepancy.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F0F9FF] border border-[#0284C7]/20 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  <strong>Zero Fear of Failure:</strong> Children spot and fix mistakes autonomously, transforming trial-and-error into deep psychological resilience.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F0F9FF] border border-[#0284C7]/20 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  <strong>Intrinsic Motivation:</strong> Achievement comes from personal mastery rather than external gold stars or teacher praise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Interactive 5 Montessori Zones Explorer */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="px-3 py-1 rounded-full bg-[#EFF8FF] text-[#0284C7] text-xs font-bold uppercase tracking-wider">
              The 5 Prepared Studio Zones
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040] mt-3">
              Explore Our Montessori Zones & Apparatus
            </h2>
            <p className="mt-3 text-sm text-slate-600 font-medium">
              Click on each zone below to discover its signature wooden apparatus, hands-on activities, and core developmental milestones.
            </p>

            {/* Zone Selector Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {montessoriZones.map((zone) => {
                const isSelected = selectedZoneId === zone.id;
                return (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                      isSelected
                        ? "bg-[#0284C7] text-white border-[#0284C7] shadow-sm scale-105"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <span>{zone.name.split(" ")[0]}</span>
                    {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Zone Detail Card */}
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#F5FAFE] via-white to-[#EEF7FD] rounded-3xl p-6 sm:p-10 border border-[#0284C7]/30 shadow-soft">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentZone.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center">
                      {currentZone.icon}
                    </div>
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7]">
                        {currentZone.tag}
                      </span>
                      <h3 className="font-outfit text-2xl font-black text-[#0F2040]">
                        {currentZone.name}
                      </h3>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-extrabold text-[#0284C7]">
                    Authentic Montessori Material
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  {currentZone.description}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                  {/* Left Column: Signature Apparatus */}
                  <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                      Signature Apparatus & Activities:
                    </p>
                    <ul className="space-y-2.5">
                      {currentZone.apparatus.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Column: Skills & Control of Error */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="p-4 rounded-2xl bg-[#EFF8FF] border border-[#0284C7]/20">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-1">
                        Core Skills Mastered:
                      </p>
                      <p className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed">
                        {currentZone.skills}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Control of Error in Action:
                      </p>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        {currentZone.controlOfErrorExample}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 2: The Uninterrupted Work Cycle */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F2040] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#0284C7]/20 blur-3xl" />

          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="px-3 py-1 rounded-full bg-[#0284C7]/30 text-[#5DB6E0] text-xs font-bold uppercase tracking-wider">
              The Montessori Work Cycle
            </span>

            <h2 className="font-outfit text-2xl sm:text-4xl font-black">
              Why Uninterrupted Time Cycles Matter
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              In conventional preschools, children are interrupted every 20 minutes by bells or teacher transitions. At Little Cambridge, children experience <strong>uninterrupted work periods</strong> where they choose their activity, carry it to a low floor rug, repeat it until satisfied, and return it to the shelf.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
                <span className="text-2xl font-black text-[#5DB6E0] block mb-1">1. Choose</span>
                <p className="text-xs text-slate-300">
                  Child selects apparatus matching their current inner developmental urge.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
                <span className="text-2xl font-black text-[#FDB813] block mb-1">2. Deep Flow</span>
                <p className="text-xs text-slate-300">
                  Total immersion in repetitive tactile mastery builds lifelong focus stamina.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
                <span className="text-2xl font-black text-[#10B981] block mb-1">3. Completion</span>
                <p className="text-xs text-slate-300">
                  Child cleans, rolls up the rug, and returns apparatus to its exact wooden spot.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation to other models */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/models/froebel"
            className="text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0F2040] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous: Froebel Play Model</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400">Next Pedagogical Pillar:</span>
            <Link
              href="/models/smart-futuristic"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#059669]/40 text-[#059669] text-xs font-bold hover:bg-[#F0FDF4] transition-colors shadow-2xs"
            >
              <span>Smart Futuristic Model</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
