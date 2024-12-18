"use client"
import { useEffect, useRef } from "react"

const ShadowDOMComponent = ({ htmlContent }: { htmlContent: string }) => {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (host) {
      if (!host.shadowRoot) {
        const shadow = host.attachShadow({ mode: "open" })
        const contentContainer = document.createElement("div")
        contentContainer.innerHTML = htmlContent
        shadow.appendChild(contentContainer)
      }
    }

    return () => {
      if (host?.shadowRoot) {
        host.shadowRoot.innerHTML = ""
      }
    }
  }, [htmlContent])

  return <div ref={hostRef} className='shadow-host'></div>
}

export default ShadowDOMComponent
