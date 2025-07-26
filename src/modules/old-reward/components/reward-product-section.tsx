import { Card, Title } from "@mantine/core"
import { FC } from "react"
import RewardProductList from "./reward-product-list"

interface RewardProductSectionProps {
  title: string
  minPoint: number
  maxPoint?: number
}

/**
 * RewardProductSection component for displaying a section of products with a specific reward point range
 *
 * @param title - The title of the section
 * @param minPoint - The minimum number of reward points required for the products
 * @param maxPoint - The maximum number of reward points required (optional)
 * @param description - Optional description for the section
 */
const RewardProductSection: FC<RewardProductSectionProps> = ({
  title,
  minPoint,
  maxPoint,
}) => {
  return (
    <div className='mb-10'>
      <div className='mb-4'>
        <Title order={2} className='text-lg md:text-xl font-bold'>
          {title}
        </Title>
      </div>

      <Card withBorder p='md' radius='md'>
        <RewardProductList minPoint={minPoint} maxPoint={maxPoint} />
      </Card>
    </div>
  )
}

export default RewardProductSection
