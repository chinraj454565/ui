"use client"
import { useEffect, useRef } from "react"

const ShadowDOMComponent = ({
  htmlContent,
  type,
}: {
  htmlContent: string
  type?: "html" | "markdown"
}) => {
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

    // if (type === "html") {
    //   const link = document.createElement("link")
    //   link.rel = "stylesheet"
    //   link.href =
    //     "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
    //   link.integrity =
    //     "sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
    //   link.crossOrigin = "anonymous"
    //   link.referrerPolicy = "no-referrer"
    //   shadow.appendChild(link)
    // }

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
  }, [htmlContent, type])

  return <div ref={hostRef} className='shadow-host'></div>
}

export default ShadowDOMComponent
