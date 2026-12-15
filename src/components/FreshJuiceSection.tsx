"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { MENU_ITEMS } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";

type JuiceFilter = "all" | "tropical" | "wellness";

const WELLNESS_IDS = new Set([
  "fj-carrot",
  "fj-beetroot",
  "fj-cucumber",
  "fj-pomegranate",
  "fj-avocado",
  "fj-lemon",
]);

export function FreshJuiceSection() {
  const [filter, setFilter] = useState<JuiceFilter>("all");
  const allJuices = MENU_ITEMS.filter((i) => i.category === "fresh-juices");

  const visibleJuices = allJuices.filter((item) => {
    if (filter === "all") return true;
    if (filter === "wellness") return WELLNESS_IDS.has(item.id);
    return !WELLNESS_IDS.has(item.id);
  });

  return (
    <section
      id="fresh-juices"
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="fresh-juices-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#16A34A]">
              <Sparkles className="h-3.5 w-3.5" />
              16 Fresh Press Creations
            </span>
            <h2
              id="fresh-juices-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#202020] sm:text-4xl"
            >
              Fresh Juice Collection
            </h2>
            <p className="mt-2.5 text-base text-[#202020]/70">
              Every glass pressed fresh from ripe tropical fruits and garden
              harvests — from classic Mango and Wood Apple to crisp Cucumber and
              Pomegranate.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter fresh juices"
          >
            {(
              [
                { id: "all", label: "All 16 Juices" },
                { id: "tropical", label: "Tropical Fruits" },
                { id: "wellness", label: "Garden & Citrus" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[42px] rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#16A34A] text-white shadow-md shadow-[#16A34A]/25"
                      : "bg-[#FFF9E8] text-[#202020]/80 hover:bg-[#FFD600]/40"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {visibleJuices.map((juice) => (
            <MenuCard key={juice.id} item={juice} aspect="square" />
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <Link
            href="/menu?category=fresh-juices"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-[#16A34A] px-6 py-3 text-sm font-bold text-[#16A34A] transition-all hover:bg-[#16A34A] hover:text-white"
          >
            <span>Open Fresh Juices in Full Menu</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
