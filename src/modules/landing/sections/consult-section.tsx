import React from "react";
import SectionHeading from "../components/section-heading";
import Image from "next/image";
import Link from "next/link";

// const images = ["/expert.png", "/quiz.png"];

const data = [
  {
    link: "https://api.whatsapp.com/send/?phone=918131879399&text=Consultation&type=phone_number&app_absent=0",
    image: "/expert.png",
    title: "Consult With Expert",
  },
  {
    link: "#",
    image: "/quiz.png",
    title: "Take Our Skin Quiz",
  },
];

const ConsultSection = () => {
  return (
    <div className="bg:white md:bg-primaryLight mt-5 sm:mt-10">
      <div className="container pt-0 sm:pt-5 pb-5 px-0 md:px-4">
        <SectionHeading title="Find Your Glow" className="px-2" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4 bg-primaryLight px-4 md:px-0 py-10 md:py-0">
          {data.map((q, index) => (
            <Link
              href={q.link}
              key={index}
              className="bg-white block cursor-pointer h-[152px] sm:h-[200px] md:h-[200px] lg:h-[323px] relative rounded-primary overflow-hidden"
            >
              <Image
                src={q.image}
                alt={`consult-${index}`}
                fill
                sizes="(max-width: 640px) 600px, (max-width: 768px) 500px, (max-width: 1024px) 400px, 500px"
                loading="lazy"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConsultSection;
