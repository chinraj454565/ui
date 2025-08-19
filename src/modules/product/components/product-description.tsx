"use client"

import { Tabs } from "@mantine/core"
import type { FC } from "react"
import { useProduct } from "../provider/product-provider"

interface ProductDescriptionProps {}

const ProductDescription: FC<ProductDescriptionProps> = () => {
  const { product } = useProduct()

  const tabItems = [
    {
      title: "Product Description",
      content: product?.description ?? "",
    },
    ...(product?.tabs?.map((tab) => ({
      title: tab.title,
      content: tab.content,
    })) ?? []),
  ]

  return (
    <div className='mt-2 lg:mt-0 p-2 pt-2 lg:pt-0'>
      <Tabs
        style={{ "--tabs-list-border-width": "0px" } as React.CSSProperties}
        defaultValue={tabItems[0].title}
        variant='default'
        classNames={{
          tab: `
      text-sm font-medium px-2 py-1 text-gray-700
      data-[active=true]:text-black 
      data-[active=true]:border-b-[2px]
      data-[active=true]:border-[#AE235B]
      border-transparent
    `,
          list: "",
          panel: "mt-4",
        }}
      >
        <Tabs.List
          className='!border-b-0 !border-transparent'
          style={{ "--tabs-list-border-width": "0px" } as React.CSSProperties}
        >
          {tabItems.map((tab) => (
            <Tabs.Tab key={tab.title} value={tab.title}>
              {tab.title}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        {tabItems.map((tab) => (
          <Tabs.Panel key={tab.title} value={tab.title}>
            <div
              className='prose max-w-none prose-sm'
              dangerouslySetInnerHTML={{ __html: tab.content }}
            />
          </Tabs.Panel>
        ))}
      </Tabs>
    </div>
  )
}

export default ProductDescription
