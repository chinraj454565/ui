"use client";

import { Anchor, Divider } from "@mantine/core";
import Link from "next/link";
import { FC, useMemo } from "react";
import Menu from "../../ui/menu";
import { usePathname } from "next/navigation";

interface MenuItem {
  label: string;
  href: string;
  subItems?: MenuItem[];
  row?: number;
  isNewSection?: boolean; // 💡 start a new visual column
  hasDivider?: boolean; // 💡 draw a border below this group
}

const LowerNavbar: FC = () => {
  const pathname = usePathname();
  const isActive = (href: string) => {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
};
  const menuItems = useMemo<MenuItem[]>(
    () => [
      {
        label: "What's New",
        href: "/new-arrivals",
      },
      {
        label: "Skin",
        href: "#",

        subItems: [
          {
            label: "Shop by Concern",
            href: "#",
            isNewSection: true,
            row: 0,
            subItems: [
              {
                label: "Acne",
                href: `/product-category/acne`,
              },
              {
                label: "Fine lines & wrinkles",
                href: `/product-tag/ageing-routine/`,
              },
              {
                label: "Dryness",
                href: `/product-category/dry`,
              },
              {
                label: "Pigmentation",
                href: `/product-category/pigmentation`,
              },
              {
                label: "Brightening",
                href: `/product-category/pigmentation`,
              },
              {
                label: "Dullness",
                href: `/product-tag/dryness-routine`,
              },
              {
                label: "Visible Pores",
                href: `/product-category/oil-control-pores`,
              },
              {
                label: "Redness",
                href: `/product-category/redness`,
              },
              {
                label: "Hydration & Barrier Care",
                href: `/product-category/dryness`,
              },
            ],
          },
          {
            label: "Shop by Skin Type",
            href: "#",
            row: 1,

            subItems: [
              {
                label: "Oily Skin",
                href: `/product-category/oily`,
              },
              {
                label: "Dry Skin",
                href: `/product-category/dry`,
              },
              {
                label: "Normal Skin",
                href: `/product-category/normal`,
              },
              {
                label: "Combination Skin",
                href: `/product-category/combination`,
              },
              {
                label: "Sensitive Skin",
                href: `/product-category/sensitive`,
              },
            ],
          },
          // {
          //   label: "Shop by Ingredients",
          //   href: "#",
          //   row: 1,
          //   subItems: [
          //     {
          //       label: "Vitamin C",
          //       href: `/search?attributes={"INGREDIENTS":["${urlEncode(
          //         "Vitamin C"
          //       )}"]}`,
          //     },
          //     {
          //       label: "Salicylic Acid",
          //       href: `/search?attributes={"INGREDIENTS":["${urlEncode(
          //         "Salicylic Acid"
          //       )}"]}`,
          //     },
          //     {
          //       label: "Retinol",
          //       href: `/search?attributes={"INGREDIENTS":["${urlEncode(
          //         "Retinol"
          //       )}"]}`,
          //     },
          //     {
          //       label: "Ceramide",
          //       href: `/search?attributes={"INGREDIENTS":["${urlEncode(
          //         "Ceramide"
          //       )}"]}`,
          //     },
          //     {
          //       label: "Niacinamide",
          //       href: `/search?attributes={"INGREDIENTS":["${urlEncode(
          //         "Niacinamide"
          //       )}"]}`,
          //     },
          //   ],
          // },
          {
            label: "Cleansers",
            href: "#",
            row: 2,
            subItems: [
              {
                label: "Oil Cleansers & Balms",
                href: `/product-tag/oil-cleanser`,
              },
              {
                label: "Face Wash",
                href: `/product-tag/face-wash`,
              },
            ],
          },
          {
            label: "Toners",
            href: "#",
            row: 2,
            subItems: [
              {
                label: "Face Toners",
                href: `/product-tag/toner`,
              },
              {
                label: "Mist",
                href: `/product/medicube-pdrn-pink-glutathione-serum-mist/`,
              },
            ],
          },
          {
            label: "Treatments",
            href: "#",
            row: 2,
            subItems: [
              {
                label: "Serums & Ampoule",
                href: `/product-tag/Serums-ampoule-`,
              },
              {
                label: "Spot Treatments",
                href: `/product-category/spot-treatment`,
              },
            ],
          },
          {
            label: "Sun Care",
            href: "#",
            row: 3,
            subItems: [
              {
                label: "Sunscreen",
                href: `/product-category/sunscreen`,
              },
            ],
          },
          {
            label: "Moisturisers",
            href: "#",
            row: 3,
            subItems: [
              {
                label: "Gels",
                href: `/product-tag/moisturizer-gel`,
              },
              {
                label: "Creams",
                href: `/product-tag/moisturizer-cream`,
              },
            ],
          },
          {
            label: "Eye Cream",
            href: "#",
            row: 3,
            subItems: [
              {
                label: "Eye Cream",
                href: `/product-tag/eye-cream`,
              },
            ],
          },
          {
            label: "Masks",
            href: "#",
            row: 3,
            subItems: [
              {
                label: "Sheet Masks",
                href: `/product-tag/sheet-mask`,
              },
              {
                label: "Wash off mask",
                href: `/product-tag/wash-off-mask`,
              },
            ],
          },
          {
            label: "Makeup and Tools",
            href: "#",
            row: 4,
            subItems: [
              {
                label: "Makeup and Tools",
                href: `/product-category/makeup-tools`,
              },
            ],
          },
          {
            label: "Exfoliators",
            href: `#`,
            row: 4,
            subItems: [
              {
                label: "Physical Scrub",
                href: `/product-category/exfoliator`,
              },
              {
                label: "Chemical Exfoliators",
                href: `/product-tag/chemical-exfoliators`,
              },
            ],
          },
          {
            label: "Essences",
            href: "#",
            row: 4,
            subItems: [
              {
                label: "Essences",
                href: `/product-tag/essence`,
              },
            ],
          },
        ],
      },
      {
        label: "Makeup",
        href: `/make-up`,
      },
      {
        label: "Hair",
        href: "/product-category/hair-care",
      },
      {
        label: "Body Care",
        href: "/product-category/body-care",
      },
      {
        label: "Men’s Skincare",
        href: `/mens-skincare`,
      },
      {
        label: "Brands",
        href: "/brands",
      },
      {
        label: "Bestsellers",
        href: "/bestseller",
      },
      {
        label: "Travel Kits & Minis",
        href: "/product-tag/travel-kits-minis",
      },
      {
        label: "Bundles",
        href: "/bundles",
      },
      {
        label: "Clearance",
        href: "/product-tag/last-chance-sale",
      },
      {
        label: "Sale",
        href: "/sale",
      },
    ],
    []
  );

  const renderSubItems = (subItems: MenuItem[], onClose: () => void) => {
    const groupedByRow: Record<number, MenuItem[]> = {};

    subItems.forEach((item) => {
      const row = item.row ?? 0;
      if (!groupedByRow[row]) groupedByRow[row] = [];
      groupedByRow[row].push(item);
    });

    return (
      <div className="container mx-auto py-6 px-4 overflow-x-auto">
        <div className="flex gap-10">
          {Object.values(groupedByRow).map((group, idx) => (
            <div key={idx} className="space-y-6 min-w-[180px] ">
              {group.map((subItem, i) => (
                <div key={i} className="space-y-3">
                  {subItem.label && (
                    <h3 className="text-sm font-bold uppercase tracking-wide text-gray-800 mb-3">
                      {subItem.label}
                    </h3>
                  )}

                  {subItem.subItems && (
                    <ul className="space-y-2">
                      {subItem.subItems.map((item) => (
                        <li key={item.href}>
                          <Anchor
                            component={Link}
                            href={item.href}
                            onClick={onClose}
                            underline="hover"
                            className="text-sm text-gray-600 hover:text-black whitespace-nowrap"
                            target={
                              item.href.startsWith("https")
                                ? "_blank"
                                : undefined
                            }
                          >
                            <span className="flex items-center gap-2 mb-3">
                              {item.label}
                              {item.label === "Salicylic Acid" && (
                                <span className="bg-[#FFE121] text-[10px] font-semibold px-1.5 py-0.5 rounded text-gray-800 no-underline hover:no-underline">
                                  Trending
                                </span>
                              )}
                              {item.label === "Sheet Masks" && (
                                <span className="bg-[#E2F2FF] text-[10px] font-medium px-1.5 py-0.5 rounded border border-gray-300 text-gray-600 no-underline hover:no-underline">
                                  Most Searched
                                </span>
                              )}
                            </span>
                          </Anchor>
                        </li>
                      ))}
                    </ul>
                  )}
                  {idx !== 0 && <Divider />}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // const renderTopLevelCategories = () => {
  //   return menuItems.map((item) => (
  //     <Menu
  //       containSubItem={!!item.subItems}
  //       key={item.href}
  //       href={item.href}
  //       render={item.label}
  //       target={item.href.startsWith("https") ? "_blank" : undefined}
  //     >
  //       {({ onClose }) =>
  //         item.subItems && (
  //           <div
  //             className="absolute left-0 right-0 bg-white shadow-lg border-t "
  //             style={{ zIndex: "99" }}
  //           >
  //             {renderSubItems(item.subItems, onClose)}
  //           </div>
  //         )
  //       }
  //     </Menu>
  //   ));
  // };

  const renderTopLevelCategories = () => {
  return menuItems.map((item) => {
    const active = isActive(item.href);

    return (
       <Menu
        key={item.href}
        containSubItem={!!item.subItems}
        href={item.href}
        target={item.href.startsWith("https") ? "_blank" : undefined}
        render={
          <span
            className={`
              relative
              font-medium
              text-[#000000]
              ${
                active
                  ? "after:absolute after:left-0 after:right-0 after:-bottom-[10px] after:h-[3px] after:bg-[#7A2432] after:rounded-full"
                  : ""
              }
            `}
          >
    {item.label}
  </span>
}

      >
        {({ onClose }) =>
          item.subItems && (
            <div
              className="absolute left-0 right-0 bg-white shadow-lg border-t"
              style={{ zIndex: 99 }}
            >
              {renderSubItems(item.subItems, onClose)}
            </div>
          )
        }
      </Menu>
    );
  });
};
  return (
    <>
      <div className="hidden sticky  py-3 top-18 w-full md:flex items-center lg:top-[75px] bg-white  z-30">
        <div className="relative bg-white max-w-6xl mx-auto  rounded-lg flex items-center w-full text-black shadow-[0px_1px_17px_3px_rgba(139,139,139,0.25)]">
          <div className="container mx-auto flex items-center justify-between p-0">
            {/* Left: Top-level categories */}
            <div className="flex justify-between  w-full justify-center lg:items-center  text-sm flex-nowrap hide-scrollbar touch-pan-x">
              {renderTopLevelCategories()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LowerNavbar;
