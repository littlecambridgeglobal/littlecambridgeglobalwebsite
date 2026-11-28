"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  MapPin,
  MessageCircle,
  Send,
  User,
  MessageSquare,
  Globe,
  Smartphone,
  Mail,
  ChevronRight,
  Sparkles,
  Phone,
  Clock,
  Heart,
  Landmark,
  Copy,
  Check,
  ShieldCheck,
  Download,
  Building2,
  CreditCard,
  FileCheck
} from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    toast.success(`${fieldName} copied to clipboard!`);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Thank you for reaching out! A campus mentor will connect with you shortly.");
  };

  return (
    <div className="w-full bg-[#FAF8F5] text-slate-800 font-jakarta selection:bg-rose-100 selection:text-rose-900">

      {/* HEADER SECTION (Say Hello) */}
      <header className="relative pt-32 sm:pt-40 pb-12 sm:pb-16 overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-amber-50/40 to-[#FAF8F5]">
        {/* Ambient Pastel Glow */}
        <div className="absolute top-10 left-1/3 w-80 h-80 bg-amber-100/50 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-pastel-peach-100/50 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-200 text-amber-900 text-xs sm:text-sm font-bold mb-4 shadow-sm">
              <MessageCircle className="w-3.5 h-3.5 text-amber-700" />
              <span>Say Hello • Open Hearts & Warm Welcomes</span>
            </div>

            <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-4">
              Say <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-rose-500 to-rose-600">Hello.</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg lg:text-xl font-medium max-w-xl mx-auto leading-relaxed">
              Whether you have questions about learning pathways, campus visits, or partnership opportunities—we’d love to talk.
            </p>
          </motion.div>
        </div>
      </header>

      {/* =========================================
          SECTION 1: QUICK CONTACT CARDS
      ========================================= */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Card 1: Visit */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-white/80 shadow-soft text-center hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-pastel-peach-100 rounded-2xl mx-auto flex items-center justify-center mb-5 text-pastel-peach-700">
              <MapPin className="w-7 h-7" />
            </div>
            <h3 className="font-outfit text-xl font-bold text-slate-900 mb-2">Visit a Campus</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Campuses in Delhi NCR, Bangalore, Indore, & Vijayawada. Open for parent walks Mon–Sat.
            </p>
          </div>

          {/* Card 2: Call */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-white/80 shadow-soft text-center hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-pastel-sage-100 rounded-2xl mx-auto flex items-center justify-center mb-5 text-pastel-sage-700">
              <Phone className="w-7 h-7" />
            </div>
            <h3 className="font-outfit text-xl font-bold text-slate-900 mb-2">Call Direct</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium mb-2">
              Speak with a friendly admissions counselor:
            </p>
            <a href="tel:+917340655077" className="font-bold text-slate-900 hover:text-rose-600 transition-colors text-base">
              +91 734 065 5077
            </a>
          </div>

          {/* Card 3: Email */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-white/80 shadow-soft text-center hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-pastel-lavender-100 rounded-2xl mx-auto flex items-center justify-center mb-5 text-pastel-lavender-700">
              <Mail className="w-7 h-7" />
            </div>
            <h3 className="font-outfit text-xl font-bold text-slate-900 mb-2">Email Us</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium mb-2">
              We respond promptly within 24 hours:
            </p>
            <a href="mailto:info@littlecambridgeglobal.com" className="font-bold text-slate-900 hover:text-rose-600 transition-colors text-base break-words">
              info@littlecambridgeglobal.com
            </a>
          </div>

        </div>
      </section>

      {/* =========================================
          SECTION 2: MESSAGE FORM & WHATSAPP BENTO
      ========================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Form (col-span-7) */}
          <div className="lg:col-span-7 bg-white/90 backdrop-blur-md rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-12 border border-white shadow-soft">
            <div className="mb-8">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-pastel-sage-100 text-pastel-sage-800">
                Send a Note
              </span>
              <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                Drop us a line
              </h2>
              <p className="text-slate-600 text-sm font-medium mt-1">
                Tell us a bit about your child or your inquiry, and we will be in touch.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-pastel-sage-50 border border-pastel-sage-200 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-pastel-sage-100 text-pastel-sage-800 mx-auto flex items-center justify-center font-bold">
                  ✓
                </div>
                <h3 className="font-outfit font-bold text-xl text-slate-900">Message Received!</h3>
                <p className="text-sm text-slate-600 font-medium">
                  Thank you for saying hello. A member of our family will connect with you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Your Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Priya Sharma"
                      className="w-full bg-slate-50 border-2 border-slate-200/80 rounded-2xl py-3 px-4 text-sm font-medium text-slate-800 focus:outline-none focus:border-rose-400 focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full bg-slate-50 border-2 border-slate-200/80 rounded-2xl py-3 px-4 text-sm font-medium text-slate-800 focus:outline-none focus:border-rose-400 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Email Address *</label>
                    <input
                      required
                      type="email"
                      placeholder="you@domain.com"
                      className="w-full bg-slate-50 border-2 border-slate-200/80 rounded-2xl py-3 px-4 text-sm font-medium text-slate-800 focus:outline-none focus:border-rose-400 focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Nearest Campus</label>
                    <select className="w-full bg-slate-50 border-2 border-slate-200/80 rounded-2xl py-3 px-4 text-sm font-medium text-slate-800 focus:outline-none focus:border-rose-400 focus:bg-white transition-all cursor-pointer">
                      <option value="Delhi NCR">Delhi NCR (Pitampura & Janakpuri)</option>
                      <option value="Bangalore">Bangalore (Yelahanka New Town)</option>
                      <option value="Indore">Indore (Airport Road)</option>
                      <option value="Vijayawada">Vijayawada (Ashok Nagar)</option>
                      <option value="Franchise">Interested in Partnering</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">How can we help? *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us your child's age or any specific questions..."
                    className="w-full bg-slate-50 border-2 border-slate-200/80 rounded-2xl py-3 px-4 text-sm font-medium text-slate-800 focus:outline-none focus:border-rose-400 focus:bg-white transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl shadow-soft hover:shadow-soft-lg transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right WhatsApp & Quick Answers (col-span-5) */}
          <div className="lg:col-span-5 space-y-6">

            {/* WhatsApp Quick Chat Card */}
            <div className="bg-gradient-to-br from-pastel-mint-50 via-white to-emerald-50 rounded-3xl p-8 border border-emerald-100 shadow-soft space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                <MessageCircle className="w-6 h-6" />
              </div>

              <div>
                <h3 className="font-outfit text-2xl font-bold text-slate-900 mb-2">
                  Prefer a Quick Chat?
                </h3>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">
                  Message our campus mentors directly on WhatsApp for immediate answers regarding availability, fee structure, and booking an in-person tour.
                </p>
              </div>

              <button
                onClick={() => window.open('https://wa.me/917340655077', '_blank')}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-2xl shadow-sm flex items-center justify-center gap-2 text-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp (+91 734 065 5077)</span>
              </button>

              <p className="text-[11px] text-slate-400 font-semibold text-center">
                *Active Mon–Sat, 8:30 AM to 6:30 PM
              </p>
            </div>

            {/* Safety & Culture Pill Card */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-white shadow-soft space-y-4">
              <h4 className="font-outfit font-bold text-lg text-slate-900">
                What to Expect on Your Visit
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600 font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-pastel-sage-100 text-pastel-sage-800 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">✓</span>
                  <span>Unrushed walk through the prepared Montessori discovery studios</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-pastel-peach-100 text-pastel-peach-800 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">✓</span>
                  <span>Private consultation with our lead developmental educator</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-pastel-lavender-100 text-pastel-lavender-800 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">✓</span>
                  <span>Observation of real child-led learning in action</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================
          SECTION 3: OFFICIAL BANKING & PAYMENT DETAILS
      ========================================= */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200/70">
        <div className="bg-gradient-to-br from-white via-[#F5F9FD] to-white rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 lg:p-14 border border-slate-100 shadow-soft overflow-hidden relative">
          
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#E0F2FE]/50 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFEFE6]/40 rounded-full blur-3xl pointer-events-none -z-10" />

          {/* Section Header */}
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF4FE] border border-[#2F8FD0]/30 text-[#0F2040] text-xs font-bold shadow-2xs mb-3">
              <Landmark className="w-3.5 h-3.5 text-[#2F8FD0]" />
              <span>Official Company Bank Account</span>
            </div>
            <h2 className="font-outfit text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F2040] tracking-tight">
              Banking Details for Payments & Remittances
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium mt-2 leading-relaxed">
              For admission fees, monthly tuition, daycare enrollment, and franchise partnership settlements, please use the official verified current account of Little Cambridge Global.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Interactive Details Table & Copy Cards (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Account Card */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
                
                {/* Company Name */}
                <div className="pb-3 border-b border-slate-100">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    Beneficiary / Account Name
                  </span>
                  <p className="font-outfit text-base sm:text-lg font-bold text-[#0F2040] mt-0.5">
                    Little Cambridge Global Preschool and Day Care Private Limited
                  </p>
                </div>

                {/* Bank Name & Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      Bank Name
                    </span>
                    <p className="font-outfit text-sm sm:text-base font-bold text-[#0A3B84] mt-0.5 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0A3B84]" />
                      State Bank of India (SBI)
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      Account Type
                    </span>
                    <p className="font-outfit text-sm sm:text-base font-bold text-slate-800 mt-0.5">
                      Current Account
                    </p>
                  </div>
                </div>

                {/* Account Number & IFSC with Copy Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-3 border-b border-slate-100">
                  
                  {/* Account Number */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                        Account Number
                      </span>
                      <span className="font-mono text-sm sm:text-base font-black text-[#0F2040] tracking-wide">
                        45755628715
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("45755628715", "Account Number")}
                      className={`p-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        copiedField === "Account Number"
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "bg-white hover:bg-slate-100 text-[#0F2040] border border-slate-200 shadow-2xs"
                      }`}
                      title="Copy Account Number"
                    >
                      {copiedField === "Account Number" ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span className="text-[11px]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="text-[11px]">Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* IFSC Code */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                        IFSC Code
                      </span>
                      <span className="font-mono text-sm sm:text-base font-black text-[#0F2040] tracking-wider">
                        SBIN0010269
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("SBIN0010269", "IFSC Code")}
                      className={`p-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        copiedField === "IFSC Code"
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "bg-white hover:bg-slate-100 text-[#0F2040] border border-slate-200 shadow-2xs"
                      }`}
                      title="Copy IFSC Code"
                    >
                      {copiedField === "IFSC Code" ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span className="text-[11px]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="text-[11px]">Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>

                {/* MICR & Branch */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      MICR Code
                    </span>
                    <p className="font-mono text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                      110002425
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      Branch Address
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 leading-snug">
                      Madhuban Enclave, Preet Vihar, Delhi - 110092
                    </p>
                  </div>
                </div>

              </div>

              {/* Notification Note */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 font-medium leading-relaxed">
                  <strong>Important Notice:</strong> After completing the transfer, please share the transaction UTR number or payment screenshot with our accounts team at{" "}
                  <a href="tel:+917340655077" className="font-bold underline hover:text-amber-950">
                    +91 734 065 5077
                  </a>{" "}
                  or{" "}
                  <a href="mailto:info@littlecambridgeglobal.com" className="font-bold underline hover:text-amber-950">
                    info@littlecambridgeglobal.com
                  </a>{" "}
                  for instant receipt generation and admission confirmation.
                </div>
              </div>

            </div>

            {/* Right: Bank Details Graphic Display (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[380px] rounded-3xl bg-white p-3 sm:p-4 border border-slate-200/80 shadow-soft group hover:shadow-lg transition-all duration-300">
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                  <Image
                    src="/assests/account_details.jpeg"
                    alt="Little Cambridge Global - State Bank of India Company Account Details for Payment"
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                    priority
                  />
                </div>

                <div className="mt-3.5 px-2 flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Verified Official Account
                  </span>
                  <a
                    href="/assests/account_details.jpeg"
                    download="Little_Cambridge_Bank_Details.jpeg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0F2040] hover:bg-[#1a3464] text-white text-[11px] font-bold transition-colors shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save Image</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}