import ProductImage from "@/modules/product/components/product-image";
import { OrderLineResponse } from "@/modules/types/order";
import { Button } from "@mantine/core";
import Link from "next/link";
import type { FC } from "react";

interface OrderProductCardProps {
  orderItem: OrderLineResponse;
  /** Used by the "Get product support" deep link. */
  orderId: string;
  showActions?: {
    support?: boolean;
    review?: boolean;
  };
}

const OrderProductCard: FC<OrderProductCardProps> = ({
  orderItem,
  orderId,
  showActions = { support: true, review: true },
}) => {
  // The new order contract snapshots the line at order time: there's
  // no embedded `product` or product handle. Link by productId; the
  // product detail page resolves either id or handle.
  const productLink = orderItem.productId
    ? `/product/${orderItem.productId}`
    : "#";

  return (
    <div className="flex flex-col md:flex-row gap-2 items-center justify-between">
      <div className="flex gap-2 items-center">
        <div className="w-[100px]">
          <ProductImage
            thumbnail={orderItem.imageAtOrder ?? undefined}
            alt={orderItem.productNameAtOrder}
            width={150}
            height={150}
            className="object-contain w-full h-full"
          />
        </div>
        <div className="flex flex-col gap-1">
          <Link
            href={productLink}
            className="text-sm hover:underline"
          >
            {orderItem.productNameAtOrder}
          </Link>
          {orderItem.variantNameAtOrder && (
            <p className="text-xs text-gray-500">
              {orderItem.variantNameAtOrder}
            </p>
          )}
          <p className="text-xs">x{orderItem.quantity}</p>
          <p className="text-xs text-primary">₹ {orderItem.unitPrice}</p>
        </div>
      </div>
      {(showActions.support || showActions.review) && (
        <div className="md:w-[230px] flex flex-col lg:flex-row w-full lg:block md:space-y-2 gap-2">
          {showActions.support && (
            <Button
              component={Link}
              href={`https://web.whatsapp.com/send?phone=916009573246&text=Need help with order id: ${orderId}`}
              target="_blank"
              variant="filled"
              fullWidth
              size="xs"
            >
              Get Product Support
            </Button>
          )}
          {showActions.review && orderItem.productId && (
            <Button
              component={Link}
              // The order line has no product handle, so we review by id and
              // forward the snapshot name/image for the review page header.
              href={{
                pathname: `/product/${orderItem.productId}/review`,
                query: {
                  name: orderItem.productNameAtOrder ?? "",
                  image: orderItem.imageAtOrder ?? "",
                },
              }}
              variant="default"
              fullWidth
              size="xs"
            >
              Write Product Review
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default OrderProductCard;
