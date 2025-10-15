"use client";
import Link from "next/link";
import { useState, type FC } from "react";
import { FaTimes } from "react-icons/fa";

interface TopBarProps {}

const TopBar: FC<TopBarProps> = () => {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div className="bg-primary  relative py-1 w-full md:py-2 text-sm">
      <div className="w-full px-4 mx-auto max-w-[1560px]">
        <div className="flex justify-center md:justify-between items-center text-white font-semibold gap-4">
          {/* Always shown (mobile and desktop) */}
          <Link
            href="https://beautybarn.in/diwali-fiesta"
            className="text-center w-full md:w-auto"
          >
            ENTER GIVEAWAY
          </Link>

          {/* Only shown on desktop */}
          <Link
            href="https://beautybarn.in/product-tag/happy-diwali"
            className="hidden md:inline"
          >
            FREEBIES ON PURCHASE OF ₹1999+
          </Link>

          <Link
            href="https://beautybarn.in/product-tag/flat-deals-at-99"
            className="hidden md:inline"
          >
            SUPER DEALS AT ₹99
          </Link>
        </div>
      </div>
      <button
        className="absolute right-5 top-1/2 -translate-y-1/2"
        onClick={() => setShow(!show)}
        aria-label="Close banner"
      >
        <FaTimes className="text-white w-5 h-5" />
      </button>
    </div>
  );
};

export default TopBar;
