import { cn } from "@/libs/cn"
import { Button, TextInput } from "@mantine/core"
import type { FC } from "react"
import SocialLinks from "./social-links"

interface FooterFormProps {}

const FooterForm: FC<FooterFormProps> = () => {
  return (
    <div className='border-b border-gray-600'>
      <div className={cn("flex  justify-between py-7", {})}>
        <h3 className='text-2xl font-serif text-primary  '>
          We Belong to <br />
          Something Beautiful
        </h3>
      </div>
      {/* <form action='' className='mt-auto'>
        <label className=' font-semibold text-sm mb-4'>
          Sign up for Beauty Barn text updates
        </label>
        <div className='max-w-xs gap-3 flex mt-4'>
          <TextInput
            type='text'
            className='flex-1'
            placeholder='Mobile Phone Number'
          />
          <Button color='pink' radius='xl' variant='outline'>
            Sign Up
          </Button>
        </div>
      </form> */}
      <form action='' className='mt-10'>
        <label className=' font-semibold text-sm mb-4'>
          Sign up for Beauty Barn Emails
        </label>
        <div className='max-w-xs gap-3 flex mt-4'>
          <TextInput
            type='text'
            className='flex-1'
            placeholder='Email Address'
          />
          <Button color='pink' radius='xl' variant='outline'>
            Sign Up
          </Button>
        </div>
      </form>
      <div className='flex lg:hidden'>
        <SocialLinks />
      </div>
    </div>
  )
}

export default FooterForm
