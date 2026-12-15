import { BRAND } from "@/lib/constants";

export function SocialIcons({
  variant = "light",
}: {
  variant?: "light" | "footer";
}) {
  const baseClass =
    variant === "footer"
      ? "inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-[#FFD600] hover:text-[#202020]"
      : "inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#202020] shadow-sm border border-black/10 transition-all hover:bg-[#D41450] hover:text-white hover:border-[#D41450]";

  return (
    <div className="flex items-center gap-3">
      <a
        href={BRAND.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Juice Master LK on Instagram"
        className={baseClass}
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      </a>

      <a
        href={BRAND.social.tiktok}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Juice Master LK on TikTok"
        className={baseClass}
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.7a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08z" />
        </svg>
      </a>

      <a
        href={BRAND.social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Juice Master LK on Facebook"
        className={baseClass}
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      </a>
    </div>
  );
}
