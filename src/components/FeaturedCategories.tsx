"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { FEATURED_CATEGORIES } from "@/data/menu";

export function FeaturedCategories() {
  return (
    <section
      id="categories"
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="featured-categories-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#16A34A]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#16A34A]">
              Explore By Craving
            </span>
            <h2
              id="featured-categories-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#202020] sm:text-4xl"
            >
              Crafted Fresh Across Every Category
            </h2>
            <p className="mt-2.5 text-base text-[#202020]/70">
              From morning Pol Rotti and hot Ceylon tea to fresh fruit juices,
              cheesy Noodles Master, and chilled Falooda.
            </p>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D41450] hover:underline"
          >
            View Complete Menu
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <Link
                href={category.href}
                className="seasonal-themed-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/8 bg-[#FFFDF7] shadow-[0_6px_24px_rgba(32,32,32,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(32,32,32,0.11)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF9E8]">
                  <Image
                    src={category.image}
                    alt={`${category.title} at Juice Master LK`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-107"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#202020] shadow-xs">
                    {category.itemCountLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#202020] group-hover:text-[#D41450] transition-colors">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#202020]/70">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#16A34A]">
                    <span>Explore</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
