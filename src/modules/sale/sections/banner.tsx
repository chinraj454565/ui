import OImage from "@/modules/common/components/o-image";
import Image from "next/image";

const SaleBanner = () => {
  return (
    <div className="w-full aspect-[1240/296] transition-all duration-300 rounded-lg container mt-5">
      <OImage
        src="static-images/sales/banner.jpg"
        alt="Sale Banner"
        width={1240}
        height={296}
        className="w-full h-full object-cover rounded-lg"
      />
    </div>
  );
};

export default SaleBanner;
