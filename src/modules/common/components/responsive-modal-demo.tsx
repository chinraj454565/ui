"use client"

import { Button, Stack, Text } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import ResponsiveModal from "./responsive-modal"

export default function ResponsiveModalDemo() {
  const [opened, { open, close }] = useDisclosure(false)
  
  return (
    <div>
      <Button onClick={open}>Open Responsive Modal</Button>
      
      <ResponsiveModal
        opened={opened}
        onClose={close}
        title="Responsive Modal Example"
      >
        <Stack gap="md">
          <Text>
            This is a responsive modal that behaves differently on mobile and desktop:
          </Text>
          
          <ul className="list-disc pl-5">
            <li>On desktop: Standard centered modal</li>
            <li>On mobile: Slides up from the bottom</li>
          </ul>
          
          <Text>
            Try resizing your browser window to see how it adapts to different screen sizes.
            On mobile, you can swipe down to dismiss the modal.
          </Text>
          
          <div className="py-4">
            <Text fw={600}>Features:</Text>
            <ul className="list-disc pl-5">
              <li>Fully accessible (keyboard navigation, screen readers)</li>
              <li>Touch gesture support for dismissal</li>
              <li>Proper focus management</li>
              <li>Customizable appearance</li>
              <li>Smooth animations</li>
            </ul>
          </div>
          
          <Button onClick={close} fullWidth>Close Modal</Button>
        </Stack>
      </ResponsiveModal>
    </div>
  )
}
