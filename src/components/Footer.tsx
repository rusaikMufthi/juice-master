import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { BRAND } from "@/lib/constants";
import { FEATURED_CATEGORIES } from "@/data/menu";
import { SocialIcons } from "@/components/SocialIcons";
import { SeasonalFooterAccent } from "@/components/seasonal/SeasonalFooterAccent";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#161816] text-white">
      <SeasonalFooterAccent />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="relative h-14 w-14 overflow-hidden rounded-2xl border-2 border-[#FFD600] bg-[#FFD600] shadow-md">
                <Image
                  src="/images/logo.png"
                  alt="Juice Master LK official logo"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-heading text-xl font-extrabold tracking-tight text-white">
                  JUICE MASTER <span className="text-[#FFD600]">LK</span>
                </p>
                <p className="text-xs font-medium text-white/60">
                  {BRAND.domain}
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              Freshly prepared tropical fruit juices, creamy milkshakes,
              breakfast favourites, cheesy Noodles Master, and Chicken Fried
              Rice in the heart of Wellawatta, Colombo.
            </p>

            <SocialIcons variant="footer" />
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#FFD600]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-[#FFD600] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="hover:text-[#FFD600] transition-colors"
                >
                  Our Full Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/#fresh-juices"
                  className="hover:text-[#FFD600] transition-colors"
                >
                  Fresh Juices
                </Link>
              </li>
              <li>
                <Link
                  href="/#noodles-master"
                  className="hover:text-[#FFD600] transition-colors"
                >
                  Noodles Master
                </Link>
              </li>
              <li>
                <Link
                  href="/#why-choose"
                  className="hover:text-[#FFD600] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#location"
                  className="hover:text-[#FFD600] transition-colors"
                >
                  Location &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#FFD600]">
              Menu Categories
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm text-white/75">
              {FEATURED_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={cat.href}
                    className="hover:text-[#FFD600] transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/menu?category=cakes"
                  className="hover:text-[#FFD600] transition-colors"
                >
                  Cakes
                </Link>
              </li>
            </ul>
          </div>

          {/* Order & Visit */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#FFD600]">
              Order &amp; Visit Us
            </h3>

            <div className="flex flex-col gap-2.5">
              <a
                href={BRAND.ordering.uberEats}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#06C167]"
              >
                <span>Order on Uber Eats</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={BRAND.ordering.pickMe}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FFD600] hover:text-[#202020]"
              >
                <span>Order on PickMe</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={BRAND.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl bg-[#16A34A]/20 border border-[#16A34A]/40 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16A34A]"
              >
                <span className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  {BRAND.whatsapp.display}
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="space-y-2 pt-2 text-xs text-white/70">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#FFD600] mt-0.5" />
                <span>
                  57B, W.A Silva Mawatha, Wellawatta, Colombo, Sri Lanka.
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>Every day: 7:00 AM – 11:00 PM</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 pb-16 sm:pb-0 sm:pr-44 text-xs text-white/60 sm:flex-row">
          <p>© 2026 Juice Master LK. All Rights Reserved.</p>
          <p>Dine-in · Takeaway · Uber Eats · PickMe</p>
        </div>
      </div>
    </footer>
  );
}
