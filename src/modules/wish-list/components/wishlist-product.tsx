// import Rupee from "@/modules/common/components/rupee"
// import ProductImage from "@/modules/product/components/product-image"
// import { renderOptionValues } from "@/modules/product/lib/render-option-value"
// import { IUserListProduct } from "@/modules/types/user-list"
// import { ActionIcon, Button, Tooltip } from "@mantine/core"

// import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
// import { useOutOfStock } from "@/modules/product/lib/stock"
// import Link from "next/link"
// import type { FC } from "react"
// import { HiHeart } from "react-icons/hi2"
// import { useRemoveFromWishList } from "../mutations/use-remove-from-wish-list"

// interface WishlistProductProps {
//   product: IUserListProduct
// }

// const WishlistProduct: FC<WishlistProductProps> = ({ product }) => {
//   const removeMutation = useRemoveFromWishList()
//   const { addItemToCart } = useCartManager()
//   const isOutOfStock = useOutOfStock(product?.variant)
//   return (
//     <div className='grid border-b pb-3 lg:grid-cols-[1fr_13%_25%] sm:grid-cols-[1fr_13%] grid-cols-[1fr] justify-between '>
//       <div className='flex-1'>
//         <Link
//           href={`/product/${product?.product?.handle}?variant=${product?.variant?.id}`}
//           className='group flex gap-2 items-center'
//         >
//           <div className='w-[97px] relative h-[97px]'>
//             <ProductImage
//               currentVariant={product?.variant}
//               product={product?.product}
//               alt={product?.product?.title as string}
//               width={97}
//               height={97}
//             />
//             {/* <Button
//               variant='filled'
//               color='primary'
//               size='compact-xs'
//               className='absolute bottom-0 left-0 right-0 w-full  hidden group-hover:block transition-opacity duration-300'
//             >
//               Quick Look
//             </Button> */}
//           </div>
//           <div>
//             <p className='text-sm font-bold '>{product?.product?.title}</p>

//             <div className='mt-2 group-hover:underline'>
//               <p className='text-sm'>{product?.product?.subtitle}</p>
//               {/* <p className='text-xs text-gray-400'>
//                 {renderOptionValues(product?.variant)}
//               </p> */}
//               <p className='text-sm font-bold pt-3 lg:pt-0'>
//                 <Rupee value={product?.variant?.currentPrice} />
//               </p>
//             </div>
//           </div>
//         </Link>
//       </div>
//       <div></div>
//       <div className=' flex lg:justify-end mt-3 lg:mt-0 pt-3 lg:pt-0 gap-2'>
//         <Button
//           variant='filled'
//           disabled={isOutOfStock}
//           onClick={() =>
//             addItemToCart(product?.variant?.id, product?.product?.id, 1)
//           }
//         >
//           {isOutOfStock ? "Sold out" : "Add to Basket"}
//         </Button>
//         <Tooltip label='Remove from Wishlist'>
//           <ActionIcon
//             size='lg'
//             variant='subtle'
//             loading={removeMutation.isPending}
//             color='primary'
//             onClick={() => removeMutation.mutate(product?.variant?.id)}
//           >
//             <HiHeart size={24} />
//           </ActionIcon>
//         </Tooltip>
//       </div>
//     </div>
//   )
// }

// export default WishlistProduct

import Rupee from "@/modules/common/components/rupee";
import ProductImage from "@/modules/product/components/product-image";
import { IUserListProduct } from "@/modules/types/user-list";
import { ActionIcon, Button, Tooltip } from "@mantine/core";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import type { FC } from "react";
import { HiHeart } from "react-icons/hi2";
import { useRemoveFromWishList } from "../mutations/use-remove-from-wish-list";

interface WishlistProductProps {
  product: IUserListProduct;
}

const WishlistProduct: FC<WishlistProductProps> = ({ product }) => {
  const removeMutation = useRemoveFromWishList();
  const { addItemToCart } = useCartManager();
  const isOutOfStock = !product.isInStock;

  return (
    <div className="grid border-b pb-3 lg:grid-cols-[1fr_13%_25%] sm:grid-cols-[1fr_13%] grid-cols-[1fr] justify-between">
      <div className="flex-1">
        <div className="group flex gap-2 items-center">
          <div className="w-[97px] relative h-[97px]">
            <ProductImage
              thumbnail={product.thumbnail ?? undefined}
              alt={product.productName}
              width={97}
              height={97}
            />
          </div>
          <div>
            <p className="text-sm font-bold">{product.productName}</p>
            <div className="mt-2">
              <p className="text-sm">{product.variantName}</p>
              <p className="text-sm font-bold pt-3 lg:pt-0">
                <Rupee value={product.currentPrice ?? undefined} />
              </p>
            </div>
          </div>
        </div>
      </div>

      <div />

      <div className="flex lg:justify-end mt-3 lg:mt-0 pt-3 lg:pt-0 gap-2">
        <Button
          variant="filled"
          disabled={isOutOfStock}
          onClick={() => addItemToCart(product.variantId, product.productId, 1)}
        >
          {isOutOfStock ? "Sold out" : "Add to Basket"}
        </Button>

        <Tooltip label="Remove from Wishlist">
          <ActionIcon
            size="lg"
            variant="subtle"
            loading={removeMutation.isPending}
            color="primary"
            onClick={() => removeMutation.mutate(product.variantId)}
          >
            <HiHeart size={24} />
          </ActionIcon>
        </Tooltip>
      </div>
    </div>
  );
};

export default WishlistProduct;
