"use client";

import { useState } from "react";
import Image from "next/image";
import { Clock, Coffee, Croissant, CakeSlice, UtensilsCrossed } from "lucide-react";
import { motion } from "framer-motion";
import { MENU_ITEMS, type MenuCategoryId } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";

const MORNING_TABS: {
  id: MenuCategoryId;
  label: string;
  prepTime?: string;
  icon: typeof Coffee;
}[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    prepTime: "5–10 minutes",
    icon: Croissant,
  },
  {
    id: "hot-beverages",
    label: "Hot Beverages",
    prepTime: "5–10 minutes",
    icon: Coffee,
  },
  {
    id: "short-eats",
    label: "Short Eats",
    prepTime: "5–10 minutes",
    icon: UtensilsCrossed,
  },
  {
    id: "cakes",
    label: "Cakes",
    icon: CakeSlice,
  },
];

export function MorningDelightsSection() {
  const [activeTab, setActiveTab] = useState<MenuCategoryId>("breakfast");
  const currentTab = MORNING_TABS.find((t) => t.id === activeTab)!;
  const items = MENU_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section
      id="breakfast-hot-drinks"
      className="bg-[#FFF9E8] py-16 sm:py-20 lg:py-24"
      aria-labelledby="breakfast-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Feature Banner */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF8C24]/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FF8C24]">
              From 7:00 AM Daily
            </span>
            <h2
              id="breakfast-heading"
              className="font-heading text-3xl font-extrabold tracking-tight text-[#202020] sm:text-4xl"
            >
              Breakfast, Hot Beverages, Short Eats &amp; Cakes
            </h2>
            <p className="max-w-2xl text-base text-[#202020]/75">
              Start your morning in Wellawatta with freshly made Pol Rotti and
              Sambal, warm sandwiches, Ceylon Milk Tea, crisp Short Eats, and
              soft homemade-style cake slices.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-4 border-white shadow-lg">
              <Image
                src="/images/breakfast-pol-rotti-tea.jpg"
                alt="Fresh Sri Lankan Pol Rotti with spicy sambal and frothy Milk Tea"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Category Switcher Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-4">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Breakfast, Hot Beverages, Short Eats and Cakes"
          >
            {MORNING_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#202020] text-[#FFD600] shadow-md"
                      : "bg-white text-[#202020]/80 hover:bg-[#FFD600]/30"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {currentTab.prepTime && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#16A34A] shadow-xs">
              <Clock className="h-3.5 w-3.5" />
              Preparation Time: {currentTab.prepTime}
            </span>
          )}
        </div>

        {/* Items Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item) => (
            <MenuCard key={item.id} item={item} aspect="4/3" />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
