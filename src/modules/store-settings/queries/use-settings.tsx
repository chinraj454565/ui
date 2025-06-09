import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export type UseSettingProps = { key: string }

const useSetting = ({ key }: UseSettingProps) => {
  return useQuery({
    queryKey: ["setting", key],
    queryFn: async () => {
      return await api.storeSetting.one(key)
    },
    retry: false,
  })
}

export default useSetting
