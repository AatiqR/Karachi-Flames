
"use client";

import { FaFire } from "react-icons/fa6";

export default function StickyOrderButton() {
  return (
    <a
      href="https://order.toasttab.com/online/karachi-flames-6096-ponhill-dr"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order Now"
      className="
        fixed bottom-7 right-4
        z-[90] lg:hidden
        inline-flex items-center justify-center gap-2
        rounded-full
        bg-[#c95725]
        px-4 py-3
        text-white text-xs font-bold
        shadow-lg shadow-black/20
        ring-1 ring-white/20
        transition-all duration-200
        active:scale-95
      "
    >
      <FaFire className="h-4 w-4" />
      <span>ORDER NOW</span>
    </a>
  );
}
