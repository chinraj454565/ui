"use client"
import { useEffect, useRef } from "react"

const ShadowDOMComponent = ({ htmlContent }: { htmlContent: string }) => {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (hostRef.current) {
      if (!hostRef.current.shadowRoot) {
        const shadow = hostRef.current.attachShadow({ mode: "open" })

        const contentContainer = document.createElement("div")
        contentContainer.innerHTML = htmlContent

        shadow.appendChild(contentContainer)
      }
    }

    return () => {
      if (hostRef.current?.shadowRoot) {
        hostRef.current.shadowRoot.innerHTML = ""
      }
    }
  }, [htmlContent])

  return <div ref={hostRef} className='shadow-host'></div>
}

export default ShadowDOMComponent
