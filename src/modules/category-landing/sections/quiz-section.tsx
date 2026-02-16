import React from "react";
import Link from "next/link";
import { Button } from "@mantine/core";
import OImage from "@/modules/common/components/o-image";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";

const NotSeeingResults: React.FC = () => {
  const { data } = useDynamicLink({
    slug: "web-categories-above-bestsellers",
  });

  const firstLink = data?.data?.links?.[0];
  const imageUrl = firstLink?.image ?? "";
  const redirectUrl = firstLink?.url;

const openLink = () => {
  if (!redirectUrl) return;
  window.open(redirectUrl, "_blank");
};

  return (
    // <section
    //   className='relative h-[280px] w-full rounded-md overflow-hidden bg-cover bg-center flex items-center'
    //   style={{ backgroundImage: "url('/quiz.jpg')" }}
    // >
    //   {/* Content */}
    //   <div className='relative z-10 max-w-8xl px-3 md:px-8 lg:px-20 text-white space-y-4'>
    //     <h2 className='text-xl sm:text-2xl md:text-3xl font-semibold'>
    //       Not seeing results?
    //     </h2>

    //     <p className='text-sm sm:text-base md:text-lg max-w-2xl mb-4'>
    //       Discover skincare made for you. Take our Smart Skin Analysis Quiz – it
    //       cuts through the clutter and recommends only what your skin needs.
    //       You’ll get personalized routine, expert tips, and products that
    //       finally deliver.
    //     </p>

    //     <Button className='inline-block border border-white px-8 sm:px-10 md:px-12 py-2 rounded hover:bg-white hover:text-black transition bg-transparent'>
    //       Take Quiz
    //     </Button>
    //   </div>
    // </section>
<div
  role="button"
  tabIndex={0}
  onClick={openLink}
  onKeyDown={(e) => e.key === "Enter" && openLink()}
  className="cursor-pointer hover:opacity-95 transition"
>
  <OImage
    alt="Consultation Doctor"
    src={imageUrl}
    width={1247}
    height={279}
    className="aspect-[1247/279]"
  />
</div>

  );
};

export default NotSeeingResults;
