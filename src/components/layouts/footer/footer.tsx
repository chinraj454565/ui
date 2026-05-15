"use client";

import { useStoreSetting } from "@/providers/store-setting-provider";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import Image from "next/image";
import FooterLinkSection from "./footer-link-section";
import { useDynamicFooterLinks } from "./use-dynamic-footer-links";

const Footer = () => {
  const { title, address } = useStoreSetting();
  const account = useDynamicFooterLinks("footer-account", "My Account");
  const help = useDynamicFooterLinks("footer-help", "Help");
  const about = useDynamicFooterLinks("footer-about", "About Beauty Barn");
  const terms = useDynamicFooterLinks("footer-terms", "Terms & Policies");

  return (
    <footer className="bg-[#1E1E1E] text-white text-sm ">
      <div className="container">
        <div className=" py-10 hidden md:flex   justify-around  ">
          <FooterLinkSection {...account} />
          <FooterLinkSection {...help} />
          <FooterLinkSection {...about} />
          <FooterLinkSection {...terms}>
            <div className="mt-4">
              <p className="mb-2">Now on Android & iOS</p>
              <div className="flex gap-3">
                <Link
                  href="https://play.google.com/store/apps/details?id=com.beautybarn.mobile&hl=en"
                  target="_blank"
                >
                  <Image
                    src="/social/google-badge.png"
                    alt="Google Play"
                    width={120}
                    height={40}
                    style={{
                      height: "auto",
                      width: "auto"
                    }}
                  />
                </Link>
                <Link
                  href="https://apps.apple.com/in/app/beauty-barn-korean-skincare/id1598317441"
                  target="_blank"
                >
                  <Image
                    src="/social/apple-badge.png"
                    alt="App Store"
                    width={120}
                    height={40}
                    style={{
                      height: "auto",
                      width: "auto"
                    }}
                  />
                </Link>
              </div>
            </div>
          </FooterLinkSection>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 mt-6 py-6 text-xs hidden md:block ">
          <div className="flex justify-between text-white">
            {/* Column 1: Logo */}
            <div className="space-y-2 pr-6">
              <Image
                src="/footer-logo.png"
                alt={title || "Beauty Barn"}
                width={160}
                height={60}
                style={{
                  width: "auto",
                  height: "auto"
                }}
                className="w-40 h-auto object-contain filter brightness-0 invert"
              />
              <p className="text-gray-300 text-sm">
                The #1 Korean Skincare Destination in India
              </p>
              <p className="text-gray-400 text-xs">
                &copy; {new Date().getFullYear()} Beauty Barn. All Rights
                Reserved
              </p>
            </div>

            {/* Column 2: Address */}
            <div className="text-sm text-white border-l border-gray-700 pl-6 pr-6">
              <p className="font-medium leading-relaxed whitespace-pre-wrap">
                {address}
              </p>
            </div>

            {/* Column 3: Business Hours */}
            <div className="space-y-4 text-sm text-white border-l border-gray-700 pl-6 pr-6">
              <p className="font-medium leading-relaxed">
                Business Hours:{" "}
                <span className="text-white">09:30 AM – 6:30 PM</span>
                <br />
                Days Open: Monday to Saturday
              </p>
            </div>

            {/* Column 4: Social Icons */}
            <div className="flex gap-3  border-gray-700 pl-6">
              <SocialIcon
                href="https://www.instagram.com/beautybarnindia/"
                icon={<FaInstagram className="text-black" />}
                label="Instagram"
              />
              <SocialIcon
                href="http://x.com/beautybarnindia"
                icon={<RiTwitterXLine className="text-black" />}
                label="Twitter"
              />
              <SocialIcon
                href="https://www.youtube.com/beautybarnindia"
                icon={<FaYoutube className="text-black" />}
                label="YouTube"
              />
              <SocialIcon
                href="https://www.facebook.com/beautybarnindia"
                icon={<FaFacebookF className="text-black" />}
                label="Facebook"
              />
            </div>
          </div>
        </div>

        <div className=" px-4 py-10 space-y-10 block md:hidden ">
          {/* Logo and Tagline */}
          <div className="space-y-2">
            <Image
              src="/footer-logo.png"
              alt={title || "Beauty Barn"}
              width={160}
              height={60}
              className="w-40 h-auto object-contain filter brightness-0 invert"
            />
            <p className="text-gray-300">
              The #1 Korean Skincare Destination in India
            </p>
          </div>

          {/* Main Columns (Stacked on mobile, grid on medium+) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <FooterLinkSection {...account} />
            <FooterLinkSection {...help} />
            <FooterLinkSection {...about} />
            <FooterLinkSection {...terms} />
          </div>

          {/* Divider */}
          <hr className="border-gray-600" />

          {/* Bottom Info: Address, Business Hours, App Links */}
          <div className="space-y-6">
            {/* Address & Business Hours */}
            <div className="flex flex-col md:flex-row justify-between gap-6">
              <div>
                <p className="text-white font-medium whitespace-pre-wrap">
                  {address}
                </p>
              </div>
              <div>
                <p className="text-white font-medium">
                  Business Hours:{" "}
                  <span className="text-white">09.30 AM – 6:30 PM</span>
                  <br />
                  Days Open: Monday to Saturday
                </p>
              </div>
            </div>

            {/* App Store Buttons */}
            <div>
              <p className="mb-2">Now on Android & iOS</p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  href="https://play.google.com/store/apps/details?id=com.beautybarn.mobile&hl=en"
                  target="_blank"
                >
                  <Image
                    src="/social/google-badge.png"
                    alt="Google Play"
                    width={120}
                    height={40}
                  />
                </Link>
                <Link
                  href="https://apps.apple.com/in/app/beauty-barn-korean-skincare/id1598317441"
                  target="_blank"
                >
                  <Image
                    src="/social/apple-badge.png"
                    alt="App Store"
                    width={120}
                    height={40}
                  />
                </Link>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 text-white">
              <Link
                href="https://www.instagram.com/beautybarnindia/"
                target="_blank"
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5 hover:text-pink-400" />
              </Link>
              <Link
                href="https://www.facebook.com/beautybarnindia"
                target="_blank"
                aria-label="Facebook"
              >
                <FaFacebookF className="w-5 h-5 hover:text-blue-500" />
              </Link>
              <Link
                href="http://x.com/beautybarnindia"
                target="_blank"
                aria-label="X"
              >
                <RiTwitterXLine className="w-5 h-5 hover:text-gray-300" />
              </Link>
              <Link
                href="https://www.youtube.com/beautybarnindia"
                target="_blank"
                aria-label="YouTube"
              >
                <FaYoutube className="w-5 h-5 hover:text-red-500" />
              </Link>
            </div>

            {/* Copyright */}
            <p className="text-gray-400 text-xs">
              &copy; {new Date().getFullYear()} Beauty Barn. All Rights Reserved
            </p>
          </div>
        </div>

        {/* Padding for Mobile Nav */}
        <div className="pb-14 md:pb-0"></div>
      </div>
    </footer>
  );
};

export default Footer;

const SocialIcon = ({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) => (
  <Link
    href={href}
    target="_blank"
    aria-label={label}
    className="bg-white rounded-full p-1 w-8 h-8 flex items-center justify-center hover:scale-105 transition"
  >
    <span className="text-xl">{icon}</span>
  </Link>
);
