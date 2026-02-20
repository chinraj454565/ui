"use client";

import OImage from "@/modules/common/components/o-image";
import { useStoreSetting } from "@/providers/store-setting-provider";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import Image from "next/image";
import { Divider } from "@mantine/core";

const Footer = () => {
  const { title, address } = useStoreSetting();

  return (
    <footer className="bg-[#1E1E1E] text-white text-sm ">
      <div className="container">
        <div className=" py-10 hidden md:flex   justify-around  ">
          {/* My Account */}
          <div>
            <h3 className="font-bold mb-4">My Account</h3>
            <ul className="space-y-2">
              <li>
                <Link href="https://track.beautybarn.in/">Track Order</Link>
              </li>
              <li>
                <Link href="/faq">FAQs</Link>
              </li>
              <li>
                <Link href="/shipping">Shipping</Link>
              </li>
              <li>
                <Link href="/return-and-exchange">
                  Exchange & Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/rewards">Rewards</Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-bold mb-4">Help</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/customer-service">Customer Service</Link>
              </li>
              <li>
                <a href="mailto:wholesale@beautybarn.in?subject=Wholesale%20Inquiry%20-%20Beauty%20Barn&body=Hello%20Beauty%20Barn%20Team%2C%0D%0A%0D%0AI%20would%20like%20to%20inquire%20about%20wholesale%20pricing%20and%20requirements.%20Please%20find%20my%20details%20below%3A%0D%0A%0D%0AName%3A%20%0D%0APhone%20Number%3A%20%0D%0AAddress%3A%20%0D%0AState%3A%20%0D%0ACity%3A%20%0D%0ACompany%3A%20%0D%0AGST%3A%20%0D%0A%0D%0AThank%20you%2C%0D%0A">Wholesale Orders</a>
              </li>
              <li>
                <Link href="https://beautybarn.in/beautybarn-franchise">
                  Franchise
                </Link>
              </li>
              <li>
                <Link href="mailto:businessenquiries@beautybarn.in">
                  Brand Partnership
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-bold mb-4">About Beauty Barn</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about-us">About Us</Link>
              </li>
              <li>
                <Link href="/customer-service">Contact Us</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
              {/* <li>
                <Link href='/store-locator'>Store Locator</Link>
              </li> */}
              <li>
                <Link href="/affiliate">Affiliate</Link>
              </li>
              <li>
                <Link href="https://blog.beautybarn.in/" target="_blank">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Terms */}
          <div>
            <h3 className="font-bold mb-4">Terms & Policies</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/terms-and-conditions">Terms & Conditions</Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
            </ul>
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
          </div>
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
            {/* My Account */}
            <div>
              <h3 className="font-bold mb-4">My Account</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="https://track.beautybarn.in/">Track Order</Link>
                </li>
                <li>
                  <Link href="/faq">FAQs</Link>
                </li>
                <li>
                  <Link href="/shipping">Shipping</Link>
                </li>
                <li>
                  <Link href="/return-and-exchange">
                    Exchange & Refund Policy
                  </Link>
                </li>
                <li>
                  <Link href="/rewards">Rewards</Link>
                </li>
              </ul>
            </div>

            {/* Help */}
            <div>
              <h3 className="font-bold mb-4">Help</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/customer-service">Customer Service</Link>
                </li>
                <li>
                  <a href="mailto:wholesale@beautybarn.in?subject=Wholesale%20Inquiry%20-%20Beauty%20Barn&body=Hello%20Beauty%20Barn%20Team%2C%0D%0A%0D%0AI%20would%20like%20to%20inquire%20about%20wholesale%20pricing%20and%20requirements.%20Please%20find%20my%20details%20below%3A%0D%0A%0D%0AName%3A%20%0D%0APhone%20Number%3A%20%0D%0AAddress%3A%20%0D%0AState%3A%20%0D%0ACity%3A%20%0D%0ACompany%3A%20%0D%0AGST%3A%20%0D%0A%0D%0AThank%20you%2C%0D%0A">Wholesale Orders</a>
                </li>
                <li>
                  <Link href="https://beautybarn.in/beautybarn-franchise">
                    Franchise
                  </Link>
                </li>
                <li>
                  <Link href="mailto:businessenquiries@beautybarn.in">
                    Brand Partnership
                  </Link>
                </li>
              </ul>
            </div>

            {/* About Beauty Barn */}
            <div>
              <h3 className="font-bold mb-4">About Beauty Barn</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about-us">About Us</Link>
                </li>
                <li>
                  <Link href="/customer-service">Contact Us</Link>
                </li>

                <li>
                  <Link href="/affiliate">Affiliate</Link>
                </li>
                <li>
                  <Link href="https://blog.beautybarn.in/" target="_blank">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Terms & Policies */}
            <div>
              <h3 className="font-bold mb-4">Terms & Policies</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/terms-and-conditions">Terms & Conditions</Link>
                </li>
                <li>
                  <Link href="/privacy-policy">Privacy Policy</Link>
                </li>
              </ul>
            </div>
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
