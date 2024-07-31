import { cn } from "@/libs/cn"
import { Divider } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import FooterAccordion from "../common/footer-accordion"
import IconChat from "../icons/icon-chat"
import FooterForm from "../other/footer-form"
import SocialLinks from "../other/social-links"

interface FooterProps {}

const Footer: FC<FooterProps> = () => {
  return (
    <div className='bg-white p-4 text-black'>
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
                Find a Store
              </p>
              <p className='text-xs'>Choose your store</p>
            </div>
          </Link>
          <Link href='/' className='flex items-center group gap-2'>
            <IconChat className='css-13o7eu2' />
            <div>
              <p className='font-medium text-xs group-hover:underline'>
                Customer Service
              </p>
              <p className='text-xs'>Chat is unavailable</p>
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
              src='https://www.sephora.com/img/ufe/icons/sms-ko.svg'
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
              src='https://www.sephora.com/img/ufe/icons/cc-outline-ko.svg'
              alt='find-store'
              width={25}
              height={25}
            />
            <div>
              <p className='font-medium text-xs group-hover:underline'>
                Beauty Barn Credit Card Program
              </p>
              <p className='text-xs'>
                Want 25% off your Beauty Barn purchase?{" "}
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
              { title: "Newsroom", href: "/" },
              { title: "Careers", href: "/" },
              { title: "Beauty Barn Values", href: "/" },
              { title: "Supply Chain Transparency", href: "/" },
              { title: "Affiliates", href: "/" },
              { title: "Beauty Barn Events", href: "/" },
              { title: "Gift Cards", href: "/" },
              { title: "Beauty Barn Global Sites", href: "/" },
              { title: "Diversity, Equity & Inclusion", href: "/" },
              { title: "Beauty Barn Accelerate", href: "/" },
              { title: "Beauty (Re)Purposed", href: "/" },
              { title: "Report a Vulnerability", href: "/" },
            ]}
          />
          <FooterAccordion
            title='My Beauty Barn'
            links={[
              { title: "Beauty Insider", href: "/" },
              { title: "Beauty Barn Credit Card", href: "/" },
              { title: "Community Profile", href: "/" },
              { title: "Order Status", href: "/" },
              { title: "Purchase History", href: "/" },
              { title: "Account Settings", href: "/" },
              { title: "Beauty Advisor Recommendations", href: "/" },
              { title: "Auto-Replenishment", href: "/" },
              { title: "Beauty Offers", href: "/" },
              { title: "Buying Guides", href: "/" },
              { title: "Rewards Bazaar", href: "/" },
              { title: "Loves", href: "/" },
              { title: "Book a Reservation", href: "/" },
            ]}
          />
          <FooterAccordion
            title='Help'
            links={[
              { title: "Customer Service", href: "/" },
              { title: "Returns & Exchanges", href: "/" },
              { title: "Delivery and Pickup Options", href: "/" },
              { title: "Shipping", href: "/" },
              { title: "Billing", href: "/" },
              { title: "International Shipments", href: "/" },
              { title: "Beauty Services FAQ", href: "/" },
              { title: "Beauty Barn at Kohl's", href: "/" },
              { title: "Store Locations", href: "/" },
              { title: "Online Ordering", href: "/" },
              { title: "Flexible Payments", href: "/" },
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
              &copy; 2024 Beauty Barn USA Inc. All rights reserved.
            </p>
            <div className='gap-3'>
              <Link href='/' className='hover:underline text-xs'>
                Privacy Policy
              </Link>
              <Link href='/' className='hover:underline text-xs'>
                Terms of Use
              </Link>
              <Link href='/' className='hover:underline text-xs ml-3'>
                Accessibility
              </Link>
              <Link href='/' className='hover:underline text-xs ml-3'>
                Sitemap
              </Link>
              <Link
                href='/'
                className='hover:underline inline-flex items-center text-xs ml-3'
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
              <p>1-877-737-4672 </p>
              <p>TTY: 1-888-866-9845</p>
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
