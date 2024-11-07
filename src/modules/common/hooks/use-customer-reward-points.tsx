import { useSession } from "@/modules/auth/queries/use-session"
import { useCallback, useEffect, useState } from "react"
import { useSocket } from "./use-socket"

export const useCustomerRewardPoints = () => {
  const { customer } = useSession()
  const [rewardPoints, setRewardPoints] = useState(0)

  const socket = useSocket(
    customer?.id
      ? `${process.env.NEXT_PUBLIC_API_URL}/store/me/reward-point?customerId=${customer.id}`
      : ""
  )

  const handleRewardPointsUpdated = useCallback((data: { points: number }) => {
    setRewardPoints(data.points)
  }, [])

  useEffect(() => {
    if (!socket) return

    socket.on("reward-points", handleRewardPointsUpdated)

    return () => {
      socket.off("reward-points", handleRewardPointsUpdated)
    }
  }, [socket, handleRewardPointsUpdated])

  return rewardPoints
}
