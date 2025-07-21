import { FC } from "react"
import { Box, Text } from "@mantine/core"
import Image from "next/image"

interface DiscountLabelProps {
  amount: number
}

const DiscountLabel: FC<DiscountLabelProps> = ({ amount }) => {
  return (
    <Box
      display='flex'
      style={{
        backgroundColor: "#3B8C4E4A",
        color: "#3B8C4E",
        padding: "5px 12px",
        fontWeight: 600,
        fontSize: "14px",
        width: "100%",
        gap: "8px",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "8px",
      }}
    >
      <Image src='/svg/whoh.svg' alt='confetti' width={16} height={16} />
      <Text span>Woah! You just saved {amount} on this Order</Text>
    </Box>
  )
}

export default DiscountLabel
