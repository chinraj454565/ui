import type { FC } from "react";
import WishListLists from "../components/lists";
import ClearWishlistButton from "../components/clear-wishlist-button";

interface WistlistTemplateProps {}

const WistlistTemplate: FC<WistlistTemplateProps> = () => {
  return (
    <div className="container">
      <div className="flex items-center justify-between">
        {/* <ShareButton /> */}
        {/* <SortDropdown /> */}
      </div>
      <div className="py-5 flex gap-5 flex-col divide-y">
        <WishListLists />
        {/* <WishlistProduct />
        <WishlistProduct />
        <WishlistProduct /> */}
      </div>
    </div>
  );
};

export default WistlistTemplate;
