import { ICart } from "@/modules/types/cart";
import { Button, Card, Skeleton } from "@mantine/core";
import { modals } from "@mantine/modals";
import Link from "next/link";
import type { FC } from "react";
import { useMemo } from "react";
import { PiTrash } from "react-icons/pi";
import { useCart } from "../providers/CartProvider";
import { useCartLineProducts } from "../queries/use-cart-line-products";
import { formatMoney } from "../utils/money";
import CartProduct from "./cart-product";
import CartProductLoader from "./cart-product-loader";

interface StandardCartProps {
  cart?: ICart | null;
}

const StandardCart: FC<StandardCartProps> = () => {
  const { cart, isLoading, clearCart } = useCart();
  const bags = cart?.bags ?? [];
  const totalLines = bags.reduce((n, b) => n + b.lines.length, 0);

  // Cart lines only carry productId/variantId; resolve each line's
  // product via the shared hook so we can pass the title/thumbnail
  // through to CartProduct (which renders graceful fallbacks when the
  // product is still loading or missing).
  const allLines = useMemo(() => bags.flatMap((b) => b.lines), [bags]);
  const { productsById } = useCartLineProducts(allLines);

  const handleClearCart = () =>
    modals.openConfirmModal({
      title: "Clear cart?",
      children: <p>This removes all items from your cart. This cannot be undone.</p>,
      labels: { confirm: "Clear cart", cancel: "Keep items" },
      confirmProps: { color: "red" },
      onConfirm: () => clearCart(),
    });

  return (
    <Card className="border w-full rounded-lg">
      {totalLines > 0 && !isLoading && (
        <>
          <Card.Section className="flex items-center justify-between px-4 py-3 border-b">
            <span className="text-sm text-gray-600">
              {totalLines} {totalLines === 1 ? "item" : "items"}
            </span>
            <Button
              variant="subtle"
              color="red"
              size="xs"
              leftSection={<PiTrash size={14} />}
              onClick={handleClearCart}
            >
              Clear cart
            </Button>
          </Card.Section>

          {bags.map((bag) => (
            <Card.Section key={bag.vendorId} className="p-4 border-b last:border-b-0">
              <div className="flex items-center gap-2 mb-3">
                {bag.vendor?.logo && (
                  <Image
                    src={bag.vendor.logo}
                    alt={bag.vendor?.name ?? ""}
                    className="h-6"
                  />
                )}
                <span className="font-semibold">
                  {bag.vendor?.name ?? "Vendor"}
                </span>
                <span className="ml-auto text-sm">
                  {formatMoney(bag.totalBeforeShippingAndTax)}
                </span>
              </div>
              <div className="divide-y">
                {bag.lines.map((line) => (
                  <CartProduct
                    line={line}
                    product={productsById.get(line.productId)}
                    key={line.id}
                  />
                ))}
              </div>
            </Card.Section>
          ))}
        </>
      )}

      {totalLines === 0 && !isLoading && (
        <Card.Section className="p-10">
          <div className="flex flex-col items-center justify-center gap-2">
            <p className="text-xl max-w-md text-center font-semibold">
              Your basket is currently empty.
            </p>
            <Button component={Link} href="/" color="primary">
              Shop Now
            </Button>
          </div>
        </Card.Section>
      )}

      {isLoading && (
        <>
          <Card.Section className="border-b py-3 flex items-center px-4 gap-4">
            <Skeleton height={16} width={300} />
          </Card.Section>
          <Card.Section className="p-4">
            <div className="divide-y">
              <CartProductLoader />
              <CartProductLoader />
              <CartProductLoader />
            </div>
          </Card.Section>
        </>
      )}
    </Card>
  );
};

// Use a regular <img> for vendor logos to avoid forcing next/image config.
// eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
const Image = (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />;

export default StandardCart;
