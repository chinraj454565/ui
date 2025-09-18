import SectionHeading from "@/modules/landing/components/section-heading";
import Link from "next/link";

const budgetItems = [
  {
    title: "Pocket Friendly Essential 99",
    price: "₹99",
    bg: "#FCE1D380",
    url: "/product-tag/budget-glow-99-999/",
  },
  {
    title: "Everyday Beauty Steals 999",
    price: "₹999",
    bg: "#F6E4E8",
    url: "/product-tag/bestselling-skincare-under-999",
  },
  {
    title: "K-Beauty Bestsellers 1999",
    price: "₹1999",
    bg: "#FCE1D380",
    url: "/product-tag/bestseller",
  },
  {
    title: "Glow Routine Picks 2999",
    price: "₹2999",
    bg: "#F6E4E8",
    url: "/sproduct-tag/bundles",
  },
];

const BudgetFriendlySection = () => {
  return (
    <div className="container mx-auto space-y-4">
      <SectionHeading title="Budget Friendly Buys" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {budgetItems.map((item, index) => (
          <Link
            href={item.url}
            target="_blank"
            key={index}
            className="border border-primary rounded-md px-4 py-3 text-center hover:shadow transition"
            style={{ backgroundColor: item.bg }}
          >
            <div className="min-h-[100px] flex items-start justify-center">
              <p className="text-2xl font-medium leading-tight text-center break-words whitespace-pre-wrap w-[125px]">
                {item.title}
              </p>
            </div>
            <p className="text-2xl font-semibold mt-2 mb-3">{item.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BudgetFriendlySection;
