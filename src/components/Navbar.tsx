"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ExternalLink,
  Menu,
  ShoppingBag,
  X,
  MapPin,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Menu", href: "/menu" },
  { label: "Fresh Juices", href: "/#fresh-juices" },
  { label: "Noodles", href: "/#noodles-master" },
  { label: "About Us", href: "/#why-choose" },
  { label: "Contact", href: "/#location" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOrderOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOrderOpen(false);
        setMobileOpenPath(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-[100] w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(32,32,32,0.08)] border-b border-black/5"
          : "bg-[#FFF9E8]/90 backdrop-blur-sm border-b border-[#FFD600]/25"
      }`}
    >
      <div className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-6 lg:px-8">
        {/* Official Brand Logo */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3 group shrink focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D41450] rounded-xl"
          aria-label="Juice Master LK Home"
        >
          <div className="relative h-10 w-10 sm:h-13 sm:w-13 shrink-0 overflow-hidden rounded-xl border-2 border-[#FFD600] bg-[#FFD600] shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
            <Image
              src="/images/logo.png"
              alt="Juice Master LK official logo"
              fill
              sizes="56px"
              className="object-contain"
              preload
            />
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-heading text-sm sm:text-lg font-extrabold tracking-tight text-[#202020] leading-none">
              JUICE MASTER <span className="text-[#D41450]">LK</span>
            </span>
            <span className="mt-1 hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-[#16A34A]">
              <MapPin className="h-3 w-3 shrink-0" />
              Wellawatta · Open 7 AM – 11 PM
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/menu"
                ? pathname === "/menu"
                : link.href === "/" && pathname === "/";
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[#FFD600]/30 text-[#202020]"
                    : "text-[#202020]/80 hover:bg-[#FFF9E8] hover:text-[#D41450]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Side CTAs */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Desktop & Tablet Order Now Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setOrderOpen((prev) => !prev)}
              aria-expanded={orderOpen}
              aria-haspopup="menu"
              className="inline-flex min-h-[42px] sm:min-h-[44px] items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full bg-[#D41450] px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#D41450]/20 transition-all hover:bg-[#b51042] hover:shadow-lg active:scale-[0.98] cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span>Order Now</span>
              <ChevronDown
                className={`h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-200 ${
                  orderOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {orderOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  role="menu"
                  aria-label="Online delivery platforms"
                  className="absolute right-0 mt-2.5 w-64 origin-top-right overflow-hidden rounded-2xl border border-black/10 bg-white p-2 shadow-xl"
                >
                  <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#202020]/55">
                    Choose Delivery Platform
                  </p>
                  <a
                    href={BRAND.ordering.uberEats}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setOrderOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-[#202020] transition-colors hover:bg-[#16A34A]/10"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#06C167] text-xs font-extrabold text-white">
                        UE
                      </span>
                      <span>
                        <span className="block leading-tight">
                          Order via Uber Eats
                        </span>
                        <span className="text-[11px] font-normal text-[#202020]/60">
                          Opens Uber Eats store
                        </span>
                      </span>
                    </span>
                    <ExternalLink className="h-4 w-4 text-[#16A34A]" />
                  </a>

                  <a
                    href={BRAND.ordering.pickMe}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setOrderOpen(false)}
                    className="mt-1 flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-[#202020] transition-colors hover:bg-[#FFD600]/25"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFD600] text-xs font-extrabold text-[#202020]">
                        PM
                      </span>
                      <span>
                        <span className="block leading-tight">
                          Order via PickMe
                        </span>
                        <span className="text-[11px] font-normal text-[#202020]/60">
                          Opens PickMe Food
                        </span>
                      </span>
                    </span>
                    <ExternalLink className="h-4 w-4 text-[#FF8C24]" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() =>
              setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white text-[#202020] shadow-xs transition-colors hover:bg-[#FFF9E8] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-black/5 bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpenPath(null)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold text-[#202020] transition-colors hover:bg-[#FFF9E8] hover:text-[#D41450]"
                >
                  <span>{link.label}</span>
                </Link>
              ))}

              <div className="mt-3 grid grid-cols-1 gap-2 border-t border-black/10 pt-3 sm:grid-cols-2">
                <a
                  href={BRAND.ordering.uberEats}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#06C167] px-4 py-2.5 text-sm font-bold text-white"
                >
                  Order via Uber Eats
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.ordering.pickMe}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#FFD600] px-4 py-2.5 text-sm font-bold text-[#202020]"
                >
                  Order via PickMe
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
