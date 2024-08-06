import { Accordion, Anchor } from "@mantine/core"
import type { FC } from "react"

interface AboutBrandProps {}

const AboutBrand: FC<AboutBrandProps> = () => {
  return (
    <Accordion>
      <Accordion.Item value='brand'>
        <Accordion.Control
          classNames={{
            control: "px-0",
          }}
        >
          <p className='text-lg font-bold'>About the Brand</p>
        </Accordion.Control>
        <Accordion.Panel>
          <Anchor>Shop all Sol de Janeiro products</Anchor>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  )
}

export default AboutBrand
