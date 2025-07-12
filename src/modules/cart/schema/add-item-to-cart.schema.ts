import { IProduct } from "@/modules/types/product";
import { z } from "zod";

export const addItemToCartSchema = z.object({
  cartId: z.string().optional(),
  productId: z.string(),
  variantId: z.string(),
  quantity: z.number(),
  type: z.enum(["PRODUCT", "GIFT"]).default("PRODUCT"),
  price: z.number().optional(),
  title: z.string().optional(),
});

export type AddItemToCartDto = z.infer<typeof addItemToCartSchema> & {
  product: IProduct;
};
