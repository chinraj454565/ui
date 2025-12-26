import ReturnOrderTemplate from "@/modules/account/templates/return-order-form";
import type { FC } from "react";

interface ReturnOrderPageProps {
  params: {
    orderId: string;
  };
}

const ReturnOrderPage: FC<ReturnOrderPageProps> = ({ params }) => {
  return (
    <div className="container px-0">
      <ReturnOrderTemplate orderId={params.orderId} />
    </div>
  );
};

export default ReturnOrderPage;
