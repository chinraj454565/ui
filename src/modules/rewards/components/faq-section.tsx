"use client"

import { Accordion } from "@mantine/core"

const RewardFaqAccordion = () => {
  return (
    <section className='my-10 container'>
      <h2 className='text-xl font-semibold mb-6'>Have Any Questions?</h2>

      <Accordion
        multiple={false}
        variant='separated'
        radius='md'
        defaultValue='q1'
        styles={{
          item: { borderColor: "#f3f4f6" },
          control: { fontWeight: 500, fontSize: "16px" },
          label: { padding: "6px 0" },
        }}
      >
        <Accordion.Item value='q1'>
          <Accordion.Control>
            1Q: What is this loyalty points?
          </Accordion.Control>
          <Accordion.Panel>
            1A: This is a way of showing our appreciation for shopping at Beauty
            Barn. We want your shopping experience with us to be worth every
            penny. Earn while you shop, it is simple as that.
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='q2'>
          <Accordion.Control>
            2Q: Is there any limit to the number of points earned?
          </Accordion.Control>
          <Accordion.Panel>It’s upon admin.</Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='q3'>
          <Accordion.Control>
            3Q: What is the validity of points?
          </Accordion.Control>
          <Accordion.Panel>Decided by the team.</Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='q5'>
          <Accordion.Control>
            5Q: How to check your available points?
          </Accordion.Control>
          <Accordion.Panel>Visit your profile.</Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='q6'>
          <Accordion.Control>
            6Q: How to generate your referral links?
          </Accordion.Control>
          <Accordion.Panel>Contact the team.</Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </section>
  )
}

export default RewardFaqAccordion
