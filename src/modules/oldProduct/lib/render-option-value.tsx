import { IProductOptionValue, IProductVariant } from "@/modules/types/product"

export const renderOptionValues = (variant: IProductVariant | null) => {
  if (!variant) return null

  return variant?.optionValues?.map((optionValue: IProductOptionValue) => (
    <div key={optionValue.id} className='mb-2'>
      <p className='text-sm text-gray-500 font-medium capitalize'>
        {optionValue.productOption.title}:
        <span className='ml-2 text-gray-700'>{optionValue.value}</span>
      </p>
    </div>
  ))
}
