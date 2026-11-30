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
  BookOpen,
  Globe2,
  Calculator,
  HandMetal,
  ChevronRight,
  Download,
  ShieldCheck,
  Coins,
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
      "Pouring pitchers",
      "Buttoning & lacing frames",
      "Plant watering",
      "Table setting",
      "Grace & courtesy rituals",
    ],
    skills: "Fine-motor coordination, independence, executive focus, and care for self & community.",
    description:
      "Exercises of Practical Life provide the foundational bridge for independence and coordination. By mastering real-world tasks like pouring water, buttoning frames, and caring for plants, children build executive concentration and personal dignity.",
    controlOfErrorExample:
      "If water spills or buttons are misaligned, the material itself alerts the child visually without teacher correction, enabling independent cleanup and refinement.",
  },
  {
    id: "sensorial",
    name: "Sensorial Exploration",
    icon: <Layers className="w-5 h-5 text-[#0284C7]" />,
    tag: "Refining 9 Senses",
    apparatus: [
      "Pink Tower",
      "Brown Stair",
      "Red Rods",
      "Color Tablets",
      "Sound Cylinders",
      "Geometric Solids",
    ],
    skills: "Visual discrimination, dimension grading, tactile sensitivity, and cognitive order.",
    description:
      "Sensorial materials isolate specific physical properties—size, dimension, weight, texture, sound, and tone. By physically ordering wooden rods from 10cm to 1 meter, the child's mind internalizes mathematical gradation.",
    controlOfErrorExample:
      "The Pink Tower cannot stand with structural balance if a cube is skipped; the physical law of balance guides the child directly.",
  },
  {
    id: "language",
    name: "Language & Phonics",
    icon: <BookOpen className="w-5 h-5 text-[#0284C7]" />,
    tag: "Multi-Sensory Phonics",
    apparatus: [
      "Sandpaper Letters",
      "Movable Alphabet",
      "Metal Insets",
      "Phonetic object boxes",
    ],
    skills: "Phonics awareness, muscle memory for cursive writing, and fluent early reading.",
    description:
      "Montessori separates the muscular act of holding a pencil from the cognitive act of composing words. Tracing rough sandpaper letters burns phonetic sound into tactile, visual, and auditory memory simultaneously.",
    controlOfErrorExample:
      "If the child's finger slips off the rough sand onto smooth wood, their tactile touch instantly signals the boundary.",
  },
  {
    id: "mathematics",
    name: "Concrete Mathematics",
    icon: <Calculator className="w-5 h-5 text-[#0284C7]" />,
    tag: "Decimal Place Value (1 to 1,000)",
    apparatus: [
      "Number Rods",
      "Spindle Boxes",
      "Golden Bead Decimal System",
      "Seguin Teen / Ten Boards",
    ],
    skills: "Tactile understanding of place value (1 to 1,000), addition, subtraction, and logic.",
    description:
      "Math is never an abstract chore. Children hold a golden thousand-cube weighing in their hands, comparing it with a tiny single unit bead. They grasp operations concretely before writing them on paper.",
    controlOfErrorExample:
      "In the Spindle Box, if spindles run short or remain at the end, the child immediately realizes an error in counting without external testing.",
  },
  {
    id: "cultural",
    name: "Cultural & Cosmic Studies",
    icon: <Globe2 className="w-5 h-5 text-[#0284C7]" />,
    tag: "Science, Biology & Geography",
    apparatus: [
      "Sandpaper Globe",
      "Puzzle Maps of Continents",
      "Botany Cabinets",
      "Life Cycle Models",
    ],
    skills: "Global empathy, environmental stewardship, geography, and scientific inquiry.",
    description:
      "Giving the child a vision of the whole universe and their responsible place within it. Children explore continent maps, plant biology, and cultural harmony through hands-on wooden artifacts.",
    controlOfErrorExample:
      "Puzzle pieces of continents and botany leaves only fit into their exact geographic cut-out.",
  },
];

export default function MontessoriModelPage() {
  const [selectedZoneId, setSelectedZoneId] = useState<string>("practical-life");

  const currentZone: MontessoriZone =
    montessoriZones.find((z) => z.id === selectedZoneId) ?? montessoriZones[0]!;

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
            <span>Pedagogical Model 02</span>
            <span className="text-slate-300">•</span>
            <span className="text-[#0284C7]">Montessori Model</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-[#E0F2FE] blur-3xl opacity-70 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EFF8FF] border border-[#0284C7]/30 text-[#0284C7] text-xs font-extrabold uppercase tracking-wide">
                <Brain className="w-4 h-4" />
                <span>Pedagogical Pillar II • Dr. Maria Montessori</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#0F2040] text-xs font-extrabold shadow-2xs">
                <Coins className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>Investment : ₹ 6 - 8 Lakh</span>
              </span>
            </div>

            <h1 className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-black text-[#0F2040] tracking-tight leading-tight">
              Montessori Model
            </h1>

            <p className="font-outfit text-lg sm:text-xl font-bold text-[#0284C7]">
              &ldquo;Help Me To Do It Myself — The Prepared Environment&rdquo;
            </p>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Inspired by <strong>Dr. Maria Montessori&apos;s</strong> scientific observation of human development, our sunlit Montessori studios feature child-sized wooden shelving, natural materials, and uninterrupted work cycles. Children choose activities aligned with their developmental &ldquo;sensitive periods,&rdquo; fostering deep focus and authentic self-confidence.
            </p>

            {/* Dr. Maria Montessori Quote from Brochure Page 11 */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border-l-4 border-[#0284C7] shadow-xs">
              <p className="text-xs sm:text-sm text-slate-700 italic font-medium leading-relaxed">
                &ldquo;Scientific observation then has established that education is not what the teacher gives; education is a natural process spontaneously carried out by the human individual, and is acquired not by listening to words but by experiences upon the environment.&rdquo;
              </p>
              <p className="text-[11px] font-bold text-[#0284C7] uppercase tracking-wider mt-2">
                — Dr. Maria Montessori
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                href="/admission"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-outfit text-sm font-bold transition-all shadow-sm hover:shadow-md"
              >
                <span>Book Montessori Studio Tour</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/assests/Little Cambridge Global Preschool Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-[#0F2040] border border-slate-200/80 font-outfit text-sm font-bold transition-all shadow-xs"
              >
                <Download className="w-4 h-4 text-[#0284C7]" />
                <span>Download Official Brochure PDF</span>
              </a>
            </div>
          </div>

          {/* Montessori Visual Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-soft relative overflow-hidden">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
              <Image
                src="/assests/montessori_model.jpeg"
                alt="Little Cambridge Global Preschool & Day Care - Montessori Lab"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2040]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FDB813] block">
                  Official Montessori Lab
                </span>
                <p className="font-outfit text-sm sm:text-base font-bold">
                  Montessori Lab - Child-Sized Low Shelving & Apparatus
                </p>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-[#EFF8FF] border border-[#0284C7]/20">
              <div className="flex items-center justify-between text-xs font-bold text-[#0284C7] mb-1">
                <span>Model Investment Benchmark</span>
                <span>₹ 6 – 8 Lakh</span>
              </div>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Turnkey setup including authentic wooden Montessori sensorial apparatus, low-height birch workstations, curriculum manuals, and certified educator training.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Interactive 5 Montessori Zones Table from Brochure Page 5 */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="px-3 py-1 rounded-full bg-[#EFF8FF] text-[#0284C7] text-xs font-bold uppercase tracking-wider">
              The 5 Prepared Studio Zones
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040] mt-3">
              Montessori Zones & Core Skills Mastered
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              Explore the 5 signature zones of the Montessori prepared environment as detailed in the official curriculum guide:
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
                    <span>{zone.name}</span>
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
                    Montessori Zone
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

                  {/* Right Column: Skills */}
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
                        Control of Error:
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

      {/* SECTION 2: Motor Skills & Self-Correction Banner from Page 5 */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#0284C7]/30 shadow-soft">
          <span className="px-3 py-1 rounded-full bg-[#EFF8FF] text-[#0284C7] text-xs font-extrabold uppercase tracking-wider mb-4 inline-block">
            Motor Skills & Independent Mastery
          </span>
          <h3 className="font-outfit text-2xl sm:text-3xl font-black text-[#0F2040] leading-snug">
            Motor Skills: Every Montessori material is self-correcting, allowing children to spot and fix mistakes independently without fear of judgment, nurturing lifelong resilience.
          </h3>
        </div>

        {/* Navigation to other models */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/models/froebel"
            className="text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0F2040] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous: Froebel / Playway Model (₹ 5 – 7 Lakh)</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400">Next Pedagogical Model:</span>
            <Link
              href="/models/smart-futuristic"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#059669]/40 text-[#059669] text-xs font-bold hover:bg-[#F0FDF4] transition-colors shadow-2xs"
            >
              <span>Smart Futuristic Model (₹ 7 – 9 Lakh)</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
