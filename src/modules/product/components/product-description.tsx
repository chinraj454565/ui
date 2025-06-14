import { Accordion } from "@mantine/core"
import type { FC } from "react"
import { useProduct } from "../provider/product-provider"

interface ProductDescriptionProps {}

const ProductDescription: FC<ProductDescriptionProps> = () => {
  const { product } = useProduct()

  return (
    <div className='mt-10'>
      <Accordion multiple defaultValue={["details"]}>
        <Accordion.Item value='details'>
          <Accordion.Control
            classNames={{
              control: "!border !border-primary",
            }}
          >
            <p className='font-semibold'>Details</p>
          </Accordion.Control>
          <Accordion.Panel
            classNames={{
              content: "!px-0",
              panel: "border-t",
            }}
          >
            <div
              className='prose max-w-7xl prose-sm p-4'
              dangerouslySetInnerHTML={{ __html: product?.description || "" }}
            />
          </Accordion.Panel>
        </Accordion.Item>
        {product?.tabs?.map((tab) => (
          <Accordion.Item value={tab.title} key={tab.id}>
            <Accordion.Control
              classNames={{
                control: "!border !border-primary",
              }}
            >
              <p className='font-semibold'>{tab.title}</p>
            </Accordion.Control>
            <Accordion.Panel
              classNames={{
                content: "!px-0",
                panel: "border-t",
              }}
            >
              <div
                className='prose max-w-7xl prose-sm p-4'
                dangerouslySetInnerHTML={{ __html: tab.content }}
              />
            </Accordion.Panel>
          </Accordion.Item>
        ))}
        {/* <Accordion.Item value='ingredient'>
					<Accordion.Control
						classNames={{
							control: '!border !border-primary',
						}}
					>
						Ingredient
					</Accordion.Control>
					<Accordion.Panel
						classNames={{
							content: '!px-0',
							panel: 'border-t',
						}}
					>
						<ul className='list-disc pl-5 space-y-2'>
							<p>
								Hydro-matte lip stains. Hydrating tint that stains less on your
							</p>
							<p>mask with a lightweight matte finish.</p>
							<p>
								<strong>Masks proof:</strong> Minimal to no transfer
							</p>
							<p>
								<strong>Smudge proof:</strong> 60 seconds and you&apos;re set!
							</p>
							<p>
								<strong>Hydrating finish:</strong> Moisturized lip with matte
								finish.
							</p>
							<p>
								<strong>Longevity:</strong> Last long hours!
							</p>
							<p>
								<strong>Expiry:</strong> 2024/09
							</p>
						</ul>
					</Accordion.Panel>
				</Accordion.Item> */}
        {/* <Accordion.Item value='how-to-use'>
					<Accordion.Control
						classNames={{
							control: '!border !border-primary',
						}}
					>
						How to use
					</Accordion.Control>
					<Accordion.Panel
						classNames={{
							content: '!px-0',
							panel: 'border-t',
						}}
					>
						<ul className='list-disc pl-5 space-y-2'>
							<p>
								Hydro-matte lip stains. Hydrating tint that stains less on your
							</p>
							<p>mask with a lightweight matte finish.</p>
							<p>
								<strong>Masks proof:</strong> Minimal to no transfer
							</p>
							<p>
								<strong>Smudge proof:</strong> 60 seconds and you&apos;re set!
							</p>
							<p>
								<strong>Hydrating finish:</strong> Moisturized lip with matte
								finish.
							</p>
							<p>
								<strong>Longevity:</strong> Last long hours!
							</p>
							<p>
								<strong>Expiry:</strong> 2024/09
							</p>
						</ul>
					</Accordion.Panel>
				</Accordion.Item> */}
      </Accordion>
    </div>
  )
}

export default ProductDescription
