import { Rating } from "@mantine/core"
import Image from "next/image"
import type { FC } from "react"

interface CompareProductProps {}

const CompareProduct: FC<CompareProductProps> = () => {
  return (
    <div className='my-10 hidden md:block'>
      <h2 className='text-xl font-medium my-2'>Compare Similar Products</h2>
      <table className='w-full'>
        <tbody>
          <tr className='border-b [&>*]:pb-1'>
            <td className='whitespace-nowrap pr-6 align-bottom text-sm font-light'>
              Price
            </td>
            <td className='bg-gray-100 w-1/5'>
              <div className='p-5 pb-2  flex flex-col gap-2'>
                <Image
                  className='w-full h-full object-contain'
                  src='/product.png'
                  alt='product'
                  width={100}
                  height={100}
                />
                <p className='uppercase text-primary text-sm'>Cosrx</p>
                <p className='text-sm font-light'>
                  Aloe soothing sun cream SPF50+ PA ++ 50ml
                </p>
                <p className='text-sm'>
                  <strong>₹40.00</strong>{" "}
                  <span className='line-through'>₹75.00</span>{" "}
                  <span className='text-green-500'>30% OFF</span>
                </p>
              </div>
            </td>
            <td className='w-1/5'>
              <div className='p-2  flex flex-col gap-2'>
                <Image
                  className='w-full h-full object-contain'
                  src='/product.png'
                  alt='product'
                  width={100}
                  height={100}
                />
                <p className='uppercase text-primary text-sm'>Cosrx</p>
                <p className='text-sm font-light'>
                  Aloe soothing sun cream SPF50+ PA ++ 50ml
                </p>
                <p className='text-sm'>
                  <strong>₹40.00</strong>{" "}
                  <span className='line-through'>₹75.00</span>{" "}
                  <span className='text-green-500'>30% OFF</span>
                </p>
              </div>
            </td>
            <td className='bg-gray-100 w-1/5'>
              <div className='p-2 flex flex-col gap-2'>
                <Image
                  className='w-full h-full object-contain'
                  src='/product.png'
                  alt='product'
                  width={100}
                  height={100}
                />
                <p className='uppercase text-primary text-sm'>Cosrx</p>
                <p className='text-sm font-light'>
                  Aloe soothing sun cream SPF50+ PA ++ 50ml
                </p>
                <p className='text-sm'>
                  <strong>₹40.00</strong>{" "}
                  <span className='line-through'>₹75.00</span>{" "}
                  <span className='text-green-500'>30% OFF</span>
                </p>
              </div>
            </td>
            <td className='w-1/5'>
              <div className='p-2 flex flex-col gap-2'>
                <Image
                  className='w-full h-full object-contain'
                  src='/product.png'
                  alt='product'
                  width={100}
                  height={100}
                />
                <p className='uppercase text-primary text-sm'>Cosrx</p>
                <p className='text-sm font-light'>
                  Aloe soothing sun cream SPF50+ PA ++ 50ml
                </p>
                <p className='text-sm'>
                  <strong>₹40.00</strong>{" "}
                  <span className='line-through'>₹75.00</span>{" "}
                  <span className='text-green-500'>30% OFF</span>
                </p>
              </div>
            </td>
          </tr>
          <tr className='border-b'>
            <td className='whitespace-nowrap pr-6 font-light text-sm'>
              Rating
            </td>
            <td className='bg-gray-100 px-5 py-2 '>
              <div className='flex items-center gap-2'>
                <Rating value={4.5} size='xs' readOnly />
                <span className='text-xs text-gray-500'> (136)</span>
              </div>
            </td>
            <td className='px-5 py-2 '>
              <div className='flex items-center gap-2'>
                <Rating value={4.5} size='xs' readOnly />
                <span className='text-xs text-gray-500'> (136)</span>
              </div>
            </td>
            <td className='bg-gray-100 px-5 py-2 '>
              <div className='flex items-center gap-2'>
                <Rating value={4.5} size='xs' readOnly />
                <span className='text-xs text-gray-500'> (136)</span>
              </div>
            </td>
            <td className='px-5 py-2 '>
              <div className='flex items-center gap-2'>
                <Rating value={4.5} size='xs' readOnly />
                <span className='text-xs text-gray-500'> (136)</span>
              </div>
            </td>
          </tr>
          <tr>
            <td className='whitespace-nowrap pr-6 align-top '>
              <p className='text-sm font-light'>Ingredient Highlights</p>
            </td>
            <td className='bg-gray-100 px-5 py-2'>
              <p className='text-sm font-light'>
                Community Favorite, Hydrating, Vitamin C, Good for: Dryness,
                Without Parabens, allure 2019 Best of Beauty Award Winner
              </p>
            </td>
            <td className=' px-5 py-2'>
              <p className='text-sm font-light'>
                Community Favorite, Hydrating, Vitamin C, Good for:
              </p>
            </td>
            <td className='bg-gray-100 px-5 py-2'>
              <p className='text-sm font-light'>
                Community Favorite, Hydrating, Vitamin C, Good for: Dryness,
                Without Parabens, allure 2019 Best of Beauty Award Winner
              </p>
            </td>
            <td className=' px-5 py-2'>
              <p className='text-sm font-light'>
                Community Favorite, Hydrating, Vitamin C, Good for:
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default CompareProduct
