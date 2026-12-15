"use client";

import Image from "next/image";
import { Clock, ExternalLink, Users, Utensils } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";

export function FriedRicePromoSection() {
  return (
    <section
      id="chicken-fried-rice"
      className="relative overflow-hidden bg-gradient-to-br from-[#FFF9E8] via-[#FFEEC2]/60 to-[#FFF9E8] py-16 sm:py-20"
      aria-labelledby="fried-rice-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[2rem] border border-[#FF8C24]/25 bg-white shadow-[0_24px_60px_rgba(32,32,32,0.09)]"
        >
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            {/* Image Column */}
            <div className="relative aspect-[4/3] w-full lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[430px] overflow-hidden bg-[#202020]">
              <Image
                src="/images/chicken-fried-rice.jpg"
                alt="Aromatic Chicken Fried Rice served hot at Juice Master LK"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#D41450] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg">
                <Clock className="h-3.5 w-3.5" />
                12:00 PM – 9:30 PM ONLY
              </div>
            </div>

            {/* Content Column */}
            <div className="p-7 sm:p-10 lg:col-span-6 lg:p-12 space-y-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF8C24]/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FF8C24]">
                <Utensils className="h-3.5 w-3.5" />
                Lunch &amp; Dinner Special
              </span>

              <div>
                <h2
                  id="fried-rice-heading"
                  className="font-heading text-3xl font-extrabold tracking-tight text-[#202020] sm:text-4xl"
                >
                  CRAVING SOMETHING DELICIOUS?
                </h2>
                <p className="mt-3 font-heading text-2xl font-bold text-[#D41450]">
                  Chicken Fried Rice — Rs. 450/- only
                </p>
              </div>

              <p className="text-base leading-relaxed text-[#202020]/75">
                Freshly wok-tossed golden basmati fried rice with tender chicken,
                egg, crisp vegetables, and rich house seasoning — prepared hot
                for a satisfying solo meal.
              </p>

              {/* Key Info Badges */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-black/8 bg-[#FFF9E8] p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD600] text-[#202020]">
                    <Users className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#202020]/55">
                      Serving Size
                    </p>
                    <p className="font-heading text-sm font-bold text-[#202020]">
                      1 Person
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[#D41450]/20 bg-[#D41450]/5 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D41450] text-white">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#D41450]">
                      Availability
                    </p>
                    <p className="font-heading text-sm font-extrabold text-[#202020]">
                      12:00 PM – 9:30 PM ONLY
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Now CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={BRAND.ordering.uberEats}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D41450] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#D41450]/20 transition-all hover:bg-[#b51042]"
                >
                  <span>Order Now on Uber Eats</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.ordering.pickMe}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FFD600] px-6 py-3 text-sm font-bold text-[#202020] shadow-xs transition-all hover:bg-[#f2ca00]"
                >
                  <span>Order on PickMe</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
