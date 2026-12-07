"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, Facebook, Instagram, Linkedin, Youtube, MapPin, Sparkles, AtSign } from "lucide-react";
import logonew from "../public/globalcambridgelogofull.jpeg";
import { doodleTile, toDataUri } from "./NurturingCarousel";


const footerPattern = toDataUri(doodleTile("rgba(15,32,64,0.10)"));

const SocialIcon = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
  <a
    target="_blank"
    rel="noopener noreferrer"
    href={href}
    aria-label={label}
    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F65A36] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E84A26] hover:shadow-md"
  >
    {icon}
  </a>
);

/* Official X (formerly Twitter) Icon */
const XIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/* Official Threads Icon */
const ThreadsIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 192 192" fill="currentColor" className={className} aria-hidden="true">
    <path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4384 44.7443 97.3155 44.7443 97.1918 44.745C75.2892 44.745 57.7314 59.8784 55.6599 82.2608C53.3853 106.84 66.8623 128.473 89.2899 133.407C105.783 137.034 121.282 133.056 131.026 122.99C133.567 120.364 133.523 116.148 130.916 113.627C128.291 111.087 124.075 111.13 121.554 113.737C114.288 121.248 102.392 124.167 89.7001 121.378C72.8465 117.671 62.4339 101.433 64.1486 82.8776C65.6599 66.5293 78.4776 54.745 94.8877 54.745C94.9818 54.745 95.0766 54.745 95.1707 54.745C113.398 54.8624 124.639 66.2731 125.86 86.8229C118.665 85.3421 110.887 85.0689 102.585 86.0279C81.8214 88.4287 69.3093 100.323 70.8359 114.889C72.3392 129.231 87.7289 138.411 104.996 136.415C118.669 134.834 128.618 126.702 133.624 116.037C138.647 125.797 147.283 131.259 157.659 130.825C170.892 130.272 179.99 119.213 180.007 103.541C180.027 82.4631 165.73 67.242 144.111 65.4859C140.781 65.2158 137.868 67.669 137.598 70.999C137.328 74.329 139.781 77.2419 143.111 77.512C159.208 78.8194 169.967 89.7719 169.953 103.528C169.943 113.565 164.218 120.366 156.467 120.69C150.151 120.954 144.197 117.069 140.239 109.919C143.344 102.738 144.409 95.2195 141.537 88.9883ZM102.261 126.262C92.7937 127.356 82.4616 122.392 81.3323 111.615C80.2523 101.306 88.9046 95.105 101.442 93.6554C108.625 92.825 115.347 93.266 121.579 94.9458C119.571 113.882 111.455 125.2 102.261 126.262Z" />
  </svg>
);

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Our Story", href: "/ourstory" },
  { name: "Learning Models", href: "/models" },
  { name: "Learning Pathways", href: "/#pathways" },
  { name: "Our Locations", href: "/ourlocations" },
  { name: "Partner With Us", href: "/partner" },
];

const exploreLinks = [
  { name: "Contact", href: "/contact" },
  { name: "Admission", href: "/admission" },
  { name: "Find a Campus", href: "/ourlocations" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
];

const linkClass = "text-sm font-medium text-[#0F2040]/85 transition-colors hover:text-white";

const Footer = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => { });
    }
  }, []);

  return (
    <footer
      className="relative py-20 overflow-hidden bg-[#5DB6E0] font-jakarta text-[#0F2040]"
      style={{ backgroundImage: footerPattern, backgroundSize: "260px 260px" }}
    >
      {/* Background Giraffe Video Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          style={{ objectFit: "fill" }}
          className="absolute inset-0 h-full w-full object-fill opacity-40 mix-blend-multiply"
        >
          <source src="/assests/girafeemovingirafeefooter.mp4" type="video/mp4" />
          <source src="/assets/girafeemovingirafeefooter.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-8 pt-14 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-2xl bg-white/95 shadow-sm hover:shadow-md transition-shadow group border border-white/60"
            >
              <div className="relative h-12 w-12 sm:h-[120px] sm:w-[320px] shrink-0">
                <Image src={logonew} alt="Little Cambridge Global Logo" fill className="object-contain" />
              </div>

            </Link>
            <p className="mt-5 max-w-xs text-sm font-medium leading-relaxed">
              At Little Cambridge Global, we believe early years are the foundation of a child&apos;s future.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <SocialIcon
                href="https://www.facebook.com/profile.php?id=61594729036944"
                icon={<Facebook className="h-4 w-4" />}
                label="Facebook"
              />
              <SocialIcon
                href="https://www.instagram.com/littlecambridgeglobalpreschool?psln=Nm4ycXUwcmpnemFs"
                icon={<Instagram className="h-4 w-4" />}
                label="Instagram"
              />
              <SocialIcon
                href="https://www.threads.com/@littlecambridgeglobalpreschool"
                icon={<AtSign className="h-4 w-4" />}
                label="Threads"
              />
              <SocialIcon
                href="https://x.com/LCGPreSchool"
                icon={<XIcon className="h-3.5 w-3.5" />}
                label="X"
              />
              <SocialIcon
                href="https://www.linkedin.com/company/little-cambridge-global-preschool-day-care/"
                icon={<Linkedin className="h-4 w-4" />}
                label="LinkedIn"
              />
              <SocialIcon
                href="https://www.youtube.com/@LittleCambridgeGlobalPreschool"
                icon={<Youtube className="h-4 w-4" />}
                label="YouTube"
              />
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links" className="lg:col-span-2">
            <h3 className="font-outfit text-lg font-bold">Quick links</h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Explore */}
          <nav aria-label="Explore" className="lg:col-span-2">
            <h3 className="font-outfit text-lg font-bold">Explore</h3>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="font-outfit text-lg font-bold">Contact Us</h3>
            <ul className="mt-5 space-y-4 text-sm font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F65A36]" />
                <span>
                  <strong className="font-bold">Corporate office:</strong>
                  <br />
                  E 374, Nirman Vihar, Vikas Marg Opp. Metro Pillar No. 69, New Delhi-110092
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#F65A36]" />
                <a href="tel:+917340655077" className="transition-colors hover:text-white">
                  +91 734 065 5077
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#F65A36]" />
                <a href="mailto:info@littlecambridgeglobal.com" className="break-all transition-colors hover:text-white">
                  info@littlecambridgeglobal.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Wavy orange divider */}
      <svg aria-hidden className="relative z-10 block h-3 w-full" viewBox="0 0 1440 12" preserveAspectRatio="none" fill="none">
        <path
          d="M0 6 Q 20 0 40 6 T 80 6 T 120 6 T 160 6 T 200 6 T 240 6 T 280 6 T 320 6 T 360 6 T 400 6 T 440 6 T 480 6 T 520 6 T 560 6 T 600 6 T 640 6 T 680 6 T 720 6 T 760 6 T 800 6 T 840 6 T 880 6 T 920 6 T 960 6 T 1000 6 T 1040 6 T 1080 6 T 1120 6 T 1160 6 T 1200 6 T 1240 6 T 1280 6 T 1320 6 T 1360 6 T 1400 6 T 1440 6"
          stroke="#F65A36"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <p className="relative z-10 py-5 text-center text-xs font-medium">
        Copyright by ©{new Date().getFullYear()} Little Cambridge Global. Crafted for curious young minds.
      </p>
    </footer>
  );
};

export default Footer;