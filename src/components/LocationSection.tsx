"use client";

import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Store,
} from "lucide-react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";

export function LocationSection() {
  return (
    <section
      id="location"
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="location-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-[2rem] border border-black/8 bg-[#FFF9E8] p-7 sm:p-10 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D41450] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                  Wellawatta, Colombo
                </span>
                <h2
                  id="location-heading"
                  className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#202020] sm:text-4xl"
                >
                  COME VISIT US!
                </h2>
                <p className="mt-2 text-base text-[#202020]/70">
                  Stop by our shop on W.A Silva Mawatha for fresh dine-in
                  refreshments or quick takeaway every day.
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 rounded-2xl bg-white p-4 shadow-xs border border-black/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFD600] text-[#202020]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#202020]/55">
                    Shop Address
                  </p>
                  <address className="mt-1 not-italic font-heading text-sm sm:text-base font-bold text-[#202020] leading-snug">
                    Juice Master
                    <br />
                    57B, W.A Silva Mawatha,
                    <br />
                    Wellawatta, Colombo, Sri Lanka.
                  </address>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5 rounded-2xl bg-white p-4 shadow-xs border border-black/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16A34A]/15 text-[#16A34A]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#202020]/55">
                      Opening Hours
                    </p>
                    <span className="rounded-full bg-[#16A34A]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#16A34A]">
                      {BRAND.hours.statusLabel}
                    </span>
                  </div>
                  <p className="mt-1 font-heading text-base font-bold text-[#202020]">
                    {BRAND.hours.days}: {BRAND.hours.daily}
                  </p>
                </div>
              </div>

              {/* Services & WhatsApp */}
              <div className="flex items-start gap-3.5 rounded-2xl bg-white p-4 shadow-xs border border-black/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF8C24]/15 text-[#FF8C24]">
                  <Store className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#202020]/55">
                    Available Services
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#202020]">
                    Dine-in · Takeaway · Uber Eats · PickMe
                  </p>
                  <p className="mt-1 text-xs text-[#202020]/65">
                    WhatsApp: {BRAND.whatsapp.display}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={BRAND.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#202020] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#D41450]"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={BRAND.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#16A34A] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#15803d]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          {/* Embedded Google Map Column */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="relative z-0 isolate min-h-[360px] overflow-hidden rounded-[2rem] border border-black/10 bg-[#FFF9E8] shadow-lg lg:col-span-7"
          >
            <iframe
              title="Juice Master Wellawatta location map"
              src={BRAND.maps.embedUrl}
              className="h-full min-h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href={BRAND.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#202020] shadow-md backdrop-blur-sm hover:bg-[#FFD600] transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
