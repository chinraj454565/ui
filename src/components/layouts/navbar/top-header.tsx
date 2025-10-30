"use client";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import Link from "next/link";
import { useState, type FC } from "react";
import { FaTimes } from "react-icons/fa";

interface TopBarProps {}

const TopBar: FC<TopBarProps> = () => {
  const [show, setShow] = useState(true);
  const { data, isLoading } = useDynamicLink({
    slug: "web-top-header",
  });

  if (!show) return null;

  // Don't render if no data or still loading
  if (isLoading || !data?.data?.links || data.data.links.length === 0) {
    return null;
  }

  const links = data.data.links;

  return (
    <div className="bg-primary  relative py-1 w-full md:py-2 text-sm">
      <div className="w-full px-4 mx-auto max-w-[1560px]">
        <div className="flex justify-center md:justify-between items-center text-white font-semibold gap-4">
          {links.map((link, index) => {
            // First link is always shown (mobile and desktop)
            if (index === 0) {
              return (
                <Link
                  key={link.id}
                  href={link.url || "#"}
                  className="text-center w-full md:w-auto"
                >
                  {link?.text}
                </Link>
              );
            }

            // Other links are only shown on desktop
            return (
              <Link
                key={link.id}
                href={link.url || "#"}
                className="hidden md:inline"
              >
                {link.text}
              </Link>
            );
          })}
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
