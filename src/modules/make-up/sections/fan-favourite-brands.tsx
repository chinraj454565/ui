"use client";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import Image from "next/image";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton"; // ← your loader

export default function FanfavouriteSection() {
  const { data, isLoading } = useDynamicLink({
    slug: "web-make-up-below-top-category",
  });

  // Show only cards where order = 0,1,2
  const cards = (data?.data?.links || []).filter(
    (card: any) => card.order === 0 || card.order === 1 || card.order === 2
  );

  return (
    <div className="max-w-[1240px] mx-auto mt-6 mb-5">
      <div className="bg-[#F6E4E8] rounded-[10px] p-6">
        {/* Heading */}
        <h2 className="text-[26px] font-semibold text-black mb-5">
          {data?.data?.title || "Fan Favourite Brands"}
        </h2>

        {/* Cards Section */}
        <div className="grid grid-cols-3 gap-10">
          {!isLoading &&
            cards.map((card: any) => (
              <div key={card.id} className="w-[340px]">
                {/* Image */}
                <div className="w-full h-[320px] rounded-t-[10px] relative overflow-hidden bg-gray-100">
                  <Image
                    src={card.image}
                    alt={card.text}
                    fill
                    className="object-cover"
                  />

                  {/* Logo */}
                  {card.metadata?.logo && (
                    <img
                      src={card.metadata.logo}
                      className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[120px]"
                    />
                  )}
                </div>

                {/* Text */}
                <div className="w-full h-[96px] border border-[#C5C5C5] rounded-b-[10px] p-2 bg-[#F6E4E8]">
                  <h3 className="text-[20px] font-semibold text-black">
                    {card.text}
                  </h3>

                  <p className="text-[14px] font-light text-black mt-1 leading-[21px]">
                    {card.metadata?.description}
                  </p>
                </div>
              </div>
            ))}

          {/* Loading State */}
          {isLoading &&
            [1, 2, 3].map((i) => (
              <div key={i} className="w-[340px]">
                <Skeleton height={320} radius="md" className="mb-2" /> 
                <Skeleton height={96} radius="md" />                  
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
