"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { MENU_ITEMS, POPULAR_ITEMS } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";

export function PopularItemsSection() {
  return (
    <section
      id="popular"
      className="bg-[#FFF9E8]/60 py-16 sm:py-20 lg:py-24 border-y border-[#FFD600]/25"
      aria-labelledby="popular-items-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#FFD600] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#202020]">
              Customer Favourites
            </span>
            <h2
              id="popular-items-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#202020] sm:text-4xl"
            >
              Popular Picks at Juice Master
            </h2>
            <p className="mt-2.5 text-base text-[#202020]/70">
              Handpicked highlights from our Wellawatta menu — fresh fruit
              juices, cheesy noodles, fried rice, and classic desserts.
            </p>
          </div>
          <Link
            href="/menu"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#202020] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#D41450]"
          >
            <span>See All {MENU_ITEMS.length} Items</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45 }}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {POPULAR_ITEMS.map((item) => (
            <MenuCard key={item.id} item={item} aspect="4/3" />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
