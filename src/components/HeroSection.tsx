"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MapPin,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF9E8] via-[#FFFDF7] to-white pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Subtle citrus ambient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#FFD600]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-[#FF8C24]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-2xl sm:rounded-full border border-[#16A34A]/20 bg-white px-3.5 py-1.5 shadow-xs">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#16A34A]">
                <span className="inline-flex h-2 w-2 rounded-full bg-[#16A34A]" />
                Wellawatta · Colombo
              </span>
              <span className="hidden sm:inline text-xs text-[#202020]/50">
                •
              </span>
              <span className="text-xs font-semibold text-[#202020]/80">
                Open Daily 7:00 AM – 11:00 PM
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#202020] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
                FRESHNESS IN{" "}
                <span className="relative inline-block text-[#D41450]">
                  EVERY SIP.
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-2.5 w-full rounded-full bg-[#FFD600]/65 -z-10"
                  />
                </span>
              </h1>
              <p className="font-heading text-xl font-semibold text-[#202020]/90 sm:text-2xl">
                Your Daily Dose of Freshness, Flavour &amp; Happiness.
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#202020]/75 sm:text-lg">
              Discover freshly prepared juices, creamy milkshakes, delicious
              meals and refreshing treats at Juice Master, Wellawatta.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row sm:items-center">
              <Link
                href="/menu"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#D41450] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-[#D41450]/25 transition-all hover:bg-[#b51042] hover:-translate-y-0.5"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-5 w-5" />
              </Link>

              <a
                href="#order-platforms"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-[#202020]/15 bg-[#FFD600] px-7 py-3.5 text-base font-bold text-[#202020] shadow-sm transition-all hover:bg-[#f2ca00] hover:-translate-y-0.5"
              >
                <ShoppingBag className="h-5 w-5" />
                <span>Order Now</span>
              </a>
            </div>

            {/* Quick Service Strip */}
            <div className="grid grid-cols-2 gap-3 pt-3 sm:flex sm:flex-wrap sm:items-center sm:gap-6 text-xs sm:text-sm font-semibold text-[#202020]/75">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#16A34A]/12 text-[#16A34A]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span>16 Fresh Fruit Juices</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF8C24]/15 text-[#FF8C24]">
                  <Clock className="h-4 w-4" />
                </span>
                <span>Dine-in &amp; Takeaway</span>
              </div>
              <div className="col-span-2 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D41450]/12 text-[#D41450]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>{BRAND.fullAddress}</span>
              </div>
            </div>
          </motion.div>

          {/* Layered Visual Photography Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-2xl">
              {/* Primary Hero Spread */}
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[2rem] border-4 border-white bg-[#FFF9E8] shadow-[0_24px_60px_rgba(32,32,32,0.14)]">
                <Image
                  src="/images/hero-main.jpg"
                  alt="Four glasses of fresh mango, orange, watermelon, and pineapple juices at Juice Master LK"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  preload
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl bg-white/92 px-4 py-3 backdrop-blur-md shadow-md">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
                      Freshly Pressed Daily
                    </p>
                    <p className="font-heading text-sm font-bold text-[#202020] sm:text-base">
                      Mango · Orange · Watermelon · Pineapple
                    </p>
                  </div>
                  <Link
                    href="/menu?category=fresh-juices"
                    className="shrink-0 rounded-full bg-[#FFD600] px-3.5 py-1.5 text-xs font-extrabold text-[#202020] hover:bg-[#f2ca00] transition-colors"
                  >
                    From Rs. 350/-
                  </Link>
                </div>
              </div>

              {/* Floating Secondary Glass Card (desktop/tablet accent) */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5.5,
                  ease: "easeInOut",
                }}
                className="hidden sm:block absolute -right-4 -top-6 w-36 md:w-44 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl"
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/hero-glass.jpg"
                    alt="Fresh mango and orange tropical juice glass"
                    fill
                    sizes="180px"
                    className="object-cover"
                    preload
                  />
                </div>
              </motion.div>

              {/* Floating Uber Eats & PickMe Pill */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut",
                }}
                className="hidden md:flex absolute -left-5 top-8 items-center gap-2.5 rounded-2xl border border-black/8 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#16A34A] text-xs font-extrabold text-white">
                  100%
                </span>
                <div>
                  <p className="text-xs font-bold text-[#202020]">
                    Order Online
                  </p>
                  <p className="text-[11px] text-[#202020]/65">
                    Uber Eats &amp; PickMe
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
