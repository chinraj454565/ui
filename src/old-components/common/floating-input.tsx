import { Input } from "@mantine/core"

import type { FC, ReactNode } from "react"

interface FloatingInputProps {
  renderInput: (props: any) => ReactNode
  label: string
  placeholder?: string
  withAsterisk?: boolean
}

const FloatingInput: FC<FloatingInputProps> = ({
  renderInput,
  label,
  placeholder,
  withAsterisk,
}) => {
  return (
    <Input.Wrapper
      label={label + (withAsterisk ? " *" : "")}
      labelProps={{ className: "!px-3 !text-xs" }}
      errorProps={{ className: "!px-3 !text-xs"}}
      className='border rounded focus-within:border-primary'
    >
      {renderInput({
        placeholder,
        classNames: {
          input: "!border-none py-0 pb-0.5 !h-6 !min-h-full",
          errorProps: "!px-3 !text-xs"
        },
      })}
    </Input.Wrapper>
  )
}

export default FloatingInput
