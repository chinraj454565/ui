import { ActivityLogClient } from "./clients/ActivityLogClient";
import { AffiliateClient } from "./clients/AffiliateClient";
import { BrandClient } from "./clients/BrandClient";
import { CartClient } from "./clients/CartClient";
import { CategoryClient } from "./clients/CategoryClient";
import { CustomerClient } from "./clients/CustomerClient";
import { DynamicLinkClient } from "./clients/DynamicLinkClient";
import { FacebookClient } from "./clients/FacebookClient";
import { IngredientClient } from "./clients/IngredientClient";
import { OrderClient } from "./clients/OrderClient";
import { PaymentClient } from "./clients/PaymentClient";
import { ProductAttributeClient } from "./clients/ProductAttributeClient";
import { ProductClient } from "./clients/ProductClient";
import { ProductReviewClient } from "./clients/ProductReviewClient";
import { StoreSettingClient } from "./clients/StoreSettingClient";
import { PopupModalClient } from "./clients/PopupModalClient";
import { WishListClient } from "./clients/WishListClient";
import { StockNotificationClient } from "./clients/StockNotificationClient";
import { PageClient } from "./clients/PageClient";
import { SkinAnalysisClient } from "./clients/ManualSkinAnalysis";
import { DynamicProductListingClient } from "./clients/DynamicProductClient";
import { DynamicProductGroupsClient } from "./clients/DynamicProductGroupsClient";
import { StoreRewardClient } from "./clients/StoreRewardClient"; //rewards point

export const api = {
  affiliate: new AffiliateClient(),
  cart: new CartClient(),
  product: new ProductClient(),
  productReview: new ProductReviewClient(),
  category: new CategoryClient(),
  customer: new CustomerClient(),
  brand: new BrandClient(),
  ingredient: new IngredientClient(),
  wishList: new WishListClient(),
  productAttribute: new ProductAttributeClient(),
  order: new OrderClient(),
  payment: new PaymentClient(),
  storeSetting: new StoreSettingClient(),
  popupModal: new PopupModalClient(),
  activityLog: new ActivityLogClient(),
  stockNotification: new StockNotificationClient(),
  page: new PageClient(),
  skinAnalysis: new SkinAnalysisClient(),
  facebook: new FacebookClient(),
  dynamicLink: new DynamicLinkClient(),
  dynamicProductListing: new DynamicProductListingClient(),
  dynamicProductListingGroups: new DynamicProductGroupsClient(),
  storeReward: new StoreRewardClient(), //store-rewards
};
