"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Bot,
  Brain,
  ChevronRight,
  Shapes,
} from "lucide-react";

interface ModelCard {
  id: string;
  pillar: string;
  title: string;
  image: string;
  imageAlt: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  themeColor: string;
  accentBg: string;
  borderHover: string;
  icon: React.ReactNode;
  href: string;
  tagline: string;
  quote: string;
  coreHighlights: string[];
  signatureFeatures: { label: string; desc: string }[];
  outcome: string;
}

const modelsData: ModelCard[] = [
  {
    id: "froebel",
    pillar: "Pillar 01",
    title: "Froebel Play School Model",
    image: "/programs/creative_play_lab.jpg",
    imageAlt: "Children building colorful shapes together in a bright classroom",
    subtitle: "Heart & Imagination",
    badge: "Origin of Kindergarten",
    badgeColor: "bg-[#FFF2EE] text-[#F65A36] border-[#F65A36]/30",
    themeColor: "#F65A36",
    accentBg: "from-[#FFF6F2] via-white to-[#FFF0EA]",
    borderHover: "hover:border-[#F65A36]/50 group-hover:shadow-[0_12px_32px_rgba(246,90,54,0.12)]",
    icon: <Shapes className="w-6 h-6 text-[#F65A36]" />,
    href: "/models/froebel",
    tagline: "Play as the serious, joyful work of childhood",
    quote: "Children discover universal patterns of mathematics, symmetry, and harmony through self-directed creative activity.",
    coreHighlights: [
      "Froebel's 10 Wooden Gifts (Spheres, Cubes, Parquetry)",
      "Forms of Life, Knowledge & Beauty",
      "Tactile Craft & Origami Occupations",
      "Outdoor Garden & Rhythm Circles",
    ],
    signatureFeatures: [
      { label: "Gifts & Symmetry", desc: "Sequenced wooden solids teaching fractions & volume intuitively" },
      { label: "Garden Pedagogy", desc: "Tending real herb & flower patches in the outdoor kindergarten" },
    ],
    outcome: "Spatial reasoning, deep empathy, collaborative bonding & reverence for living nature.",
  },
  {
    id: "montessori",
    pillar: "Pillar 02",
    title: "Montessori Preschool Model",
    image: "/programs/storytellers_phonics.jpg",
    imageAlt: "Children exploring books and early literacy together",
    subtitle: "Focus & Independence",
    badge: "Scientific Prepared Studio",
    badgeColor: "bg-[#EFF8FF] text-[#0284C7] border-[#0284C7]/30",
    themeColor: "#0284C7",
    accentBg: "from-[#F0F9FF] via-white to-[#E6F4FE]",
    borderHover: "hover:border-[#0284C7]/50 group-hover:shadow-[0_12px_32px_rgba(2,132,199,0.12)]",
    icon: <Brain className="w-6 h-6 text-[#0284C7]" />,
    href: "/models/montessori",
    tagline: "Uninterrupted cycles & self-correcting mastery",
    quote: "Sunlit studios with child-sized wooden shelving and natural materials aligned with developmental sensitive periods.",
    coreHighlights: [
      "5 Core Prepared Zones (Practical Life to Cosmic)",
      "Self-Correcting 'Control of Error' Materials",
      "Pink Tower & Golden Bead Decimal Math",
      "Tactile Sandpaper Phonics & Metal Insets",
    ],
    signatureFeatures: [
      { label: "Control of Error", desc: "Self-correcting apparatus lets children learn fearlessly without adult judgment" },
      { label: "Uninterrupted Flow", desc: "Dedicated work cycles fostering long-span focus & intrinsic stamina" },
    ],
    outcome: "Executive concentration, fine-motor precision, intrinsic confidence & self-reliance.",
  },
  {
    id: "smart-futuristic",
    pillar: "Pillar 03",
    title: "Smart Futuristic Preschool Model",
    image: "/programs/stem_explorers.jpg",
    imageAlt: "Children exploring science materials together in a classroom",
    subtitle: "Curiosity & Future Readiness",
    badge: "Workforce of the 2040s",
    badgeColor: "bg-[#ECFDF5] text-[#059669] border-[#059669]/30",
    themeColor: "#059669",
    accentBg: "from-[#F0FDF4] via-white to-[#E7F8F0]",
    borderHover: "hover:border-[#059669]/50 group-hover:shadow-[0_12px_32px_rgba(5,150,105,0.12)]",
    icon: <Bot className="w-6 h-6 text-[#059669]" />,
    href: "/models/smart-futuristic",
    tagline: "Ethical, screen-free robotics & AI-safe campus",
    quote: "Preparing young minds for a rapidly changing world through tactile coding, STEAM tinkering, and intelligent wellness infrastructure.",
    coreHighlights: [
      "Tactile Wooden Floor Coding Bots (No screens)",
      "Maker Studio: Magnetic Circuits & Wind Tunnels",
      "Interactive Full-Body Kinetic Projection Walls",
      "AI Safety, RFID Access & True HEPA H13 Air",
    ],
    signatureFeatures: [
      { label: "Zero Passive Screens", desc: "Zero tablet or TV sitting; all tech is collaborative, tactile & kinesthetic" },
      { label: "Eco-Scientists", desc: "Solar-powered stations and water-conservation experiments for SDG awareness" },
    ],
    outcome: "Computational logic, design engineering, ethical adaptability & 360° health security.",
  },
];

export default function PedagogyModelsSection() {
  const [activeModelId, setActiveModelId] = useState<string>("froebel");

  return (
    <section className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-[#FFEFE6] blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-[#E0F2FE] blur-3xl opacity-60 pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">

        <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F2040] tracking-tight leading-tight">
          Three World-Renowned Models. <br />
        </h2>

        <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
          Rather than forcing children into a rigid single mold, Little Cambridge harmonizes
          soulful creativity, scientific independence, and forward-looking agility across three interconnected pillars.
        </p>

        {/* Quick Tab Switcher for Mobile / Quick Access */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {modelsData.map((m) => {
            const isSelected = activeModelId === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveModelId(m.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 border ${isSelected
                  ? "bg-[#0F2040] text-white border-[#0F2040] shadow-sm scale-105"
                  : "bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50"
                  }`}
              >
                <span>{m.title.split(" ")[0]} Model</span>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#F65A36]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Small Card Style Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {modelsData.map((model, idx) => {
          const isSelected = activeModelId === model.id;

          return (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              onMouseEnter={() => setActiveModelId(model.id)}
              className={`group relative rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 border bg-white ${isSelected
                ? "border-2 shadow-lg ring-2 ring-offset-2 ring-slate-100"
                : "border-slate-200/80 hover:border-slate-300 shadow-sm"
                }`}
              style={{
                borderColor: isSelected ? model.themeColor : undefined,
              }}
            >
              {/* Image-led card header with details revealed on hover/focus */}
              <div className="relative h-56 sm:h-60 overflow-hidden">
                <Image src={model.image} alt={model.imageAlt} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07152D]/80 via-[#07152D]/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${model.badgeColor}`}
                    >
                      {model.badge}
                    </span>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-white/75">
                      {model.pillar}
                    </span>
                  </div>
                  <h3 className="font-outfit text-xl font-bold leading-snug">{model.title}</h3>
                  <p className="text-xs font-bold text-white/80 uppercase tracking-wide mt-1">{model.subtitle}</p>
                </div>
                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-[#0F2040]/90 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                  <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: model.themeColor }}>{model.subtitle}</p>
                  <p className="font-outfit text-xl font-bold mt-2">{model.tagline}</p>
                  <p className="text-sm leading-relaxed text-white/80 mt-3">{model.quote}</p>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <div className="space-y-2 mb-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      Key Curriculum Elements:
                    </p>
                    {model.coreHighlights.map((hl, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs font-medium text-slate-600">
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: model.themeColor }}
                        />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Bottom CTA */}
              <div className="pt-4 mt-4 border-t border-slate-200/60 flex flex-col gap-2.5">
                <div className="bg-white/80 rounded-xl p-2.5 border border-slate-200/50">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                    Developmental Outcome
                  </p>
                  <p className="text-[11px] text-slate-700 font-medium leading-relaxed">
                    {model.outcome}
                  </p>
                </div>

                <Link
                  href={model.href}
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl font-outfit text-xs sm:text-sm font-bold text-white transition-all duration-200 shadow-sm hover:shadow-md group/btn"
                  style={{ backgroundColor: model.themeColor }}
                >
                  <span>Explore {model.title.split(" ")[0]} Model</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Holistic Whole-Child Synthesis Footer Strip */}
      <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F65A36] animate-pulse" />
              <h4 className="font-outfit text-lg sm:text-xl font-black text-[#0F2040]">
                Why Our Tri-Pedagogical Blend Works
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              Most preschools rely solely on a single rigid methodology. By synthesizing <strong>Froebel</strong> (Heart & Imagination), <strong>Montessori</strong> (Focus & Independence), and <strong>Smart Futuristic</strong> (Curiosity & 2040s Readiness), every learning style thrives naturally.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            <Link
              href="/models"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#0F2040] hover:bg-[#1a3464] text-white font-outfit text-xs sm:text-sm font-bold transition-all shadow-sm hover:shadow-md text-center"
            >
              <span>Compare All 3 Models</span>
              <ChevronRight className="w-4 h-4 text-[#FDB813]" />
            </Link>
            <a
              href="/assets/Little_Cambridge_Global_Preschool_Brochure (1).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#0F2040] font-outfit text-xs sm:text-sm font-bold transition-all text-center"
            >
              <BookOpen className="w-4 h-4 text-[#F65A36]" />
              <span>View Prospectus PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
