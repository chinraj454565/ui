import { Textarea } from "@mantine/core"
import { useCallback, useState } from "react"
import { useCheckoutStore } from "../store/use-checkout-store"

export const OrderNote = () => {
  const { orderNote, setOrderNote } = useCheckoutStore()
  const [note, setNote] = useState(orderNote || "")

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value.slice(0, 500)
      setNote(value)
      setOrderNote(value)
    },
    [setOrderNote]
  )

  return (
    <div className='space-y-2'>
      <Textarea
        value={note}
        label='Order Note'
        onChange={handleChange}
        placeholder='Add any special instructions for your order...'
        maxLength={500}
      />
      <p className='text-xs text-gray-500'>
        {500 - (note?.length || 0)} characters remaining
      </p>
    </div>
  )
}
