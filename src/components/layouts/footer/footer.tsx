import { cn } from "@/libs/cn"
import { whatsappUrl } from "@/libs/wa"
import { Divider } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { LiaRupeeSignSolid } from "react-icons/lia"
import FooterAccordion from "../../common/footer-accordion"
import IconChat from "../../icons/icon-chat"
import FooterForm from "./footer-form"
import SocialLinks from "./social-links"

interface FooterProps {}

const Footer: FC<FooterProps> = () => {
  return (
    <div className='bg-gray-900 p-4 pb-14 md:pb-4 text-white'>
      <div className='container'>
        <div className='flex flex-col lg:flex-row mb-6 gap-6 lg:justify-between'>
          <Link
            href='https://maps.app.goo.gl/z5TWsY3EN1ELGPg5A'
            target='_blank'
            className='flex items-center group gap-2'
          >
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
          {/* <Link href='/' className='hidden lg:flex items-center group gap-2'>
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
          </Link> */}
          {/* <Link href='/' className='flex items-center group gap-2'>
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
          </Link> */}
          <Link href='/reward-points' className='flex items-center group gap-2'>
            {/* <Image
              src='/icons/cc-outline-ko.svg'
              alt='find-store'
              width={25}
              height={25}
            /> */}
            <LiaRupeeSignSolid className='text-lg' />
            <div>
              <p className='font-medium text-xs group-hover:underline'>
                Beauty Barn Rewards Program
              </p>
              <p className='text-xs'>
                Get rewards on every purchase?{" "}
                <Link href='/reward-points' className='underline uppercase'>
                  Details
                </Link>
              </p>
            </div>
          </Link>
        </div>
        <Divider className='border-gray-400' />
        <div className='grid lg:grid-cols-4'>
          <FooterAccordion
            title='About Beauty Barn'
            links={[
              { title: "About Beauty Barn", href: "https://beta.beautybarn.in/aboutus" },
              {
                title: "Blog",
                href: "https://blog.beautybarn.in/",
                target: "_blank",
              },
              { title: "Beauty Barn Values", href: "https://beta.beautybarn.in/values" },
              { title: "Affiliates", href: "/affiliate" },
              {
                title: "Beauty Barn Consultation",
                href: "https://beta.beautybarn.in/consult",
              },
              { title: "Gift Cards", href: "/gift-cards" },
              {
                title: "Report a Vulnerability",
                href: "/report-a-vulnerability",
              },
            ]}
          />
          <FooterAccordion
            title='My Beauty Barn'
            links={[
              { title: "My Beauty Barn", href: "/account/info" },
              { title: "Beauty Barn Rewards", href: "https://beta.beautybarn.in/rewards-bazaar" },
              { title: "Account Settings", href: "/account/info" },
              {
                title: "Beauty Recommendations",
                href: "/beauty-recommendation",
              },
              { title: "Rewards Bazaar", href: "/rewards" },
              { title: "Loves", href: "/loves" },
            ]}
          />
          <FooterAccordion
            title='Help'
            links={[
              { title: "Customer Services", href: "/customer-service" },
              { title: "Returns & Exchange", href: "/return-and-exchange" },
              { title: "Shipping", href: "/shipping" },
              { title: "Beauty Barn FAQ", href: "/faq" },
              { title: "Accessibility", href: "/accessibility" },
            ]}
          />
          <FooterForm />
        </div>

        <div className='border-b lg:hidden border-gray-400 pb-6'>
          <div className={cn("flex justify-between pt-7 pb-3", {})}>
            <h3 className='text-sm text-primary font-semibold'>
              Download the Beauty Barn App
            </h3>
          </div>
          <div className='flex gap-4'>
            <Link
              target='_blank'
              href='https://apps.apple.com/in/app/beauty-barn-korean-skincare/id1598317441'
            >
              <Image
                src='https://www.sephora.com/img/ufe/badge-app-store.svg'
                alt='app-store'
                width={120}
                height={100}
              />
            </Link>
            <Link
              href='https://play.google.com/store/apps/details?id=com.beautybarn.mobile&hl=en'
              target='_blank'
            >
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
          <div className='flex flex-col gap-2 py-7 pb-10'>
            <p className='text-xs text-gray-300'>
              &copy; {new Date().getFullYear()} Beauty Barn India Inc. All
              rights reserved.
            </p>

            <div className='flex flex-wrap gap-3'>
              <Link
                href='/privacy-policy'
                className='hover:underline text-xs whitespace-nowrap text-gray-300'
              >
                Privacy Policy
              </Link>
              <Link
                href='/terms-and-conditions'
                className='hover:underline text-xs whitespace-nowrap text-gray-300'
              >
                Terms of Use
              </Link>
              <Link
                href='/accessibility'
                className='hover:underline text-xs whitespace-nowrap text-gray-300'
              >
                Accessibility
              </Link>
              {/* <Link
                href='/'
                className='hover:underline text-xs whitespace-nowrap'
              >
                Sitemap
              </Link> */}
              <Link
                href='/privacy-choices'
                className='hover:underline flex-row inline-flex items-center text-xs whitespace-nowrap text-gray-300'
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
            <div className='gap-3 flex text-xs text-gray-300'>
            <a href='tel:+916009437477' className='hover:underline'>+91 6009437477</a>
            <a href='tel:+916909812516' className='hover:underline'>+91 6909812516</a>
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
