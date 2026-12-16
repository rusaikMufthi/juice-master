"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  GlassWater,
  MapPin,
  Smartphone,
  Store,
} from "lucide-react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";
import { useSeasonalTheme } from "@/components/SeasonalThemeProvider";

const HERO_FEATURES = [
  {
    title: "16 Fresh Juices",
    icon: GlassWater,
    accent: "bg-[#16A34A]/10 text-[#16A34A]",
  },
  {
    title: "Dine-in & Takeaway",
    icon: Store,
    accent: "bg-[#FF8C24]/12 text-[#FF8C24]",
  },
  {
    title: "Online Ordering",
    detail: "Uber Eats & PickMe",
    icon: Smartphone,
    accent: "bg-[#D41450]/10 text-[#D41450]",
  },
];

export function HeroSection() {
  const theme = useSeasonalTheme();
  const seasonalCopy = {
    christmas: {
      heading: ["Celebrate the Season", "with a Fresh Sip!"],
      image: "/images/juice-pomegranate.jpg",
      imageAlt: "Fresh pomegranate juice at Juice Master LK",
      photoCaption: "A little festive joy in every glass",
      badge: "Christmas at Juice Master",
    },
    "new-year": {
      heading: ["Welcome the New Year", "with Freshness!"],
      image: "/images/hero-glass.jpg",
      imageAlt: "A refreshing fresh juice at Juice Master LK",
      photoCaption: "Raise a glass to fresh beginnings",
      badge: "Celebrate a fresh start",
    },
    normal: {
      heading: ["FRESHNESS IN", "EVERY SIP."],
      image: "/images/hero-main.jpg",
      imageAlt:
        "Fresh mango, orange, watermelon, and pineapple juices with tropical fruit at Juice Master LK",
      photoCaption: "Freshly pressed, every day",
      badge: "",
    },
  }[theme];

  return (
    <section
      id="home"
      className="seasonal-hero relative overflow-hidden bg-[var(--seasonal-hero-bg)] py-7 sm:py-10 lg:py-14"
    >
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-12 gap-y-7 px-4 sm:px-6 md:grid-cols-2 md:gap-x-8 lg:gap-x-12 lg:gap-y-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="space-y-5 md:col-start-1 md:row-start-1"
        >
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-[var(--seasonal-secondary)]/15 bg-white px-3 py-2 shadow-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#16A34A]/10 text-[var(--seasonal-secondary)]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-extrabold tracking-[0.08em] text-[#202020] sm:text-xs">
                WELLAWATTA, COLOMBO 06
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#202020]/65 sm:text-sm">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-[var(--seasonal-secondary)]"
                  aria-hidden="true"
                />
                <span>Open Daily · {BRAND.hours.daily}</span>
              </span>
            </span>
          </div>

          <div className="space-y-2.5">
            <h1
              className={`font-heading font-extrabold leading-[1.04] tracking-tight text-[#202020] ${
                theme === "normal"
                  ? "text-[2.35rem] sm:text-5xl md:text-[2.4rem] lg:text-[3.55rem]"
                  : "text-[1.9rem] sm:text-4xl md:text-[2rem] lg:text-[3rem]"
              }`}
            >
              {seasonalCopy.heading[0]}
              <span className="block text-[var(--seasonal-accent)]">
                {seasonalCopy.heading[1]}
              </span>
            </h1>
            <p className="font-heading text-lg font-semibold leading-snug text-[#202020]/85 sm:text-xl">
              Your Daily Dose of Freshness, Flavour &amp; Happiness.
            </p>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-[#202020]/70 sm:text-base">
            Discover freshly prepared juices, creamy milkshakes, delicious
            meals and refreshing treats at Juice Master, Wellawatta.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          className="relative md:col-start-2 md:row-start-1 lg:row-span-2"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.75rem] border border-white bg-[#FFF9E8] shadow-[0_18px_48px_rgba(32,32,32,0.12)]">
            <Image
              src={seasonalCopy.image}
              alt={seasonalCopy.imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
              preload={theme === "normal"}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
            />
            {theme !== "normal" && (
              <>
                <div
                  aria-hidden="true"
                  className={`seasonal-particles seasonal-particles-${theme}`}
                >
                  {Array.from({ length: 7 }, (_, index) => (
                    <span key={index} />
                  ))}
                </div>
                <span className="absolute right-3 top-3 rounded-full border border-white/40 bg-black/25 px-3 py-1.5 text-[10px] font-bold tracking-wide text-white backdrop-blur-sm sm:right-5 sm:top-5 sm:text-xs">
                  {seasonalCopy.badge}
                </span>
              </>
            )}
            <p className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3.5 py-2 text-xs font-bold text-[#202020] shadow-sm sm:bottom-5 sm:left-5 sm:text-sm">
              {seasonalCopy.photoCaption}
            </p>
          </div>
        </motion.div>

        <div className="space-y-5 md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-1">
          <Link
            href="/menu"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--seasonal-cta)] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#D41450]/15 transition-all hover:-translate-y-0.5 hover:bg-[var(--seasonal-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--seasonal-accent)] sm:w-auto sm:text-base"
          >
            Explore Our Menu
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>

          <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {HERO_FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <li
                  key={feature.title}
                  className={`flex min-w-0 items-center gap-2.5 rounded-2xl border border-black/5 bg-white px-3 py-3 shadow-sm sm:gap-3 sm:px-3.5 ${
                    index === 2 ? "col-span-2" : ""
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${feature.accent}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold leading-snug text-[#202020] sm:text-sm">
                      {feature.title}
                    </span>
                    {feature.detail && (
                      <span className="mt-0.5 block text-xs text-[#202020]/60">
                        {feature.detail}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
