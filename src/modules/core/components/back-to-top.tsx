import { Button } from "@mantine/core"
import { FC, useEffect, useState } from "react"

interface BackToTopProps {
  threshold?: number
}

const BackToTop: FC<BackToTopProps> = ({ threshold = 800 }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > threshold) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)

    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [threshold])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <>
      {isVisible && (
        <Button
          onClick={scrollToTop}
          variant='light'
          size='xs'
          radius='xl'
          className='fixed hover:bg-primary/50  z-[10] top-10 left-0 right-0 mx-auto w-fit'
          aria-label='Back to top'
        >
          Back To Top
        </Button>
      )}
    </>
  )
}

export default BackToTop
