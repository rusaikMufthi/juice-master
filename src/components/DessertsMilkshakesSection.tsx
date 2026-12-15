"use client";

import { IceCreamCone, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { MENU_ITEMS } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";

export function DessertsMilkshakesSection() {
  const shakes = MENU_ITEMS.filter((i) => i.category === "milkshakes-iced");
  const desserts = MENU_ITEMS.filter((i) => i.category === "desserts");

  return (
    <section
      id="desserts-milkshakes"
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="desserts-milkshakes-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Milkshakes & Iced Drinks */}
        <div>
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D41450]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D41450]">
              <Sparkles className="h-3.5 w-3.5" />
              Blended Cold &amp; Creamy
            </span>
            <h2
              id="desserts-milkshakes-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#202020] sm:text-4xl"
            >
              Iced Drinks &amp; Milkshakes
            </h2>
            <p className="mt-2.5 text-base text-[#202020]/70">
              From Colombo-favourite Iced Milo and Iced Coffee to creamy Mango,
              Dates, Vanilla, and Chocolate Milkshakes.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {shakes.map((item) => (
              <MenuCard key={item.id} item={item} aspect="4/3" />
            ))}
          </motion.div>
        </div>

        {/* Desserts */}
        <div className="rounded-[2rem] border border-[#D41450]/12 bg-gradient-to-br from-[#FFF9E8] to-white p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD600] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#202020]">
                <IceCreamCone className="h-3.5 w-3.5 text-[#D41450]" />
                Sweet Finishes
              </span>
              <h3 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#202020] sm:text-3xl">
                Chilled Desserts &amp; Falooda
              </h3>
              <p className="mt-2 text-base text-[#202020]/70">
                Cool down with fresh tropical fruit salad or our iconic rose
                Falooda crowned with ice cream.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {desserts.map((item) => (
              <MenuCard key={item.id} item={item} aspect="4/3" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
