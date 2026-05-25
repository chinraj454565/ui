// import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
// import ProductImage from "@/modules/product/components/product-image"
// import { useOutOfStock } from "@/modules/product/lib/stock"
// import { IUserListProduct } from "@/modules/types/user-list"
// import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list"
// import { Button, Menu } from "@mantine/core"
// import Link from "next/link"
// import type { FC } from "react"

// interface WishlistItemProps {
//   product: IUserListProduct
// }

// const WishlistItem: FC<WishlistItemProps> = ({ product }) => {
//   const removeMutation = useRemoveFromWishList()
//   const { addItemToCart } = useCartManager()
//   const isOutOfStock = useOutOfStock(product?.variant)
//   return (
//     <Menu.Item>
//       <div className='grid lg:grid-cols-[1fr_13%_25%] sm:grid-cols-[1fr_13%] grid-cols-[1fr] justify-between'>
//         <div className='flex-1'>
//           <Link
//             href={`/product/${product?.product?.handle}?variant=${product?.variant?.id}`}
//             className='group flex gap-2 items-center'
//           >
//             <div className='w-[97px] relative h-[97px]'>
//               <ProductImage
//                 product={product?.product}
//                 currentVariant={product?.variant}
//                 alt={product?.product?.title as string}
//                 width={50}
//                 className='object-cover'
//                 height={50}
//               />
//             </div>
//             <div>
//               <p className='text-xs font-semibold line-clamp-2'>
//                 {product?.product?.title}
//               </p>

//               <div className='mt-2 group-hover:underline'>
//                 <p className='text-[10px]'>{product?.product?.subtitle}</p>
//               </div>
//             </div>
//           </Link>
//         </div>
//         <div className=' '>
//           <Button
//             onClick={() => {
//               addItemToCart(product?.variantId, product?.productId, 1)
//             }}
//             disabled={isOutOfStock}
//             variant='outline'
//             className=' items-center flex justify-center'
//             size='xs'
//           >
//             {isOutOfStock ? "Sold out" : "Add to Basket"}
//           </Button>
//         </div>
//       </div>
//     </Menu.Item>
//   )
// }

// export default WishlistItem

import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import ProductImage from "@/modules/product/components/product-image";
import { IUserListProduct } from "@/modules/types/user-list";
import { Button, Menu } from "@mantine/core";
import type { FC } from "react";

interface WishlistItemProps {
  product: IUserListProduct;
}

const WishlistItem: FC<WishlistItemProps> = ({ product }) => {
  const { addItemToCart } = useCartManager();
  const isOutOfStock = !product.isInStock;

  return (
    <Menu.Item>
      <div className="grid lg:grid-cols-[1fr_13%_25%] sm:grid-cols-[1fr_13%] grid-cols-[1fr] justify-between">
        <div className="flex-1">
          <div className="group flex gap-2 items-center">
            <div className="w-[97px] relative h-[97px]">
              <ProductImage
                thumbnail={product.thumbnail ?? undefined}
                alt={product.productName}
                width={50}
                height={50}
                className="object-cover"
              />
            </div>

            <div>
              <p className="text-xs font-semibold line-clamp-2">
                {product.productName}
              </p>
              <div className="mt-2">
                <p className="text-[10px]">{product.variantName}</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <Button
            onClick={() =>
              addItemToCart(product.variantId, product.productId, 1)
            }
            disabled={isOutOfStock}
            variant="outline"
            className="items-center flex justify-center"
            size="xs"
          >
            {isOutOfStock ? "Sold out" : "Add to Basket"}
          </Button>
        </div>
      </div>
    </Menu.Item>
  );
};

export default WishlistItem;
