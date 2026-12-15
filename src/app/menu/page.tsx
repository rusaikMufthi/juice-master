import type { Metadata } from "next";
import { Suspense } from "react";
import { MenuExplorer } from "@/components/MenuExplorer";

export const metadata: Metadata = {
  title: "Full Menu | Fresh Juices, Milkshakes, Noodles & More",
  description:
    "Explore the complete Juice Master LK menu in Sri Lankan Rupees (LKR): 16 fresh juices, milkshakes, breakfast, hot beverages, short eats, cakes, desserts, Noodles Master, and Chicken Fried Rice.",
};

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm font-medium text-[#202020]/70">
          Loading Juice Master LK menu...
        </div>
      }
    >
      <MenuExplorer />
    </Suspense>
  );
}
