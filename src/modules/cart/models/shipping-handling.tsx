import { Anchor, Modal, Stack, Table } from "@mantine/core"
import type { FC } from "react"

interface ShippingHandlingProps {
  opened: boolean
  onClose: () => void
}

const ShippingHandling: FC<ShippingHandlingProps> = ({ opened, onClose }) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title='Shipping and Handling'
      size='xl'
      classNames={{
        header: "border-b",
        title: "text-center font-bold",
      }}
    >
      <Stack gap='md' className='p-sm py-3'>
        <p>
          Below are the shipping method options and costs. Please refer to your
          order and post-purchase notifications (email or mobile messages) for
          the most up-to-date information.
        </p>

        <Table
          border={1}
          className='[&_td]:border [&_th]:border [&_th]:p-left [&_th]:bg-secondary [&_td]:py-2 [&_td]:px-4  [&_th]:py-2 [&_th]:px-4'
        >
          <thead>
            <tr>
              <th>Shipping Method</th>
              <th>Costs</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Standard 1-3 Day Shipping (Beauty Insiders, No Minimum Purchase)
              </td>
              <td>FREE</td>
            </tr>
            <tr>
              <td>
                Standard 1-3 Day Shipping (Guest Checkout Orders $50 and Over)
              </td>
              <td>FREE</td>
            </tr>
            <tr>
              <td>Guarantee 2 Business Day</td>
              <td>$10.95</td>
            </tr>
            <tr>
              <td>Guarantee 1 Business Day</td>
              <td>$16.95</td>
            </tr>
            <tr>
              <td>USPS Priority</td>
              <td>$6.95</td>
            </tr>
            <tr>
              <td>Gift Cards</td>
              <td>FREE</td>
            </tr>
            <tr>
              <td>eGift Cards</td>
              <td>FREE</td>
            </tr>
          </tbody>
        </Table>

        <p>
          If your order contains a hazmat item, it will ship ground (2-8 days
          total delivery time).{" "}
          <Anchor href='#'>Learn More about Restricted Hazardous Items</Anchor>
        </p>

        <p className='font-semibold'>Hawaii & Alaska</p>
        <p>
          For shipments to Hawaii and Alaska, we offer USPS Priority standard
          shipping, as well as 2-day and 1-day shipping services. USPS Priority
          standard shipping is FREE for Beauty Insiders with no minimum purchase
          required and FREE for guest checkout orders over $50. For guest
          checkout orders under $50, the shipping cost is $6.95. We regret that
          we are unable to ship restricted items to Hawaii & Alaska.
        </p>

        <p className='font-semibold'>P.O. Box</p>
        <p>
          If you are shipping to a US PO box, we offer USPS Priority standard
          shipping. USPS Priority standard shipping is FREE for Beauty Insiders
          with no minimum purchase required and FREE for guest checkout orders
          over $50. For guest checkout orders under $50, shipping is $6.95. We
          regret that we are unable to offer expedited shipping to PO box
          addresses. If your shipment contains restricted items, you must use
          USPS Ground (Parcel Post) and may experience longer than our standard
          transit times. Orders to PO box addresses may be delivered on
          weekends.
        </p>

        <p className='font-semibold'>APO/FPO/DPO Military Addresses</p>
        <p>
          All shipments to APO, FPO, and DPO addresses are sent via USPS
          Priority. Due to military handling time, delivery to some destinations
          may take up to 21 days. For additional restrictions to APO, FPO, and
          DPO addresses (
          <Anchor href='#'>See Restricted Hazardous Items</Anchor>).
        </p>

        <p className='font-semibold'>International Shipping</p>
        <p>
          For delivery to Canada, please consult{" "}
          <Anchor href='https://www.sephora.ca'>
            Canadian shipping information on www.sephora.ca
          </Anchor>
          . For other destinations, please visit our{" "}
          <Anchor href='#'>International Shipping information</Anchor> page for
          details.
        </p>

        <p className='font-semibold'>Restricted Hazardous Items</p>
        <p>
          Certain items, including aerosols and alcohol-based products (e.g.,
          pressurized spray cans, nail polish remover, etc.) are restricted from
          air transport due to US Department of Transportation regulations and
          must be shipped by ground shipping only and will potentially take
          additional time to arrive. Please reference your estimated delivery
          date during checkout and post-purchase notifications for estimated
          delivery. We regret that we are not able to ship restricted items to
          Alaska, Hawaii, or Puerto Rico.
        </p>

        <p className='font-semibold'>Returns & Exchanges</p>
        <p>
          If you are not satisfied with an online purchase or gift, you may
          return it at any Sephora store or by mail. For more information, see{" "}
          <Anchor href='#'>Returns & Exchanges</Anchor>.
        </p>
      </Stack>
    </Modal>
  )
}

export default ShippingHandling
