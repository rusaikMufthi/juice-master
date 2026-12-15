"use client";

import {
  CheckCircle2,
  GlassWater,
  LayoutGrid,
  Smartphone,
  Store,
} from "lucide-react";
import { motion } from "framer-motion";

const REASONS = [
  {
    title: "Freshly Prepared",
    description:
      "Enjoy refreshing drinks and delicious food prepared fresh for you.",
    icon: GlassWater,
    accent: "bg-[#16A34A]/12 text-[#16A34A]",
    ring: "hover:border-[#16A34A]/35",
  },
  {
    title: "Wide Menu Selection",
    description:
      "From fresh fruit juices to satisfying meals, discover something for everyone.",
    icon: LayoutGrid,
    accent: "bg-[#FFD600]/30 text-[#202020]",
    ring: "hover:border-[#FFD600]",
  },
  {
    title: "Dine-in & Takeaway",
    description:
      "Enjoy your favourites at our shop or take them with you.",
    icon: Store,
    accent: "bg-[#FF8C24]/15 text-[#FF8C24]",
    ring: "hover:border-[#FF8C24]/40",
  },
  {
    title: "Convenient Ordering",
    description:
      "Order your favourites through Uber Eats and PickMe.",
    icon: Smartphone,
    accent: "bg-[#D41450]/12 text-[#D41450]",
    ring: "hover:border-[#D41450]/35",
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="bg-[#FFF9E8]/70 py-16 sm:py-20 lg:py-24 border-y border-[#FFD600]/25"
      aria-labelledby="why-choose-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#16A34A]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            The Juice Master Promise
          </span>
          <h2
            id="why-choose-heading"
            className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#202020] sm:text-4xl"
          >
            Why Choose Juice Master
          </h2>
          <p className="mt-2.5 text-base text-[#202020]/70">
            Serving Wellawatta daily from 7:00 AM – 11:00 PM with fresh flavours,
            honest pricing, and welcoming service.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={`rounded-3xl border border-black/8 bg-white p-7 shadow-[0_6px_24px_rgba(32,32,32,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${reason.ring}`}
              >
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${reason.accent}`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#202020]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#202020]/70">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
