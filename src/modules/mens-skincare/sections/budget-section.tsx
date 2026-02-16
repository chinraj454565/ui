// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import SectionHeading from "@/modules/landing/components/section-heading";
// import Link from "next/link";

// const BudgetFriendlySection = () => {
//   const { data } = useDynamicLink({
//     slug: "web-mens-skincare-above-shop-by-concern",
//   });
//   console.log("dataaaa",data)
//   return (
//     <div className="container mx-auto space-y-4 mt-6">
//       <SectionHeading title={data?.data?.title || "Budget Friendly Buys"} />

//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//         {data?.data?.links?.map((item, index) => (
//           <Link
//             href={item.url}
//             target="_blank"
//             key={index}
//             className="border border-primary rounded-md px-4 py-3 text-center hover:shadow transition"
//             style={{ backgroundColor: item.metadata?.bg }}
//           >
//             <div className="min-h-[100px] flex items-start justify-center">
//               <p className="text-2xl font-medium leading-tight text-center break-words whitespace-pre-wrap w-[125px]">
//                 {item.text}
//               </p>
//             </div>
//             <p className="text-2xl font-semibold mt-2 mb-3">  ₹{item.metadata?.amount}</p>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BudgetFriendlySection;


import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import SectionHeading from "@/modules/landing/components/section-heading";
import Link from "next/link";
import Image from "next/image";

const BudgetFriendlySection = () => {
  const { data } = useDynamicLink({
    slug: "web-mens-skincare-above-shop-by-concern",
  });

  return (
    <div className="container mx-auto space-y-4 mt-6">
      <SectionHeading title={data?.data?.title || "Budget Friendly Buys"} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data?.data?.links?.map((item) =>
          item?.image ? (
            <Link
              href={item.url}
              target="_blank"
              key={item.id}
              className="block overflow-hidden rounded-lg border hover:shadow-md transition"
            >
              <Image
                src={item.image}
                alt="dynamic-link"
                width={280}
                height={217}
                className="w-full h-full object-cover"
              />
            </Link>
          ) : null
        )}
      </div>
    </div>
  );
};

export default BudgetFriendlySection;
