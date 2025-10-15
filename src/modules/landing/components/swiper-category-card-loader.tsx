import { FC } from "react";

const SwiperCategoryCardLoader: FC = () => {
  return (
    <div className="w-[220px] h-[220px] block bg-white shadow-faint rounded-lg animate-pulse">
      <div className="w-full h-[220px] rounded-lg bg-gray-200" />
      <div className="h-6 mt-3 mx-6 bg-gray-200 rounded" />
    </div>
  );
};

export default SwiperCategoryCardLoader;
