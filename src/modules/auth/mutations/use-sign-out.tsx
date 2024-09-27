import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export const useSignOut = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => api.auth.logout(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session"] })
      window.location.reload()
    },
  })
}
