import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points"
import Image from "next/image"

export const RewardBazaar = () => {
  const customerRewardPoints = useCustomerRewardPoints()
  const { cart } = useCartManager()

  const availableBalance =
    customerRewardPoints - (cart?.rewardPointsApplied || 0)
  return (
    <div className='bg-[#942F3E] text-white rounded-xl p-6 flex justify-between items-center  relative my-4'>
      <div className=''>
        <h2 className='text-2xl font-semibold'>Reward Bazzar</h2>
        <p className='text-sm mt-1 opacity-80 mb-12'>
          Get rewards on each purchase & use across all products on BeautyBarn!
        </p>
        <p className='mt-4 text:xs md:text-sm '>
          Your points:{" "}
          <span className='font-bold'>
            {" "}
            {parseInt(Math.max(0, availableBalance).toString())}{" "}
          </span>
        </p>
      </div>

      <div className='absolute lg:top-[3%] md:top-[8%] right-0 overflow-hidden rounded-xl  '>
        <Image
          src='/images/reward/rewarbazar.png'
          alt='reward-bazaar'
          width={380}
          height={380}
          className='rounded-xl'
        />
      </div>
    </div>
  )
}
