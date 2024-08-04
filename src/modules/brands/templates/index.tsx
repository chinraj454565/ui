import Image from "next/image"
import type { FC } from "react"

interface BrandsTemplateProps {}

const brands = [
  { name: "Annalia Beauty", logo: "/logos/annalia-beauty.jpg" },
  { name: "Axis Y", logo: "/logos/axis-y.jpg" },
  { name: "Beauty of Joseon", logo: "/logos/beauty-of-joseon.jpg" },
  { name: "Benton", logo: "/logos/benton.jpg" },
  { name: "By Wishtrend", logo: "/logos/by-wishtrend.jpg" },
  { name: "Cosrx", logo: "/logos/cosrx.jpg" },
  { name: "Dear Klairs", logo: "/logos/dear-klairs.png" },
  { name: "Etude House", logo: "/logos/etude-house.jpg" },
  { name: "Haruharu", logo: "/logos/haruharu.jpg" },
  { name: "Heimish", logo: "/logos/heimish.jpg" },
  { name: "Holika Holika", logo: "/logos/holika-holika.jpg" },
  { name: "ILIMI", logo: "/logos/ilimi.jpg" },
  { name: "I'm From", logo: "/logos/im-from.jpg" },
  { name: "I'm Sorry For My Skin", logo: "/logos/im-sorry-for-my-skin.jpg" },
  { name: "Isntree", logo: "/logos/isntreww.jpg" },
  { name: "Jumiso", logo: "/logos/jumiso.jpg" },
  { name: "Laneige", logo: "/logos/laneige.jpg" },
  { name: "Lilybyred", logo: "/logos/lilybyred.jpg" },
  { name: "Medi-Peel", logo: "/logos/medi-peel.jpg" },
  { name: "Muldream", logo: "/logos/muldream.jpg" },
  { name: "Papa Recipe", logo: "/logos/papa-recipe.jpg" },
  { name: "Priveda", logo: "/logos/priveda.jpg" },
  { name: "Spot Patch", logo: "/logos/spot-patch.jpg" },
  { name: "Stayve", logo: "/logos/stayve.jpg" },
  { name: "Some By Mi", logo: "/logos/some-by-mi.jpg" },
  { name: "Tocobo", logo: "/logos/tocobo.jpg" },
]

const BrandsTemplate: FC<BrandsTemplateProps> = () => {
  return (
    <div className='container'>
      <div className='grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-4 p-4'>
        {brands.map((brand) => (
          <div
            key={brand.name}
            className='flex flex-col pt-5 items-center bg-white shadow border rounded-sm overflow-hidden'
          >
            <Image
              width={200}
              height={200}
              src={brand.logo}
              alt={`${brand.name} logo`}
              className='w-full h-32 object-contain'
            />
            <div className='p-2 text-center'>
              <p className='text-sm font-medium'>{brand.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BrandsTemplate
