"use client"

import { useState, useEffect } from "react"
import { PageClient } from "@/api/clients/PageKyClient"
import ShadowDOMComponent from "@/modules/common/components/shadow-component"

export default function PagePopup({
  handle,
  onClose,
}: {
  handle: string
  onClose: () => void
}) {
  const [htmlContent, setHtmlContent] = useState<string | null>(null)

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50'>
      <div className='bg-white max-w-3xl w-full p-6 rounded-lg shadow-lg relative'>
        <button
          className='absolute top-2 right-2 text-gray-500 hover:text-black'
          onClick={onClose}
        >
          ×
        </button>
        {htmlContent ? (
          <div className='prose max-w-none'>
            <ShadowDOMComponent htmlContent={htmlContent} />
          </div>
        ) : (
          <div>Loading...</div>
        )}
      </div>
    </div>
  )
}
