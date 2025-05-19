"use client"

import { Button, Stack, Text, Group, Switch, NumberInput, Divider } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { useState } from "react"
import ResponsiveModal from "./responsive-modal"

export default function ResponsiveModalAdvancedDemo() {
  const [opened, { open, close }] = useDisclosure(false)
  
  // Customization options
  const [showMobileHandle, setShowMobileHandle] = useState(true)
  const [mobileMaxHeight, setMobileMaxHeight] = useState(80)
  const [showHeader, setShowHeader] = useState(true)
  const [customStyles, setCustomStyles] = useState(false)
  
  // Generate a lot of content to demonstrate scrolling
  const loremIpsum = Array(10).fill(
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor. Suspendisse dictum feugiat nisl ut dapibus. Mauris iaculis porttitor posuere. Praesent id metus massa, ut blandit odio."
  )
  
  return (
    <div>
      <Stack gap="md">
        <Text fw={600} size="lg">Responsive Modal Configuration</Text>
        
        <Group>
          <Switch 
            label="Show mobile handle/bar" 
            checked={showMobileHandle} 
            onChange={(e) => setShowMobileHandle(e.currentTarget.checked)} 
          />
          
          <Switch 
            label="Show header with title" 
            checked={showHeader} 
            onChange={(e) => setShowHeader(e.currentTarget.checked)} 
          />
          
          <Switch 
            label="Use custom styles" 
            checked={customStyles} 
            onChange={(e) => setCustomStyles(e.currentTarget.checked)} 
          />
        </Group>
        
        <NumberInput
          label="Mobile max height (% of viewport)"
          value={mobileMaxHeight}
          onChange={(val) => setMobileMaxHeight(Number(val))}
          min={30}
          max={95}
          step={5}
          w={200}
        />
        
        <Button onClick={open} color="primary">Open Customized Modal</Button>
      </Stack>
      
      <ResponsiveModal
        opened={opened}
        onClose={close}
        title={showHeader ? "Customizable Responsive Modal" : undefined}
        showMobileHandle={showMobileHandle}
        mobileMaxHeight={mobileMaxHeight}
        classNames={
          customStyles
            ? {
                overlay: "bg-primary/20",
                content: "border-2 border-primary",
                header: "bg-primary/10",
                title: "text-primary font-bold",
                mobileHandle: "bg-primary w-20",
                body: "bg-gray-50"
              }
            : undefined
        }
        size="lg"
      >
        <Stack gap="md">
          <Text fw={600} size="lg">Current Configuration:</Text>
          
          <div className="bg-gray-100 p-3 rounded">
            <ul className="list-disc pl-5">
              <li>Mobile handle: {showMobileHandle ? "Visible" : "Hidden"}</li>
              <li>Header with title: {showHeader ? "Visible" : "Hidden"}</li>
              <li>Mobile max height: {mobileMaxHeight}% of viewport</li>
              <li>Custom styles: {customStyles ? "Applied" : "Not applied"}</li>
            </ul>
          </div>
          
          <Divider label="Scrollable Content Demo" labelPosition="center" />
          
          <div>
            {loremIpsum.map((text, index) => (
              <Text key={index} className="mb-4">{text}</Text>
            ))}
          </div>
          
          <Divider />
          
          <Group justify="center">
            <Button onClick={close} variant="outline">Cancel</Button>
            <Button onClick={close} color="primary">Confirm</Button>
          </Group>
        </Stack>
      </ResponsiveModal>
    </div>
  )
}
