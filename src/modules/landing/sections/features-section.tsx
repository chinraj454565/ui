import { FC } from "react"
import { CiMedicalCross } from "react-icons/ci"
import { MdOutlineLocalShipping, MdRefresh, MdVerified } from "react-icons/md"

interface FeatureItemProps {
  icon: React.ReactNode
  title: string
  description: string
}

const FeatureItem: FC<FeatureItemProps> = ({ icon, title, description }) => {
  return (
    <div className='flex flex-col p-4 sm:p-6'>
      <div className='mb-3  '>{icon}</div>
      <h3 className='font-semibold mb-2 text-sm sm:text-base'>{title}</h3>
      <p className=' text-xs sm:text-sm leading-relaxed'>{description}</p>
    </div>
  )
}

interface FeaturesSectionProps {}

const FeaturesSection: FC<FeaturesSectionProps> = () => {
  const features = [
    {
      icon: <MdVerified size={32} />,
      title: "100% Authentic",
      description: "All our products are directly sourced from brands.",
    },
    {
      icon: <MdOutlineLocalShipping size={32} />,
      title: "Free Shipping",
      description: "On all orders above ₹1499",
    },
    // {
    //   icon: <CiMedicalCross size={32} />,
    //   title: "Certified Doctor",
    //   description: "Get expert consultation",
    // },
    {
      icon: <MdRefresh size={32} />,
      title: "Easy returns",
      description: "Hassle-free picks-ups and refunds",
    },
  ]

  return (
    <div className='container py-6'>
      <div
        className='bg-[#FCF1EE] rounded-lg p-6 sm:p-8 '
        style={{ backgroundColor: "#FCF1EE" }}
      >
        <div className='grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6'>
          {features.map((feature, index) => (
            <FeatureItem
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default FeaturesSection
