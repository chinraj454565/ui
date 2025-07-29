"use client"

import { Accordion, useMantineTheme } from "@mantine/core"
import { useState } from "react"

const RewardFaqAccordion = () => {
  const [activeItem, setActiveItem] = useState<string | null>(null)
  const theme = useMantineTheme()

  const getItemStyles = (itemValue: string) => {
    const isActive = activeItem === itemValue

    return {
      control: {
        fontWeight: 700,
        fontSize: "16px",
        color: isActive ? theme.colors.primary[6] : undefined,
        backgroundColor: isActive ? "#FFF2F2" : undefined,
        display: "flex",
        alignItems: "center",
        gap: "10px",
      },
      panel: {
        color: isActive ? theme.colors.primary[6] : undefined,
        backgroundColor: isActive ? "#FFF2F278" : undefined,
      },
    }
  }

  return (
    <section className='my-10 container'>
      <h2 className='text-xl font-semibold mb-6'>Have Any Questions?</h2>

      <Accordion
        multiple={false}
        variant='separated'
        radius='md'
        onChange={(value) => setActiveItem(value)}
        styles={{ item: { borderColor: "#f3f4f6" } }}
      >
        <Accordion.Item value='q1'>
          <Accordion.Control style={getItemStyles("q1").control}>
            <span className='text-lg font-bold'>
              {activeItem === "q1" ? " − " : " + "}
            </span>
            1Q: What is this loyalty points?
          </Accordion.Control>
          <Accordion.Panel style={getItemStyles("q1").panel}>
            &nbsp;&nbsp;&nbsp; 1A: Loyalty points are a way of showing our
            appreciation for shopping at Beauty Barn. We want your shopping
            experience with us to be worth every penny. Earn while you shop,
            it’s simple as that.
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='q2'>
          <Accordion.Control style={getItemStyles("q2").control}>
            <span className='text-lg font-bold'>
              {activeItem === "q2" ? " − " : " + "}
            </span>
            &nbsp;&nbsp;2Q: Is there any limit to the number of points earned?
          </Accordion.Control>
          <Accordion.Panel style={getItemStyles("q2").panel}>
            2A: Currently, there is no fixed limit on the number of points you
            can earn. However, some promotions or campaigns may have their own
            caps or conditions set by the admin.
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='q3'>
          <Accordion.Control style={getItemStyles("q3").control}>
            <span className='text-lg font-bold'>
              {activeItem === "q3" ? " − " : " + "}
            </span>
            3Q: What is the validity of points?
          </Accordion.Control>
          <Accordion.Panel style={getItemStyles("q3").panel}>
            &nbsp;&nbsp;3A: The validity of your loyalty points depends on our
            internal reward policies. You can check your account dashboard or
            the rewards policy page for specific expiration dates.
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='q4'>
          <Accordion.Control style={getItemStyles("q4").control}>
            <span className='text-lg font-bold'>
              {activeItem === "q4" ? " − " : " + "}
            </span>
            4Q: How to redeem points?
          </Accordion.Control>
          <Accordion.Panel style={getItemStyles("q4").panel}>
            &nbsp;&nbsp;4A: During checkout, you’ll see an option to apply your
            loyalty points towards your order. Just select how many points you&apos;d
            like to use and the discount will be applied automatically.
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='q5'>
          <Accordion.Control style={getItemStyles("q5").control}>
            <span className='text-lg font-bold'>
              {activeItem === "q5" ? " − " : " + "}
            </span>
            5Q: How to check your available points?
          </Accordion.Control>
          <Accordion.Panel style={getItemStyles("q5").panel}>
            &nbsp;&nbsp;5A: Log in to your Beauty Barn account, go to your
            profile or rewards section, and your available point balance will be
            displayed there.
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value='q6'>
          <Accordion.Control style={getItemStyles("q6").control}>
            <span className='text-lg font-bold'>
              {activeItem === "q6" ? " − " : " + "}
            </span>
            6Q: How to generate your referral links?
          </Accordion.Control>
          <Accordion.Panel style={getItemStyles("q6").panel}>
            &nbsp;&nbsp;6A: You can generate referral links from your account
            dashboard if referrals are enabled. If you don’t see the option,
            please reach out to our support team for help.
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </section>
  )
}

export default RewardFaqAccordion
