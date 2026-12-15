"use client";

import { ExternalLink, ShoppingBag, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";

export function OrderingPlatformsSection() {
  return (
    <section
      id="order-platforms"
      className="relative overflow-hidden bg-[#1D1D1F] py-16 text-white sm:py-20 lg:py-24"
      aria-labelledby="ordering-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-[#FFD600]/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD600] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#202020]">
            <Smartphone className="h-3.5 w-3.5" />
            Online Delivery
          </span>
          <h2
            id="ordering-heading"
            className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            YOUR FAVOURITES ARE JUST A TAP AWAY.
          </h2>
          <p className="mt-3 text-base text-white/75 sm:text-lg">
            Enjoy Juice Master from the comfort of your home. Order through your
            favourite delivery platform.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {/* Uber Eats Card */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.06] p-7 sm:p-8 backdrop-blur-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#06C167] text-white shadow-lg">
                    <span className="font-heading text-xl font-extrabold tracking-tight">
                      Uber
                    </span>
                  </div>
                  <div>
                    <p className="font-heading text-2xl font-extrabold text-white">
                      Uber <span className="text-[#06C167]">Eats</span>
                    </p>
                    <p className="text-xs font-medium text-white/60">
                      Official Store · Wellawatta
                    </p>
                  </div>
                </div>
                <ShoppingBag className="h-6 w-6 text-[#06C167]" />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-white/75">
                Browse our full selection of fresh juices, milkshakes, Noodles
                Master, Chicken Fried Rice, and Short Eats directly on our
                verified Uber Eats store page.
              </p>
            </div>

            <a
              href={BRAND.ordering.uberEats}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#06C167] px-6 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-[#06C167]/25 transition-all hover:bg-[#05a859]"
            >
              <span>Order on Uber Eats</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </motion.div>

          {/* PickMe Card */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col justify-between rounded-3xl border border-[#FFD600]/35 bg-gradient-to-br from-[#2B2512] to-white/[0.05] p-7 sm:p-8 backdrop-blur-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFD600] text-[#202020] shadow-lg">
                    <span className="font-heading text-xl font-extrabold tracking-tight">
                      PM
                    </span>
                  </div>
                  <div>
                    <p className="font-heading text-2xl font-extrabold text-white">
                      Pick<span className="text-[#FFD600]">Me</span> Food
                    </p>
                    <p className="text-xs font-medium text-white/60">
                      Official Store · Colombo
                    </p>
                  </div>
                </div>
                <ShoppingBag className="h-6 w-6 text-[#FFD600]" />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-white/75">
                Prefer Sri Lanka&apos;s local favourite? Launch PickMe directly
                to order your Juice Master beverages and meals with ease.
              </p>
            </div>

            <a
              href={BRAND.ordering.pickMe}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#FFD600] px-6 py-3.5 text-sm sm:text-base font-extrabold text-[#202020] shadow-lg shadow-[#FFD600]/20 transition-all hover:bg-[#f2ca00]"
            >
              <span>Order on PickMe</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
