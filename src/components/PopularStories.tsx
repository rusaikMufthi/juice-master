"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Clock, ExternalLink, X } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId } from "@/data/menu";
import { BRAND } from "@/lib/constants";

const STORY_DURATION = 5000;

const STORY_ITEM_IDS: Record<MenuCategoryId, string[]> = {
  "fresh-juices": [
    "fj-mango",
    "fj-lemon",
    "fj-orange",
    "fj-apple",
    "fj-avocado",
    "fj-papaya",
    "fj-pineapple",
    "fj-passion",
    "fj-watermelon",
    "fj-pomegranate",
    "fj-grapes",
    "fj-carrot",
    "fj-beetroot",
    "fj-cucumber",
    "fj-mixed-fruit",
    "fj-wood-apple",
  ],
  "milkshakes-iced": [
    "mk-iced-milo",
    "mk-iced-coffee",
    "mk-vanilla",
    "mk-chocolate",
    "mk-mango",
    "mk-dates",
  ],
  breakfast: ["bf-omlet-sandwich", "bf-tuna-sandwich", "bf-pol-rotti", "bf-pancake"],
  "hot-beverages": [
    "hb-milk-tea",
    "hb-plain-tea",
    "hb-lime-plain-tea",
    "hb-black-coffee",
    "hb-nescafe",
  ],
  "short-eats": ["se-samosa", "se-pettis", "se-cutlet"],
  cakes: ["ck-chocolate", "ck-butter"],
  desserts: ["ds-falooda", "ds-fruit-salad-ice-cream", "ds-fruit-salad"],
  noodles: [
    "nm-one-veg",
    "nm-one-tuna",
    "nm-one-chicken",
    "nm-one-sausages",
    "nm-fam-veg",
    "nm-fam-tuna",
    "nm-fam-chicken",
    "nm-fam-sausages",
  ],
  "fried-rice": ["fr-chicken"],
};

const STORIES = MENU_CATEGORIES.map((category) => {
  const items = STORY_ITEM_IDS[category.id].map((id) => {
    const item = MENU_ITEMS.find((menuItem) => menuItem.id === id);
    if (!item || item.category !== category.id) {
      throw new Error(`Missing featured story menu item ${id}`);
    }
    return item;
  });

  return { category, items };
});

interface ActiveStory {
  categoryIndex: number;
  itemIndex: number;
}

export function PopularStories() {
  const [activeStory, setActiveStory] = useState<ActiveStory | null>(null);
  const isOpen = activeStory !== null;
  const storyGroup =
    activeStory === null ? null : STORIES[activeStory.categoryIndex];
  const item =
    storyGroup === null || activeStory === null
      ? null
      : storyGroup.items[activeStory.itemIndex];

  const closeStory = useCallback(() => setActiveStory(null), []);
  const showPreviousStory = useCallback(() => {
    setActiveStory((current) => {
      if (current === null || current.itemIndex === 0) return current;
      return { ...current, itemIndex: current.itemIndex - 1 };
    });
  }, []);
  const showNextStory = useCallback(() => {
    setActiveStory((current) => {
      if (current === null) return null;
      const currentGroup = STORIES[current.categoryIndex];
      if (current.itemIndex === currentGroup.items.length - 1) return null;
      return { ...current, itemIndex: current.itemIndex + 1 };
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (activeStory === null) return;

    const timer = window.setTimeout(() => {
      setActiveStory((current) => {
        if (current === null) return null;
        const currentGroup = STORIES[current.categoryIndex];
        if (current.itemIndex === currentGroup.items.length - 1) return null;
        return { ...current, itemIndex: current.itemIndex + 1 };
      });
    }, STORY_DURATION);
    return () => window.clearTimeout(timer);
  }, [activeStory]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeStory();
      if (event.key === "ArrowLeft") showPreviousStory();
      if (event.key === "ArrowRight") showNextStory();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeStory, showNextStory, showPreviousStory]);

  return (
    <>
      <section
        aria-labelledby="popular-picks-heading"
        className="bg-white py-5 sm:py-6"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="popular-picks-heading"
            className="font-heading text-lg font-extrabold text-[#202020] sm:text-xl"
          >
            Popular Picks
          </h2>

          <div className="no-scrollbar mt-3 flex gap-4 overflow-x-auto pb-1">
            {STORIES.map(({ category, items }, index) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveStory({ categoryIndex: index, itemIndex: 0 })}
                aria-label={`View ${category.shortLabel} story with ${items.length} item${items.length === 1 ? "" : "s"}`}
                className="flex w-[88px] shrink-0 flex-col items-center gap-2 text-center"
              >
                <span className="block h-[88px] w-[88px] rounded-full bg-gradient-to-tr from-[#FF8C24] via-[#D41450] to-[#84CC16] p-[3px]">
                  <span className="block h-full w-full rounded-full bg-white p-[3px]">
                    <span className="relative block h-full w-full overflow-hidden rounded-full bg-[#FFF9E8]">
                      <Image
                        src={items[0].image}
                        alt=""
                        fill
                        sizes="75px"
                        className="object-cover"
                      />
                    </span>
                  </span>
                </span>
                <span className="w-full truncate text-xs font-semibold text-[#202020] sm:text-sm">
                  {category.shortLabel}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeStory && storyGroup && item && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="popular-story-title"
          className="fixed inset-0 z-[200] h-dvh overflow-hidden bg-[#101010] text-white"
        >
          <div className="relative h-full w-full">
            <Image
              key={item.id}
              src={item.image}
              alt={`${item.name} from Juice Master LK`}
              fill
              sizes="100vw"
              preload
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/85"
            />

            <div className="absolute inset-x-0 top-0 z-30 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6">
              <div
                className="flex gap-1.5"
                role="group"
                aria-label={`Story ${activeStory.itemIndex + 1} of ${storyGroup.items.length}`}
              >
                {storyGroup.items.map((storyItem, index) => (
                  <span
                    key={storyItem.id}
                    className="h-1 flex-1 overflow-hidden rounded-full bg-white/40"
                  >
                    {index < activeStory.itemIndex && (
                      <span className="block h-full w-full rounded-full bg-white" />
                    )}
                    {index === activeStory.itemIndex && (
                      <span
                        key={item.id}
                        className="story-progress-fill block h-full w-full rounded-full bg-white"
                      />
                    )}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-white">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">
                      Juice Master · {storyGroup.category.shortLabel}
                    </p>
                    <p className="text-xs text-white/75">
                      {item.serving ?? item.badge ?? "A Juice Master favourite"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeStory}
                  aria-label="Close stories"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/30 text-white transition-colors hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="absolute inset-x-0 top-24 bottom-40 z-10 flex">
              <button
                type="button"
                onClick={showPreviousStory}
                aria-label="Previous story"
                className="h-full w-1/3 cursor-pointer"
              />
              <button
                type="button"
                onClick={showNextStory}
                aria-label="Next story"
                className="h-full w-2/3 cursor-pointer"
              />
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-10">
              <div className="mx-auto max-w-lg">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                  {item.prepTime && (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                  {item.prepTime ?? item.serving ?? storyGroup.category.shortLabel}
                </p>
                <h2
                  id="popular-story-title"
                  className="mt-3 font-heading text-3xl font-extrabold leading-tight sm:text-4xl"
                >
                  {item.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
                  {item.description}
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-heading text-lg font-extrabold text-[#FFD600] sm:text-xl">
                    {item.price}
                  </p>
                  <a
                    href={BRAND.ordering.uberEats}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pointer-events-auto inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#D41450] px-6 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#b51042]"
                  >
                    Order Now
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
                  <button
                    type="button"
                    onClick={showPreviousStory}
                    aria-label="Previous story"
                    className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextStory}
                    aria-label="Next story"
                    className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
