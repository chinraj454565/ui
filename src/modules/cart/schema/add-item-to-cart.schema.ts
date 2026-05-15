import { IProduct } from "@/modules/types/product";
import { z } from "zod";

export const addItemToCartSchema = z.object({
  variantId: z.string(),
  quantity: z.number().int().min(1).default(1),
  // Legacy fields, accepted but ignored by the new API client.
  cartId: z.string().optional(),
  productId: z.string().optional(),
  type: z.enum(["PRODUCT", "GIFT"]).optional(),
  price: z.number().optional(),
  title: z.string().optional(),
});

export type AddItemToCartDto = z.infer<typeof addItemToCartSchema> & {
  product?: IProduct;
};
