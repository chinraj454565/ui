import { Input } from "@mantine/core"

import type { FC, ReactNode } from "react"

interface FloatingInputProps {
  renderInput: (props: any) => ReactNode
  label: string
  placeholder?: string
}

const FloatingInput: FC<FloatingInputProps> = ({
  renderInput,
  label,
  placeholder,
}) => {
  return (
    <Input.Wrapper
      label={label}
      labelProps={{ className: "!px-3 !text-xs" }}
      className='border rounded focus-within:border-primary'
    >
      {renderInput({
        placeholder,
        classNames: {
          input: "!border-none py-0 pb-0.5 !h-6 !min-h-full",
        },
      })}
    </Input.Wrapper>
  )
}

export default FloatingInput
