"use client"

import { useState, useEffect, useRef, useCallback } from "react"

// SVG Icons as JSX
const PlayIconSVG = (
  <svg viewBox="0 0 24 24" fill="white">
    <path d="M8 5v14l11-7z" />
  </svg>
)
const SoundOnIconSVG = (
  <svg viewBox="0 0 24 24" fill="white">
    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
  </svg>
)
const SoundOffIconSVG = (
  <svg viewBox="0 0 24 24" fill="white">
    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L7 9.04 12 4z" />
  </svg>
)
const ShareIconSVG = (
  <svg fill="white" viewBox="0 0 24 24">
    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3z" />
  </svg>
)
const CartIconSVG = (
  <svg fill="white" viewBox="0 0 24 24">
    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
  </svg>
)

const CACHE_NAME = "bb-feeds-video-cache-v1"
const sessionId = Math.floor(Date.now() / 1000)

export default function Page() {
  const [videoSources, setVideoSources] = useState<string[]>([])
  const [isGloballyMuted, setIsGloballyMuted] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const videoContainerRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  const cacheVideoLinks = useCallback(async (urls: string[]) => {
    if (!("caches" in window)) {
      console.log("Cache API not supported. Skipping caching.")
      return
    }
    try {
      const cache = await caches.open(CACHE_NAME)
      console.log(`Checking ${urls.length} videos for caching...`)
      for (const url of urls) {
        try {
          const response = await cache.match(url)
          if (!response) {
            await cache.add(url)
            console.log(`Cached video: ${url}`)
          }
        } catch (err) {
          console.warn(`Failed to cache video: ${url}`, err)
        }
      }
      console.log("Video caching check complete.")
    } catch (err) {
      console.error("Failed to open cache:", err)
    }
  }, [])

  const handleShare = useCallback(async (url: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Check out this video!", url: window.location.href })
        console.log("Successfully shared")
      } catch (error) {
        console.error("Share failed:", error)
      }
    } else {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => {
          alert("Link copied to clipboard!")
        })
        .catch((err) => console.error("Failed to copy link:", err))
    }
  }, [])

  const handleAddToCart = useCallback((url: string) => {
    console.log(`Add to cart clicked for: ${url}`)
    alert("Item related to video added to cart (demo).")
  }, [])

  const loadMoreVideos = useCallback(async () => {
    if (isLoading) return
    setIsLoading(true)
    console.log("Fetching more videos...")
    try {
      const res = await fetch("https://bbfeeds.alterwork.in/api/get_feeds?sessionId=" + sessionId)
      if (!res.ok) throw new Error("Failed to fetch videos")
      const data = await res.json()
      const newVideoUrls = data.map(
        (item: { video_path: string }) => "https://bbfeeds.alterwork.in/obj" + item.video_path,
      )
      setVideoSources((prev) => {
        const updatedSources = [...prev, ...newVideoUrls]
        cacheVideoLinks(newVideoUrls) // Cache newly fetched videos
        return updatedSources
      })
      console.log("Finished loading. Total videos:", videoSources.length + newVideoUrls.length)
    } catch (err) {
      console.error("Error fetching videos:", err)
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, videoSources.length, cacheVideoLinks])

  const onIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        const slide = entry.target as HTMLDivElement
        const video = slide.querySelector("video")
        const pauseIcon = slide.querySelector(".icon-overlay")

        if (video && pauseIcon) {
          if (entry.isIntersecting) {
            video.muted = isGloballyMuted
            video.play().catch((e) => console.error("Autoplay failed", e))
            const currentIndex = Number.parseInt(slide.dataset.index || "0", 10)
            if (!isNaN(currentIndex)) {
              if (currentIndex >= videoSources.length - 2 && !isLoading) {
                loadMoreVideos()
              }
            }
          } else {
            video.pause()
            video.currentTime = 0
            pauseIcon.classList.remove("visible")
          }
        }
      })
    },
    [isGloballyMuted, videoSources.length, isLoading, loadMoreVideos],
  )

  useEffect(() => {
    const fetchInitialVideos = async () => {
      try {
        const res = await fetch(`https://bbfeeds.alterwork.in/api/get_feeds?sessionId=${sessionId}`)
        if (!res.ok) throw new Error("Failed to fetch initial video feeds")
        const data = await res.json()
        const newVideoUrls = data.map(
          (item: { video_path: string }) => "https://bbfeeds.alterwork.in/obj" + item.video_path,
        )
        setVideoSources(newVideoUrls)
        cacheVideoLinks(newVideoUrls)
        console.log("Initial videos loaded:", newVideoUrls.length)
      } catch (err) {
        console.error("Error initializing videos:", err)
      }
    }

    fetchInitialVideos()
  }, [cacheVideoLinks])

  useEffect(() => {
    if (videoContainerRef.current) {
      const observer = new IntersectionObserver(onIntersection, { threshold: 0.7 })
      observerRef.current = observer

      // Observe all current video slides
      videoSources.forEach((_, index) => {
        const slide = videoContainerRef.current?.querySelector(`[data-index="${index}"]`)
        if (slide) {
          observer.observe(slide)
        }
      })

      return () => {
        if (observerRef.current) {
          observerRef.current.disconnect()
        }
      }
    }
  }, [videoSources, onIntersection]) // Re-run when videoSources change to observe new elements

  const toggleGlobalMute = useCallback(() => {
    setIsGloballyMuted((prev) => {
      const newState = !prev
      videoContainerRef.current?.querySelectorAll("video").forEach((v) => {
        v.muted = newState
      })
      return newState
    })
  }, [])

  const handleKeyPress = useCallback(
    (e: KeyboardEvent) => {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
      e.preventDefault()
      if (videoContainerRef.current) {
        const clientHeight = videoContainerRef.current.clientHeight
        const currentIndex = Math.round(videoContainerRef.current.scrollTop / clientHeight)
        const targetIndex =
          e.key === "ArrowDown" ? Math.min(currentIndex + 1, videoSources.length - 1) : Math.max(currentIndex - 1, 0)

        if (targetIndex !== currentIndex) {
          const targetSlide = videoContainerRef.current.children[targetIndex] as HTMLDivElement
          if (targetSlide) {
            targetSlide.scrollIntoView({ behavior: "smooth" })
          }
        }
      }
    },
    [videoSources.length],
  )

  useEffect(() => {
    document.addEventListener("keydown", handleKeyPress)
    return () => {
      document.removeEventListener("keydown", handleKeyPress)
    }
  }, [handleKeyPress])

  return (
    <>
      <div id="video-container" ref={videoContainerRef}>
        {videoSources.map((url, index) => (
          <div key={index} className="video-slide" data-index={index}>
            <div className="video-wrapper">
              <video
                loop
                playsInline
                src={url}
                muted={isGloballyMuted} // Initial mute state
                onClick={(e) => {
                  const video = e.currentTarget
                  const pauseIcon = video.nextElementSibling as HTMLDivElement // Assuming pauseIcon is next sibling
                  if (video.paused) {
                    video.play()
                    pauseIcon?.classList.remove("visible")
                  } else {
                    video.pause()
                    pauseIcon?.classList.add("visible")
                  }
                }}
              />
              <div className="icon-overlay">{PlayIconSVG}</div>
              <div className="action-buttons">
                <div
                  className="action-button"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleShare(url)
                  }}
                >
                  {ShareIconSVG}
                </div>
                <div
                  className="action-button"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleAddToCart(url)
                  }}
                >
                  {CartIconSVG}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div id="mute-button" className="mute-toggle-button" onClick={toggleGlobalMute}>
        {isGloballyMuted ? SoundOffIconSVG : SoundOnIconSVG}
      </div>
    </>
  )
}
