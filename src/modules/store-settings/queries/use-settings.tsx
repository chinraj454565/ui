import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export type UseSettingProps = { key: string }

const useSetting = ({ key }: UseSettingProps) => {
  return useQuery({
    queryKey: ["setting", key],
    queryFn: async () => {
      // Fetch data here
      return await api.storeSetting.one(key)
    },
  })
}

export default useSetting
