"use client";

import React from "react";
import { Button } from "@mantine/core";
import Image from "next/image";
import OImage from "@/modules/common/components/o-image";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";

const ConsultSection = () => {
    const { data } = useDynamicLink({
      slug: "	web-categories-below-brands-to-know",
    });
    const firstLink = data?.data?.links?.[0];
    const imageUrl = firstLink?.image ?? "";
      const redirectUrl = firstLink?.url;

const openLink = () => {
  if (!redirectUrl) return;
  window.open(redirectUrl, "_blank");
};
  return (
    // <div className='bg-[#F4F7FA] mt-12 mb-6 rounded-md'>
    //   <div className='container mx-auto px-4 md:px-8 lg:px-12 '>
    //     <div className='flex flex-col md:flex-row items-center gap-8'>
    //       {/* Text Section */}
    //       <div className='md:w-1/2 mt-4 md:mt-0'>
    //         <h2 className='text-2xl md:text-3xl font-semibold mb-4 '>
    //           Fix My Routine
    //         </h2>
    //         <p className='text-gray-600 mb-6'>
    //           Let our expert skincare consultants analyse your skin type, goals
    //           and budget to recommend what actually works.
    //         </p>
    //         <Button
    //           variant='outline'
    //           color='primary'
    //           radius='sm'
    //           size='md'
    //           className='font-medium'
    //         >
    //           Book a 1:1 Consultation
    //         </Button>
    //       </div>

    //       {/* Image Section */}
    //       <div className='md:w-1/2 block md:flex justify-center'>
    //         <Image
    //           src='/images/consult/doctor.png'
    //           alt='Consultation Doctor'
    //           width={350}
    //           height={350}
    //           className='object-contain'
    //           loading='lazy'
    //           quality={60}
    //         />
    //       </div>
    //     </div>
    //   </div>
    // </div>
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

export default ConsultSection;
