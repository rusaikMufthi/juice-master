"use client";

import Image from "next/image";
import { Clock, Flame, Users } from "lucide-react";
import { motion } from "framer-motion";
import { MENU_ITEMS } from "@/data/menu";
import { BRAND } from "@/lib/constants";

export function NoodlesMasterSection() {
  const noodlesItems = MENU_ITEMS.filter((i) => i.category === "noodles");
  const onePerson = noodlesItems.filter((i) => i.packType === "one-person");
  const familyPack = noodlesItems.filter((i) => i.packType === "family-pack");

  return (
    <section
      id="noodles-master"
      className="relative overflow-hidden bg-[#1D1D1F] py-16 text-white sm:py-20 lg:py-24"
      aria-labelledby="noodles-master-heading"
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#FFD600]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#FF8C24]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Header + Showcase Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD600] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#202020]">
                <Flame className="h-3.5 w-3.5 text-[#D41450]" />
                Signature Kitchen Special
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white/90">
                <Clock className="h-3.5 w-3.5 text-[#FFD600]" />
                Preparation Time: 15 minutes
              </span>
            </div>

            <h2
              id="noodles-master-heading"
              className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:leading-tight"
            >
              NOODLES MASTER –{" "}
              <span className="text-[#FFD600]">
                CHEESY. DELICIOUS. SATISFYING.
              </span>
            </h2>

            <p className="text-base leading-relaxed text-white/75">
              Generously tossed with melted cheese and your choice of veg, tuna,
              chicken, or sausages. Available as single bowls or 4-person
              Family Packs.
            </p>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <Image
                src="/images/noodles-master.jpg"
                alt="Cheesy wok-tossed Noodles Master bowl at Juice Master LK"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="rounded-full bg-black/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                  Freshly prepared in 15 mins
                </span>
                <a
                  href={BRAND.ordering.uberEats}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#D41450] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#b51042] transition-colors"
                >
                  Order Noodles
                </a>
              </div>
            </div>
          </motion.div>

          {/* Two Menu Groups: One Person & Family Pack */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* ONE PERSON */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-7 backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#FFD600]">
                    <Users className="h-4 w-4" />
                  </span>
                  <h3 className="font-heading text-lg font-extrabold tracking-wide text-white uppercase">
                    ONE PERSON
                  </h3>
                </div>
                <span className="text-xs font-semibold text-white/60">
                  Single Serving · 15 min prep
                </span>
              </div>

              <div className="mt-4 divide-y divide-white/10">
                {onePerson.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="font-heading text-base font-bold text-white">
                        {item.name}
                      </p>
                      <p className="text-xs text-white/60 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/10 px-3.5 py-1.5 font-heading text-sm font-extrabold text-[#FFD600]">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAMILY PACK – 4 PERSONS */}
            <div className="relative rounded-3xl border-2 border-[#FFD600]/70 bg-gradient-to-br from-[#2B2512] via-[#242018] to-[#1D1D1F] p-6 sm:p-7 shadow-[0_20px_50px_rgba(255,214,0,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFD600]/20 pb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD600] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#202020]">
                    <Users className="h-3.5 w-3.5" />
                    FAMILY PACK – 4 PERSONS
                  </span>
                  <span className="rounded-full bg-[#D41450] px-3 py-1 text-[11px] font-bold text-white">
                    Share &amp; Save
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#FFD600]/90">
                  Serves 4 · 15 min prep
                </span>
              </div>

              <div className="mt-4 divide-y divide-white/10">
                {familyPack.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="font-heading text-base font-bold text-white">
                        {item.name}
                      </p>
                      <p className="text-xs text-white/65 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#FFD600] px-3.5 py-1.5 font-heading text-sm font-extrabold text-[#202020]">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
