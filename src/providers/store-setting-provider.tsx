"use client"
import { IStoreSetting } from "@/modules/types/store-setting"
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"

interface IStoreConfiguration {
  title: string
  description: string
  metaTitle: string
  metaDescription: string
  address: string
  logo: string
  favicon: string
  ogImage: string
}

const StoreSettingContext = createContext<IStoreConfiguration>({
  title: "",
  description: "",
  metaTitle: "",
  metaDescription: "",
  address: "",
  logo: "",
  favicon: "",
  ogImage: "",
})

export const StoreSettingProvider = ({
  children,
  settingsResponse,
}: {
  children: React.ReactNode
  settingsResponse: IStoreSetting[]
}) => {
  const settingProcessor = useCallback((settings: IStoreSetting[]) => {
    const configuration: IStoreConfiguration = {
      title:
        (settings.find((setting) => setting.key === "title")
          ?.value as string) || "",
      description:
        (settings.find((setting) => setting.key === "description")
          ?.value as string) || "",
      metaTitle:
        (settings.find((setting) => setting.key === "metaTitle")
          ?.value as string) || "",
      metaDescription:
        (settings.find((setting) => setting.key === "metaDescription")
          ?.value as string) || "",
      address:
        (settings.find((setting) => setting.key === "address")
          ?.value as string) || "",
      logo:
        (settings.find((setting) => setting.key === "logo")?.value as string) ||
        "",
      favicon:
        (settings.find((setting) => setting.key === "favicon")
          ?.value as string) || "",
      ogImage:
        (settings.find((setting) => setting.key === "ogImage")
          ?.value as string) || "",
    }
    return configuration
  }, [])

  const configuration = useMemo(
    () => settingProcessor(settingsResponse),
    [settingsResponse, settingProcessor]
  )

  return (
    <StoreSettingContext.Provider value={configuration}>
      {children}
    </StoreSettingContext.Provider>
  )
}

export const useStoreSetting = () => {
  const context = useContext(StoreSettingContext)
  if (!context) {
    throw new Error(
      "useStoreSetting must be used within a StoreSettingProvider"
    )
  }
  return context
}
