import Image from "next/image"
import React from "react"

const earnPointsData = [
  {
    icon: "/images/reward/icon1.svg",
    title: "Sign Up",
    description:
      "Earn 1000 points when you sign up for a new account and use the points when you make your first purchase.",
  },
  {
    icon: "/images/reward/icon2.svg",
    title: "Refer your friends",
    description:
      "Refer your friend and earn 500 points, once they register and complete their first purchase.",
  },
  {
    icon: "/images/reward/icon3.svg",
    title: "Purchase",
    description:
      "Earn points for every purchase. The More You Spend, the More You Save",
  },
  {
    icon: "/images/reward/icon4.svg",
    title: "Review",
    description:
      "Each time your review is approved by our team, 100 points will be added to your account",
  },
  {
    icon: "/images/reward/icon5.svg",
    title: "Question/Answer",
    description:
      "Every time your question / answer to another user’s question is approved, 100 points will be added to your account",
  },
]

const HowToEarnPoints: React.FC = () => {
  return (
    <section className='my-3 container'>
      <h2 className='text-xl sm:text-2xl md:text-3xl font-semibold mb-8 text-center sm:text-left'>
        How to Earn Points?
      </h2>

      <div className='grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
        {earnPointsData.map((item, index) => (
          <div
            key={index}
            className='p-4 sm:p-6 flex flex-col items-center text-center transition-shadow duration-300 rounded-[20px]'
            style={{
              boxShadow: "0px 1px 17px 3px rgba(139, 139, 139, 0.25)",
              backgroundColor: "#fff",
            }}
          >
            <div className='px-3 py-2 bg-[#F6E4E8] rounded-lg mb-3'>
              <div className='w-[32px] h-[32px] sm:w-[40px] sm:h-[40px]'>
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={40}
                  height={40}
                  className='w-full h-full object-contain'
                />
              </div>
            </div>

            <h3 className='text-sm sm:text-base font-semibold mb-2'>
              {item.title}
            </h3>
            <p className='text-xs sm:text-sm text-[#666666]'>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowToEarnPoints
