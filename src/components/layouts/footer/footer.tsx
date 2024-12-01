import { cn } from "@/libs/cn"
import { whatsappUrl } from "@/libs/wa"
import { Divider } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import FooterAccordion from "../../common/footer-accordion"
import IconChat from "../../icons/icon-chat"
import FooterForm from "./footer-form"
import SocialLinks from "./social-links"

interface FooterProps {}

const Footer: FC<FooterProps> = () => {
  return (
    <div className='bg-white p-4 pb-14 md:pb-4 text-black'>
      <div className='container'>
        <div className='flex flex-col lg:flex-row mb-6 gap-6 lg:justify-between'>
          <Link href='/' className='flex items-center group gap-2'>
            <Image
              src='https://www.sephora.com/img/ufe/icons/find-store.svg'
              alt='find-store'
              width={25}
              height={25}
            />
            <div>
              <p className='font-medium text-xs group-hover:underline'>
                Visit our Store
              </p>
              {/* <p className='text-xs'>Choose your store</p> */}
            </div>
          </Link>
          <Link
            href={whatsappUrl("I need customer service support")}
            className='flex items-center group gap-2'
          >
            <IconChat className='css-13o7eu2' />
            <div>
              <p className='font-medium text-xs group-hover:underline'>
                Customer Service
              </p>
              <p className='text-xs'>Whatsapp</p>
            </div>
          </Link>
          <Link href='/' className='hidden lg:flex items-center group gap-2'>
            <Image
              src='https://www.sephora.com/img/ufe/icons/app.svg'
              alt='find-store'
              width={25}
              height={25}
            />
            <div>
              <p className='font-medium text-xs group-hover:underline'>
                Get the App
              </p>
              <p className='text-xs'>Download Now</p>
            </div>
          </Link>
          <Link href='/' className='flex items-center group gap-2'>
            <Image
              src='/icons/sms-ko.svg'
              alt='find-store'
              width={25}
              height={25}
            />
            <div>
              <p className='font-medium text-xs group-hover:underline'>
                Get Beauty Barn Text Alerts
              </p>
              <p className='text-xs'>Sign Up Now</p>
            </div>
          </Link>
          <Link href='/' className='flex items-center group gap-2'>
            <Image
              src='/icons/cc-outline-ko.svg'
              alt='find-store'
              width={25}
              height={25}
            />
            <div>
              <p className='font-medium text-xs group-hover:underline'>
                BeautyBarn Rewards Program
              </p>
              <p className='text-xs'>
                Get rewards on every purchase?{" "}
                <Link href='/' className='underline uppercase'>
                  Details
                </Link>
              </p>
            </div>
          </Link>
        </div>
        <Divider className='border-gray-600' />
        <div className='grid lg:grid-cols-4'>
          <FooterAccordion
            title='About Beauty Barn'
            links={[
              { title: "About Beauty Barn", href: "/" },
              { title: "Blog", href: "blog.beautybarn.in", target: "_blank" },
              { title: "BeautyBarn Values", href: "/" },
              { title: "Affiliates", href: "/" },
              { title: "BeautyBarn Consultation", href: "/" },
              { title: "Gift Cards", href: "/" },
              { title: "Report a Vulnerability", href: "/" },
            ]}
          />
          <FooterAccordion
            title='My Beauty Barn'
            links={[
              { title: "My BeautyBarn", href: "/" },
              { title: "BeautyBarn Rewards", href: "/" },
              { title: "Account Settings", href: "/" },
              { title: "Beauty Recommendations", href: "/" },
              { title: "Rewards Bazaar", href: "/" },
              { title: "Loves", href: "/" },
            ]}
          />
          <FooterAccordion
            title='Help'
            links={[
              { title: "Customer Services", href: "/" },
              { title: "Returns & Exchange", href: "/" },
              { title: "Shipping", href: "/" },
              { title: "BeautyBarn FAQ", href: "/" },
              { title: "Accessibility", href: "/" },
            ]}
          />
          <FooterForm />
        </div>

        <div className='border-b lg:hidden border-gray-600 pb-6'>
          <div className={cn("flex  justify-between pt-7 pb-3", {})}>
            <h3 className='text-sm text-primary font-semibold  '>
              Download the Beauty Barn App
            </h3>
          </div>
          <div className='flex gap-4'>
            <Link href='/'>
              <Image
                src='https://www.sephora.com/img/ufe/badge-app-store.svg'
                alt='app-store'
                width={120}
                height={100}
              />
            </Link>
            <Link href='/'>
              <Image
                src='https://www.sephora.com/img/ufe/badge-google-play.svg'
                alt='app-store'
                width={135}
                height={100}
              />
            </Link>
          </div>
        </div>

        <div className='flex items-center justify-between'>
          <div className=' flex flex-col gap-2 py-7 pb-10'>
            <p className='text-xs text-primary'>
              &copy; 2024 Beauty Barn India Inc. All rights reserved.
            </p>
            <div className='flex flex-wrap gap-3'>
              <Link
                href='/'
                className='hover:underline text-xs whitespace-nowrap'
              >
                Privacy Policy
              </Link>
              <Link
                href='/'
                className='hover:underline text-xs whitespace-nowrap'
              >
                Terms of Use
              </Link>
              <Link
                href='/'
                className='hover:underline text-xs whitespace-nowrap'
              >
                Accessibility
              </Link>
              <Link
                href='/'
                className='hover:underline text-xs whitespace-nowrap'
              >
                Sitemap
              </Link>
              <Link
                href='/'
                className='hover:underline flex-row  inline-flex items-center text-xs whitespace-nowrap'
              >
                Your Privacy Choices
                <Image
                  src='https://www.sephora.com/img/ufe/icons/opt-out.svg'
                  alt='opt-out'
                  width={25}
                  height={25}
                />
              </Link>
            </div>
            <div className='gap-3 flex text-xs'>
              <p>+91 6009437477</p>
              <p>+91 6909812516</p>
            </div>
          </div>
          <div className='hidden lg:block'>
            <SocialLinks />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
