import { useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from "@/api"
import { toast } from "react-toastify"
import { useRouter } from "next/navigation"

export function useCreateSkinAnalysis(onSuccess?: () => void) {
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: (body: { imageUrl: string }) => api.skinAnalysis.create(body),

    onSuccess: (response) => {
      toast.success("Skin analysis created successfully,will be reviewed!")
      // queryClient.invalidateQueries({ queryKey: ["skinAnalysis"] })
      router.push("/")
      onSuccess?.()
    },

    onError: (error) => {
      console.error("Error creating skin analysis:", error)
      toast.error("Failed to create skin analysis")
    },
  })
}
