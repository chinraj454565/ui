import { useSession } from "@/modules/auth/queries/use-session"
import { useQueryClient } from "@tanstack/react-query"
import { useCallback, useEffect, useState } from "react"
import { useSocket } from "./use-socket"

export const useCustomerRewardPoints = () => {
  const { customer } = useSession()
  const [rewardPoints, setRewardPoints] = useState(0)
  const queryClient = useQueryClient()

  // Initialize reward points from customer session data
  useEffect(() => {
    if (customer?.rewardAccount?.points !== undefined) {
      setRewardPoints(customer.rewardAccount.points)
    }
  }, [customer?.rewardAccount?.points])

  const socket = useSocket(
    customer?.id
      ? `${process.env.NEXT_PUBLIC_API_URL}/store/me/reward-point?customerId=${customer.id}`
      : ""
  )

  const handleRewardPointsUpdated = useCallback(
    (data: { points: number }) => {
      setRewardPoints(data.points)
      queryClient.invalidateQueries({
        queryKey: ["rewardTransactions"],
        refetchType: "all",
        type: "all",
      })
      // Also invalidate session to keep it in sync
      queryClient.invalidateQueries({
        queryKey: ["session"],
        refetchType: "all",
        type: "all",
      })
    },
    [queryClient]
  )

  useEffect(() => {
    if (!socket) return

    socket.on("reward-points", handleRewardPointsUpdated)

    return () => {
      socket.off("reward-points", handleRewardPointsUpdated)
    }
  }, [socket, handleRewardPointsUpdated])

  // Return the higher of the two values to ensure we have the most up-to-date data
  return Math.max(rewardPoints, customer?.rewardAccount?.points || 0)
}
