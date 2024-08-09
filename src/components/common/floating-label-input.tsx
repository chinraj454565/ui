"use client"
import { cn } from "@/libs/cn"
import { InputHTMLAttributes, ReactNode, useId, type FC } from "react"

interface FloatingLabelInputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  placeholder: string
  containerClassName?: string
  rightSection?: ReactNode
}

const FloatingLabelInput: FC<FloatingLabelInputProps> = ({
  label,
  placeholder,
  containerClassName,
  rightSection,
  ...props
}) => {
  const id = useId()
  return (
    <div className={cn("relative", containerClassName)}>
      <div className='relative'>
        <input
          type='text'
          placeholder={placeholder}
          id={id}
          className='peer h-11 w-full rounded-md border border-gray-300 px-3 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-primary focus:outline-none'
          {...props}
        />
        {rightSection && (
          <div className='absolute right-3 top-1/2 -translate-y-1/2'>
            {rightSection}
          </div>
        )}
      </div>
      <label
        htmlFor={id}
        className='absolute hover:cursor-text left-3 top-1 text-xs text-gray-600 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-gray-600'
      >
        {label}
      </label>
    </div>
  )
}

export default FloatingLabelInput
