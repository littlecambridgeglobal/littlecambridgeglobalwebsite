"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Shapes,
  Brain,
  Bot,
  CheckCircle2,
  Calendar,
  Clock,
  ShieldCheck,
  ChevronRight,
  Download,
  BookOpen,
  Coins,
} from "lucide-react";

export default function ModelsOverviewPage() {
  const dailyRhythm = [
    {
      time: "09:00 – 09:30 AM",
      session: "Warm Welcome, Health Check & Mindfulness",
      pedagogy: "Froebel Greeting Circle Songs & Social-Emotional Breathing",
      tag: "Froebel Model",
      color: "border-l-[#F65A36] bg-[#FFF8F5]",
    },
    {
      time: "09:30 – 10:30 AM",
      session: "Uninterrupted Montessori Work Cycle",
      pedagogy:
        "Individual selection of Practical Life, Sensorial, Phonics & Concrete Math apparatus",
      tag: "Montessori Model",
      color: "border-l-[#0284C7] bg-[#F0F9FF]",
    },
    {
      time: "10:30 – 11:15 AM",
      session: "Nutritious Organic Fruit Break & Nature Garden",
      pedagogy:
        "Outdoor Kindergarten patch, herb bed care, sensory sandpit & gross-motor agility",
      tag: "Froebel Model",
      color: "border-l-[#F65A36] bg-[#FFF8F5]",
    },
    {
      time: "11:15 – 12:15 PM",
      session: "Smart Futuristic STEAM Lab & Occupations",
      pedagogy:
        "Screen-free tactile coding floor bots, maker tinkering, kinetic projection walls & art craft",
      tag: "Smart Futuristic",
      color: "border-l-[#059669] bg-[#F0FDF4]",
    },
    {
      time: "12:15 – 01:00 PM",
      session: "Storytelling Theater & Reflection Circle",
      pedagogy:
        "Community synthesis, puppet theater, mindful gratitude & dispersal (Day Care continues to lunch)",
      tag: "Synthesis",
      color: "border-l-[#0F2040] bg-slate-50",
    },
  ];

  const modelsList = [
    {
      id: "froebel",
      title: "Froebel / Playway Model",
      subtitle: "Heart & Imagination",
      investment: "Investment : ₹ 5 - 7 Lakh",
      founder: "Friedrich Froebel (Creator of Kindergarten)",
      image: "/assests/frobel_model_School.jpeg",
      accentColor: "#F65A36",
      bgGradient: "from-[#FFF6F2] to-[#FFF0EA]",
      icon: <Shapes className="w-6 h-6 text-[#F65A36]" />,
      summary:
        "Treats play as the serious, joyful work of childhood. Sequenced wooden Gifts 1–10, creative artistic Occupations, and outdoor Kindergarten garden patches cultivate intuitive geometry, empathy, and reverence for nature.",
      corePoints: [
        "Wooden Gifts: Spheres, Cubes, Parquetry Tiles & Rings",
        "Forms of Life, Forms of Knowledge & Forms of Beauty",
        "Tactile Craft & Origami Occupations",
        "Outdoor Garden Pedagogy & Mother Songs",
      ],
      link: "/models/froebel",
    },
    {
      id: "montessori",
      title: "Montessori Model",
      subtitle: "Focus & Independence",
      investment: "Investment : ₹ 6 - 8 Lakh",
      founder: "Dr. Maria Montessori (Physician & Educator)",
      image: "/assests/montessori_model.jpeg",
      accentColor: "#0284C7",
      bgGradient: "from-[#F0F9FF] to-[#E6F4FE]",
      icon: <Brain className="w-6 h-6 text-[#0284C7]" />,
      summary:
        "Scientific prepared environment featuring child-sized wooden shelving, self-correcting apparatus, and uninterrupted work cycles aligned with sensitive periods, building executive concentration and genuine self-reliance.",
      corePoints: [
        "5 Prepared Studio Zones (Practical Life to Cosmic Studies)",
        "Self-Correcting Motor Skills Materials (Zero Fear of Error)",
        "Tactile Sandpaper Phonics & Cursive Tracing",
        "Golden Bead Concrete Decimal Math (1 to 1,000)",
      ],
      link: "/models/montessori",
    },
    {
      id: "smart-futuristic",
      title: "Smart Futuristic Model",
      subtitle: "Curiosity & Future Readiness",
      investment: "Investment : ₹ 7 - 9 Lakh",
      founder: "Tomorrow's Innovation (2040s Workforce)",
      image: "/assests/smart_futuristic.jpeg",
      accentColor: "#059669",
      bgGradient: "from-[#F0FDF4] to-[#E7F8F0]",
      icon: <Bot className="w-6 h-6 text-[#059669]" />,
      summary:
        "Prepares children for a rapidly changing world through screen-free robotics, physical directional tile coding, maker tinkering, and AI-assisted campus health and safety protocols with zero passive screen time.",
      corePoints: [
        "Screen-Free Wooden Floor Coding Bots (No screens)",
        "Zero Passive Screen Policy (No iPads / TVs)",
        "Interactive Full-Body Kinetic Projection Walls",
        "AI Pick-Up Access & True HEPA H13 Air Purification",
      ],
      link: "/models/smart-futuristic",
    },
  ];

  return (
    <div className="w-full md:mt-24  mt-4 min-h-screen bg-[#FAF8F5] text-[#0F2040] font-jakarta selection:bg-[#FFEFE6] selection:text-[#F65A36]">
      {/* Header */}
      <section className="relative pt-16 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF5EE] border border-[#F65A36]/20 text-[#F65A36] text-xs font-bold uppercase tracking-wide shadow-xs mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Prospectus & Curriculum Guide</span>
        </div>

        <h1 className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-black text-[#0F2040] tracking-tight leading-tight max-w-4xl mx-auto">
          Our Tri-Pedagogical Learning Framework
        </h1>

        <p className="mt-3 font-outfit text-base sm:text-lg font-bold text-[#F65A36]">
          &ldquo;Global standards, joyful beginnings, limitless futures&rdquo;
        </p>

        <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed">
          Nurturing curious, compassionate, and future-ready learners (<strong>Ages 1 Year to 6 Years</strong>) through an exclusive tri-pedagogical framework uniting three world-renowned educational philosophies.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/assests/Little Cambridge Global Preschool Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-bold text-[#0F2040] hover:bg-slate-50 transition-colors shadow-xs"
          >
            <Download className="w-4 h-4 text-[#F65A36]" />
            <span>Download Official Brochure PDF</span>
          </a>
          <Link
            href="/admission"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F65A36] text-white text-xs sm:text-sm font-bold hover:bg-[#E04825] transition-colors shadow-xs"
          >
            <span>Book Campus Tour</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 3 Model Cards Grid */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {modelsList.map((m) => (
            <div
              key={m.id}
              className={`rounded-3xl border border-slate-200/80 shadow-soft bg-gradient-to-b ${m.bgGradient} flex flex-col justify-between overflow-hidden`}
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={m.image}
                  alt={m.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2040]/85 via-[#0F2040]/25 to-transparent" />
                <div className="absolute top-3 right-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-extrabold text-[#0F2040] shadow-xs">
                    <Coins className="w-3 h-3 text-[#F65A36]" />
                    {m.investment}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#FDB813]">
                    {m.subtitle}
                  </p>
                  <h2 className="font-outfit text-xl font-bold leading-tight">
                    {m.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 mb-3">
                    {m.founder}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium mb-5">
                    {m.summary}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-200/60">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Signature Elements:
                    </p>
                    {m.corePoints.map((pt, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-xs font-medium text-slate-700"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: m.accentColor }}
                        />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/60">
                  <Link
                    href={m.link}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl font-outfit text-xs sm:text-sm font-bold text-white transition-all shadow-sm hover:shadow-md"
                    style={{ backgroundColor: m.accentColor }}
                  >
                    <span>Explore {m.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Rhythm Synthesis Table */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
              Harmonized Daily Rhythm
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-black text-[#0F2040] mt-3">
              A Day in the Life at Little Cambridge
            </h2>
            <p className="mt-2 text-sm text-slate-600 font-medium">
              How the three pedagogical philosophies come together seamlessly every single morning.
            </p>
          </div>

          <div className="space-y-3">
            {dailyRhythm.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 sm:p-5 rounded-2xl border border-slate-200/80 border-l-4 ${item.color} shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-[#0F2040] shrink-0">
                    <Clock className="w-3.5 h-3.5 text-[#F65A36]" />
                    <span>{item.time}</span>
                  </div>
                  <div>
                    <h3 className="font-outfit text-sm sm:text-base font-bold text-[#0F2040]">
                      {item.session}
                    </h3>
                    <p className="text-xs text-slate-600 font-medium mt-0.5">
                      {item.pedagogy}
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 self-start sm:self-center">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
