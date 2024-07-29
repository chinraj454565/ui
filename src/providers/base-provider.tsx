import { MantineProvider } from "@mantine/core"
import type { FC, ReactNode } from "react"

interface BaseProviderProps {
  children: ReactNode
}

const BaseProvider: FC<BaseProviderProps> = ({ children }) => {
  return <MantineProvider>{children}</MantineProvider>
}

export default BaseProvider
