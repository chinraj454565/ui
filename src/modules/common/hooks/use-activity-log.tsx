import { api } from "@/api"
import { CustomerActivityEnum } from "@/modules/types/activity-log"
import { useMutation } from "@tanstack/react-query"

export const useActivityLog = () => {
  const mutation = useMutation({
    mutationFn: ({
      activity,
      data,
    }: {
      activity: CustomerActivityEnum
      data: Record<string, any>
    }) => api.activityLog.create({ activity, data }),
  })
  return {
    log: mutation.mutate,
    isLoading: mutation.isPending,
  }
}
