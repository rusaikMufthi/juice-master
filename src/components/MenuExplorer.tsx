"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Clock,
  ExternalLink,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from "@/data/menu";
import { BRAND } from "@/lib/constants";
import { MenuCard } from "@/components/MenuCard";

export function MenuExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawParam = searchParams.get("category") as MenuCategoryId | null;

  const selectedCategory: MenuCategoryId | "all" =
    rawParam && MENU_CATEGORIES.some((c) => c.id === rawParam)
      ? rawParam
      : "all";
  const [query, setQuery] = useState("");

  const handleSelectCategory = (cat: MenuCategoryId | "all") => {
    if (cat === "all") {
      router.replace("/menu", { scroll: false });
    } else {
      router.replace(`/menu?category=${cat}`, { scroll: false });
    }
  };

  const normalizedQuery = query.trim().toLowerCase();

  const groupedSections = useMemo(() => {
    const catsToShow =
      selectedCategory === "all"
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === selectedCategory);

    return catsToShow
      .map((meta) => {
        const items = MENU_ITEMS.filter((item) => {
          if (item.category !== meta.id) return false;
          if (!normalizedQuery) return true;
          return (
            item.name.toLowerCase().includes(normalizedQuery) ||
            (item.description?.toLowerCase().includes(normalizedQuery) ?? false)
          );
        });
        return { meta, items };
      })
      .filter((section) => section.items.length > 0);
  }, [selectedCategory, normalizedQuery]);

  const totalMatches = groupedSections.reduce(
    (sum, s) => sum + s.items.length,
    0
  );

  return (
    <div className="bg-[#FFFDF7] pb-20">
      {/* Menu Hero Banner */}
      <section className="border-b border-[#FFD600]/30 bg-gradient-to-b from-[#FFF9E8] to-[#FFFDF7] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD600] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#202020]">
                <Sparkles className="h-3.5 w-3.5 text-[#D41450]" />
                Complete Wellawatta Menu
              </span>
              <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#202020] sm:text-5xl">
                Our Full Menu
              </h1>
              <p className="mt-3 text-base text-[#202020]/75 sm:text-lg">
                All prices in Sri Lankan Rupees (LKR). Available for dine-in and
                takeaway from 7:00 AM – 11:00 PM daily, or order online via Uber
                Eats and PickMe.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:max-w-sm">
              <label htmlFor="menu-search" className="sr-only">
                Search menu items
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#202020]/50" />
                <input
                  id="menu-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search mango, noodles, falooda..."
                  className="h-12 w-full rounded-full border border-black/15 bg-white pl-11 pr-10 text-sm font-medium text-[#202020] placeholder:text-[#202020]/45 shadow-xs focus:border-[#D41450] focus:outline-none focus:ring-2 focus:ring-[#D41450]/20"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#202020]/60 hover:bg-black/5 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Sticky Category Pills */}
          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              className={`shrink-0 min-h-[42px] rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#D41450] text-white shadow-md shadow-[#D41450]/20"
                  : "bg-white text-[#202020]/80 border border-black/10 hover:bg-[#FFD600]/30"
              }`}
            >
              All Categories ({MENU_ITEMS.length})
            </button>
            {MENU_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`shrink-0 min-h-[42px] rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#202020] text-[#FFD600] shadow-md"
                      : "bg-white text-[#202020]/80 border border-black/10 hover:bg-[#FFD600]/30"
                  }`}
                >
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ordering Notice Bar */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#16A34A]/20 bg-[#16A34A]/8 p-4 sm:flex-row sm:items-center sm:px-6">
          <p className="text-sm font-medium text-[#202020]">
            <strong className="font-bold text-[#16A34A]">
              Ready to order?
            </strong>{" "}
            Showing {totalMatches} item{totalMatches === 1 ? "" : "s"}. Place
            online delivery orders through Uber Eats or PickMe.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={BRAND.ordering.uberEats}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#06C167] px-4 py-2 text-xs font-bold text-white hover:bg-[#05a859] transition-colors"
            >
              <span>Uber Eats</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={BRAND.ordering.pickMe}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#FFD600] px-4 py-2 text-xs font-bold text-[#202020] hover:bg-[#f2ca00] transition-colors"
            >
              <span>PickMe</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Category Sections */}
      <div className="mx-auto mt-10 max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
        {groupedSections.length === 0 ? (
          <div className="rounded-3xl border border-black/10 bg-white p-12 text-center">
            <p className="font-heading text-xl font-bold text-[#202020]">
              No matching menu items found
            </p>
            <p className="mt-2 text-sm text-[#202020]/65">
              Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                handleSelectCategory("all");
              }}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[#D41450] px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          groupedSections.map(({ meta, items }) => {
            if (meta.id === "noodles") {
              const onePerson = items.filter(
                (i) => i.packType === "one-person"
              );
              const familyPack = items.filter(
                (i) => i.packType === "family-pack"
              );
              return (
                <section
                  key={meta.id}
                  id={meta.id}
                  className="scroll-mt-24 rounded-[2rem] bg-[#1D1D1F] p-6 text-white sm:p-8 lg:p-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <h2 className="font-heading text-2xl font-extrabold text-[#FFD600] sm:text-3xl">
                        NOODLES MASTER – CHEESY. DELICIOUS. SATISFYING.
                      </h2>
                      <p className="mt-1.5 text-sm text-white/75">
                        {meta.description}
                      </p>
                    </div>
                    {meta.prepTime && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-[#FFD600]">
                        <Clock className="h-3.5 w-3.5" />
                        Preparation Time: {meta.prepTime}
                      </span>
                    )}
                  </div>

                  {onePerson.length > 0 && (
                    <div className="mt-7">
                      <h3 className="mb-4 inline-flex items-center gap-2 font-heading text-base font-extrabold uppercase tracking-wider text-white">
                        <Users className="h-4 w-4 text-[#FFD600]" />
                        One Person
                      </h3>
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {onePerson.map((item) => (
                          <MenuCard
                            key={item.id}
                            item={item}
                            variant="dark"
                            aspect="4/3"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {familyPack.length > 0 && (
                    <div className="mt-9">
                      <h3 className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFD600] px-4 py-1.5 font-heading text-sm font-extrabold uppercase tracking-wider text-[#202020]">
                        <Users className="h-4 w-4" />
                        Family Pack – 4 Persons
                      </h3>
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {familyPack.map((item) => (
                          <MenuCard
                            key={item.id}
                            item={item}
                            variant="dark"
                            aspect="4/3"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              );
            }

            return (
              <section
                key={meta.id}
                id={meta.id}
                className="scroll-mt-24 space-y-6"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-4">
                  <div>
                    <h2 className="font-heading text-2xl font-extrabold text-[#202020] sm:text-3xl">
                      {meta.label}
                    </h2>
                    <p className="mt-1 text-sm text-[#202020]/70">
                      {meta.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {meta.prepTime && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/10 px-3.5 py-1.5 text-xs font-bold text-[#16A34A]">
                        <Clock className="h-3.5 w-3.5" />
                        Preparation Time: {meta.prepTime}
                      </span>
                    )}
                    {meta.id === "fried-rice" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D41450] px-3.5 py-1.5 text-xs font-bold text-white">
                        <Clock className="h-3.5 w-3.5" />
                        Availability: 12:00 PM – 9:30 PM ONLY
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {items.map((item) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      aspect={meta.id === "fresh-juices" ? "square" : "4/3"}
                    />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
