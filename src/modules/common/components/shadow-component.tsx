"use client"
import { useEffect, useRef } from "react"

const ShadowDOMComponent = ({ htmlContent }: { htmlContent: string }) => {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let shadow = host.shadowRoot
    if (!shadow) {
      shadow = host.attachShadow({ mode: "open" })
    }

    // Clear previous content
    shadow.innerHTML = ""

    // Inject scoped styles
    const style = document.createElement("style")
    style.textContent = `
      * {
        box-sizing: border-box;
      }
      img {
        max-width: 100%;
        padding: 20px 0 20px 0;

      }
    `
    shadow.appendChild(style)

    // Inject content
    const contentContainer = document.createElement("div")
    contentContainer.innerHTML = htmlContent
    shadow.appendChild(contentContainer)

    return () => {
      shadow.innerHTML = ""
    }
  }, [htmlContent])

  return <div ref={hostRef} className='shadow-host'></div>
}

export default ShadowDOMComponent
