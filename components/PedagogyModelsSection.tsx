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
  Coins,
} from "lucide-react";

interface ModelCard {
  id: string;
  pillar: string;
  title: string;
  investment: string;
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
    pillar: "Model 01",
    title: "Froebel / Playway Model",
    investment: "Investment: ₹ 5 – 7 Lakh",
    image: "/assests/frobel_model_School.jpeg",
    imageAlt: "Little Cambridge Global Preschool & Day Care - Froebel / Playway School campus",
    subtitle: "Heart & Imagination",
    badge: "Play-Based Discovery",
    badgeColor: "bg-[#FFF2EE] text-[#F65A36] border-[#F65A36]/30",
    themeColor: "#F65A36",
    accentBg: "from-[#FFF6F2] via-white to-[#FFF0EA]",
    borderHover: "hover:border-[#F65A36]/50 group-hover:shadow-[0_12px_32px_rgba(246,90,54,0.12)]",
    icon: <Shapes className="w-6 h-6 text-[#F65A36]" />,
    href: "/models/froebel",
    tagline: "Purposeful play, geometric Gifts & Occupations",
    quote:
      "Founded on the pioneering work of Friedrich Froebel — the creator of the world's first Kindergarten. Children discover universal patterns of mathematics, symmetry, and harmony through self-directed creative activity.",
    coreHighlights: [
      "Froebel's 'Gifts' (Structured Play: Spheres, Divided Cubes, Parquetry)",
      "Forms of Life, Knowledge & Beauty",
      "Froebel's 'Occupations' (Clay, Paper Weaving, Origami)",
      "Mother Songs, Movement Circles & Outdoor Kindergarten Patch",
    ],
    signatureFeatures: [
      {
        label: "Gifts & Symmetry",
        desc: "Carefully sequenced wooden solids intuitively teaching fractions, balance & spatial volume",
      },
      {
        label: "Garden Pedagogy",
        desc: "Every child tends real herbs and flowers in our outdoor Kindergarten patch",
      },
    ],
    outcome:
      "Extraordinary spatial reasoning, collaborative communication, emotional warmth, and an enduring love for nature and artistic expression.",
  },
  {
    id: "montessori",
    pillar: "Model 02",
    title: "Montessori Model",
    investment: "Investment: ₹ 6 – 8 Lakh",
    image: "/assests/montessori_model.jpeg",
    imageAlt: "Little Cambridge Global Preschool & Day Care - Montessori Lab and sensorial apparatus",
    subtitle: "Focus & Independence",
    badge: "Scientific Prepared Studio",
    badgeColor: "bg-[#EFF8FF] text-[#0284C7] border-[#0284C7]/30",
    themeColor: "#0284C7",
    accentBg: "from-[#F0F9FF] via-white to-[#E6F4FE]",
    borderHover: "hover:border-[#0284C7]/50 group-hover:shadow-[0_12px_32px_rgba(2,132,199,0.12)]",
    icon: <Brain className="w-6 h-6 text-[#0284C7]" />,
    href: "/models/montessori",
    tagline: "Prepared environments & self-paced mastery",
    quote:
      "Inspired by Dr. Maria Montessori's scientific observation of human development. Child-sized wooden shelving, natural materials, and uninterrupted work cycles aligned with sensitive periods.",
    coreHighlights: [
      "5 Core Montessori Zones (Practical Life to Cosmic Studies)",
      "Self-Correcting Motor Skills Materials (Zero Fear of Error)",
      "Pink Tower, Brown Stair & Seguin Boards",
      "Tactile Sandpaper Phonics & Golden Bead Decimal Mathematics",
    ],
    signatureFeatures: [
      {
        label: "Self-Correction",
        desc: "Every material is self-correcting, allowing children to spot and fix mistakes independently",
      },
      {
        label: "Executive Focus",
        desc: "Uninterrupted work cycles fostering long-span concentration and real-world self-care habits",
      },
    ],
    outcome:
      "Deep concentration, fine-motor precision, intrinsic motivation, and real-world self-care habits.",
  },
  {
    id: "smart-futuristic",
    pillar: "Model 03",
    title: "Smart Futuristic Model",
    investment: "Investment: ₹ 7 – 9 Lakh",
    image: "/assests/smart_futuristic.jpeg",
    imageAlt: "Little Cambridge Global Preschool & Day Care - Smart Lab with robots and interactive projection",
    subtitle: "Curiosity & Future Readiness",
    badge: "Screen-Free STEAM Innovation",
    badgeColor: "bg-[#ECFDF5] text-[#059669] border-[#059669]/30",
    themeColor: "#059669",
    accentBg: "from-[#F0FDF4] via-white to-[#E7F8F0]",
    borderHover: "hover:border-[#059669]/50 group-hover:shadow-[0_12px_32px_rgba(5,150,105,0.12)]",
    icon: <Bot className="w-6 h-6 text-[#059669]" />,
    href: "/models/smart-futuristic",
    tagline: "Screen-free coding bots & interactive STEAM labs",
    quote:
      "Today's preschoolers will graduate into the workforce of the 2040s. Prepares young minds through ethical screen-free technology, early design thinking, sustainability labs, and intelligent campus safety.",
    coreHighlights: [
      "Tactile Coding Bots (Physical wooden directional floor tiles)",
      "Maker & Tinkering Studio: Safe Magnetic Circuits & Wind-Tunnels",
      "Interactive Full-Body Kinetic Projection Walls",
      "Smart Campus: AI Safety, HEPA PM2.5 Air & Smart Board AR App",
    ],
    signatureFeatures: [
      {
        label: "Zero Passive Screens",
        desc: "Children never sit passively in front of tablets or TVs; all tech is collaborative & kinesthetic",
      },
      {
        label: "Eco-Scientists",
        desc: "Solar-powered garden stations and water-conservation experiments instilling UN SDG values",
      },
    ],
    outcome:
      "Computational thinking, design engineering, global citizenship, and 100% clinically safe campus environment.",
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
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF5EE] border border-[#F65A36]/20 text-[#F65A36] text-xs font-bold tracking-wide uppercase shadow-xs mb-4">
          <span>Exclusive Tri-Pedagogical Framework</span>
        </div>



        <p className="mt-3 font-outfit text-sm sm:text-base font-bold text-[#F65A36]">
          &ldquo;Global standards, joyful beginnings, limitless futures&rdquo;
        </p>

        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
          Nurturing curious, compassionate, and future-ready learners (<strong>Ages 1 Year to 6 Years</strong>) through an exclusive tri-pedagogical framework uniting three world-renowned educational philosophies.
        </p>

        {/* Quick Tab Switcher */}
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
                <span>{m.title}</span>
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
              {/* Image-led card header */}
              <div className="relative h-60 sm:h-64 overflow-hidden">
                <Image
                  src={model.image}
                  alt={model.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07152D]/90 via-[#07152D]/20 to-transparent" />

                {/* Top Badges */}
                <div className="absolute inset-x-0 top-0 p-4 flex items-center justify-between gap-2 z-10">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${model.badgeColor}`}
                  >
                    {model.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-extrabold text-[#0F2040] shadow-xs">
                    <Coins className="w-3 h-3 text-[#F65A36]" />
                    {model.investment}
                  </span>
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute inset-x-0 bottom-0 p-5 text-white z-10">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FDB813]">
                    {model.pillar} • {model.subtitle}
                  </p>
                  <h3 className="font-outfit text-xl font-bold leading-snug mt-0.5">
                    {model.title}
                  </h3>
                </div>

                {/* Hover Reveal Card */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-[#0F2040]/95 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 z-20">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FDB813]">
                    {model.investment}
                  </span>
                  <p className="font-outfit text-lg font-bold mt-1">{model.tagline}</p>
                  <p className="text-xs leading-relaxed text-white/85 mt-2 line-clamp-4">
                    {model.quote}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col justify-between flex-1">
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

                {/* Card Bottom CTA */}
                <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-2.5">
                  <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-100">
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
                    <span>Explore {model.title}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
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
              Most preschools rely on a single methodology. By integrating three complementary approaches, every learning style thrives:
            </p>
            <ul className="mt-2 space-y-1 text-xs text-slate-600 font-medium">
              <li>
                • <strong>Heart & Imagination (Froebel):</strong> Cultivates empathy, music, storytelling, collaborative block building, and reverence for the living earth.
              </li>
              <li>
                • <strong>Focus & Independence (Montessori):</strong> Builds deep concentration, fine-motor precision, intrinsic motivation, and real-world self-care habits.
              </li>
              <li>
                • <strong>Curiosity & Future Readiness (Smart Futuristic):</strong> Introduces computational thinking, design engineering, and global citizenship without passive screen time.
              </li>
            </ul>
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
              href="/assests/Little Cambridge Global Preschool Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#0F2040] font-outfit text-xs sm:text-sm font-bold transition-all text-center"
            >
              <BookOpen className="w-4 h-4 text-[#F65A36]" />
              <span>Download Official Brochure PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
