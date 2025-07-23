import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { AddressFormSchema } from "../forms/address/schema"

export const useUpdateAddressMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string
      data: AddressFormSchema
    }) => {
      return api.customer.updateAddress(id, data)
    },
    onSuccess: () => {
      toast.success("Address updated successfully")
      queryClient.invalidateQueries({ queryKey: ["addresses"] })
    },
  })
}
