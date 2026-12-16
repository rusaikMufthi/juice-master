"use client";

import Image from "next/image";
import { Clock, Users } from "lucide-react";
import { motion } from "framer-motion";
import type { MenuItem } from "@/data/menu";

interface MenuCardProps {
  item: MenuItem;
  aspect?: "square" | "video" | "4/3";
  variant?: "light" | "dark";
}

export function MenuCard({
  item,
  aspect = "4/3",
  variant = "light",
}: MenuCardProps) {
  const aspectClass =
    aspect === "square"
      ? "aspect-square"
      : aspect === "video"
      ? "aspect-video"
      : "aspect-[4/3]";

  const isDark = variant === "dark";

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22 }}
      className={`seasonal-themed-card group relative flex flex-col overflow-hidden rounded-2xl border transition-shadow duration-300 ${
        isDark
          ? "border-white/10 bg-[#262626] text-white shadow-lg hover:border-[#FFD600]/45"
          : "border-black/8 bg-white text-[#202020] shadow-[0_6px_24px_rgba(32,32,32,0.05)] hover:shadow-[0_14px_34px_rgba(32,32,32,0.10)]"
      }`}
    >
      <div
        className={`relative ${aspectClass} w-full overflow-hidden bg-[#FFF9E8]`}
      >
        <Image
          src={item.image}
          alt={`${item.name} at Juice Master LK`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {item.badge && (
          <span
            className={`absolute left-3 top-3 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold tracking-wide shadow-sm ${
              item.packType === "family-pack"
                ? "bg-[#FFD600] text-[#202020]"
                : "bg-[#D41450] text-white"
            }`}
          >
            {item.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-heading text-base sm:text-[17px] font-bold leading-snug">
              {item.name}
            </h3>
          </div>

          {item.description && (
            <p
              className={`mt-1.5 text-sm leading-relaxed line-clamp-2 ${
                isDark ? "text-white/70" : "text-[#202020]/70"
              }`}
            >
              {item.description}
            </p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-black/5 pt-3">
          <span
            className={`font-heading text-base sm:text-lg font-extrabold ${
              isDark ? "text-[#FFD600]" : "text-[#D41450]"
            }`}
          >
            {item.price}
          </span>

          <div className="flex items-center gap-2 text-[11px] font-medium">
            {item.prepTime && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 ${
                  isDark
                    ? "bg-white/10 text-white/80"
                    : "bg-[#16A34A]/10 text-[#16A34A]"
                }`}
              >
                <Clock className="h-3 w-3 shrink-0" />
                {item.prepTime}
              </span>
            )}
            {item.serving && !item.prepTime && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 ${
                  isDark
                    ? "bg-white/10 text-white/80"
                    : "bg-[#FFF9E8] text-[#202020]/75"
                }`}
              >
                <Users className="h-3 w-3 shrink-0" />
                {item.serving}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
