"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";
import { SocialIcons } from "@/components/SocialIcons";

const GALLERY_PHOTOS = [
  {
    src: "/images/hero-main.jpg",
    alt: "Fresh mango, orange, watermelon, and pineapple juices at Juice Master LK",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/noodles-master.jpg",
    alt: "Cheesy Noodles Master bowl served hot",
    span: "",
  },
  {
    src: "/images/dessert-falooda.jpg",
    alt: "Rose Falooda topped with ice cream",
    span: "",
  },
  {
    src: "/images/chicken-fried-rice.jpg",
    alt: "Golden Chicken Fried Rice plate",
    span: "",
  },
  {
    src: "/images/breakfast-pol-rotti-tea.jpg",
    alt: "Sri Lankan Pol Rotti with spicy sambal and milk tea",
    span: "",
  },
];

export function SocialSection() {
  return (
    <section
      id="social"
      className="bg-[#FFF9E8] py-16 sm:py-20 lg:py-24 border-t border-[#FFD600]/25"
      aria-labelledby="social-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#D41450]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D41450]">
              Connect With Us
            </span>
            <h2
              id="social-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#202020] sm:text-4xl"
            >
              FOLLOW THE JUICE MASTER EXPERIENCE.
            </h2>
            <p className="mt-2.5 text-base text-[#202020]/70">
              See our daily pours, cheesy noodle specials, and seasonal treats on
              Instagram, TikTok, and Facebook.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <SocialIcons variant="light" />
            <a
              href={BRAND.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#D41450] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#b51042]"
            >
              <span>@juice_master24</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Curated Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-4 md:grid-rows-2"
        >
          {GALLERY_PHOTOS.map((photo, idx) => (
            <a
              key={idx}
              href={BRAND.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${photo.alt} on Juice Master Instagram`}
              className={`group relative aspect-square overflow-hidden rounded-2xl bg-white shadow-sm ${
                idx === 0 ? "col-span-2 aspect-[4/3] md:aspect-auto" : ""
              } ${photo.span}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-106"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20"
              />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
