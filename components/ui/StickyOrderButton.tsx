
"use client";

import { FaFire, FaArrowRight } from "react-icons/fa6";

export default function StickyOrderButton() {
  return (
    <a
      href="https://order.toasttab.com/online/karachi-flames-6096-ponhill-dr"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order Now"
      className="
        fixed right-3 top-1/2 -translate-y-n1/2
        z-[90] lg:hidden
        flex items-center gap-2
        rounded-full
        bg-gradient-to-r from-[#d76a2c] to-[#a94118]
        px-4 py-3
        text-white text-xs font-extrabold tracking-wide
        shadow-[0_5px_22px_rgba(199,90,36,0.4)]
        border border-orange-200/30
        transition-transform duration-200
        active:scale-95
      "
    >
      <FaFire className="h-4 w-4" />
      <span>ORDER NOW</span>
      <FaArrowRight className="h-3 w-3" />
    </a>
  );
}
