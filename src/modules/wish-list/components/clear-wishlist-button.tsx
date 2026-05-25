"use client";

import { Button } from "@mantine/core";
import { useClearWishList } from "../mutations/use-clear-wish-list";
import { modals } from "@mantine/modals";

const ClearWishlistButton = () => {
  const { mutate, isPending } = useClearWishList();

  return (
    <Button
      variant="outline"
      color="red"
      loading={isPending}
      onClick={() =>
        modals.openConfirmModal({
          title: "Clear wishlist",
          children:
            "Are you sure you want to remove all products from your wishlist?",
          labels: {
            confirm: "Clear wishlist",
            cancel: "Cancel",
          },
          confirmProps: {
            color: "red",
          },
          onConfirm: () => mutate(),
        })
      }
    >
      Clear all
    </Button>
  );
};

export default ClearWishlistButton;
