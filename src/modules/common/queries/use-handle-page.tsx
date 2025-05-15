import { useQuery } from "@tanstack/react-query"
import { PageClient } from "@/api/clients/PageKyClient"
import { api } from "@/api"

export const usePageByHandle = (handle: string) =>
  useQuery({
    queryKey: ["page", handle],
    queryFn: () => api.page.getByHandle(handle),
  })
