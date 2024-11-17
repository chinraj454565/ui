import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { AddressFormSchema } from "../forms/address/schema"

export const useAddAddressMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: AddressFormSchema) => {
      return api.customer.createAddress(data)
    },
    onSuccess: () => {
      toast.success("Address added successfully")
      queryClient.invalidateQueries({ queryKey: ["addresses"] })
    },
  })
}
