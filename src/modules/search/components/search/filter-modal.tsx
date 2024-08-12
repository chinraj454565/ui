"use client"
import {
  Accordion,
  Anchor,
  Button,
  Checkbox,
  ColorSwatch,
  Modal,
  NumberInput,
  Radio,
  Rating,
  TextInput,
} from "@mantine/core"
import type { FC } from "react"
import { LuDollarSign, LuSearch } from "react-icons/lu"

interface FilterModalProps {
  opened: boolean
  onClose: () => void
}

const FilterModal: FC<FilterModalProps> = ({ opened, onClose }) => {
  return (
    <form>
      <Modal
        title='Filter & Sort'
        size='xl'
        opened={opened}
        classNames={{
          title:
            "text-center font-bold text-sm left-1/2 absolute -translate-x-1/2 justify-self-center",
          header: "border-b",
          body: "px-0 relative",
        }}
        onClose={onClose}
      >
        <div className='px-2'>
          <Accordion multiple defaultValue={["delivery"]}>
            <Accordion.Item value='delivery'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Pickup & Delivery
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Pickup' color='primary' />
                  <Checkbox label='Delivery' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value='color'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Color Family
              </Accordion.Control>
              <Accordion.Panel>
                <TextInput
                  color='primary'
                  radius='xl'
                  leftSection={<LuSearch />}
                  placeholder='Search color family'
                />
                <div className='grid mt-4 gap-3'>
                  <div className='flex items-center gap-3'>
                    <ColorSwatch color='#DB7093' />
                    <p className='text-sm'>Pink (59)</p>
                  </div>
                  <div className='flex items-center gap-3'>
                    <ColorSwatch color='#FF7F50' />
                    <p className='text-sm'>Coral (35)</p>
                  </div>
                  <div className='flex items-center gap-3'>
                    <ColorSwatch color='#FF0000' />
                    <p className='text-sm'>Red (21)</p>
                  </div>
                  <div className='flex items-center gap-3'>
                    <ColorSwatch color='#FFE4B5' />
                    <p className='text-sm'>Nude (20)</p>
                  </div>
                  <div className='flex items-center gap-3'>
                    <ColorSwatch color='#800080' />
                    <p className='text-sm'>Purple (11)</p>
                  </div>
                  <div className='flex items-center gap-3'>
                    <ColorSwatch color='#FFA500' />
                    <p className='text-sm'>Orange (8)</p>
                  </div>
                  <div className='flex items-center gap-3'>
                    <ColorSwatch color='#8E4585' />
                    <p className='text-sm'>Berry (35)</p>
                  </div>
                  <div className='flex items-center gap-3'>
                    <ColorSwatch color='#A52A2A' />
                    <p className='text-sm'>Brown (7)</p>
                  </div>
                  <div className='flex items-center gap-3'>
                    <ColorSwatch color='#F5DEB3' />
                    <p className='text-sm'>Universal (3)</p>
                  </div>
                  <div className='flex items-center gap-3'>
                    <ColorSwatch
                      color='#FFFFFF'
                      style={{
                        background:
                          "conic-gradient(red, orange, yellow, green, blue, indigo, violet, red)",
                      }}
                    />
                    <p className='text-sm'>Multi (3)</p>
                  </div>
                </div>
              </Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value='rating'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Rating
              </Accordion.Control>
              <Accordion.Panel>
                <Radio.Group>
                  <div className='grid gap-3'>
                    <Radio
                      value='4'
                      label={
                        <div className='flex items-center gap-1'>
                          <Rating
                            readOnly
                            value={4}
                            size='xs'
                            color='primary'
                          />
                          <p className='text-sm whitespace-nowrap'>
                            4 & up (100)
                          </p>
                        </div>
                      }
                    />
                    <Radio
                      value='3'
                      label={
                        <div className='flex items-center gap-1'>
                          <Rating
                            readOnly
                            value={3}
                            size='xs'
                            color='primary'
                          />
                          <p className='text-sm whitespace-nowrap'>
                            3 & up (100)
                          </p>
                        </div>
                      }
                    />
                    <Radio
                      value='2'
                      label={
                        <div className='flex items-center gap-1'>
                          <Rating
                            readOnly
                            value={2}
                            size='xs'
                            color='primary'
                          />
                          <p className='text-sm whitespace-nowrap'>
                            2 & up (100)
                          </p>
                        </div>
                      }
                    />
                    <Radio
                      value='1'
                      label={
                        <div className='flex items-center gap-1'>
                          <Rating
                            readOnly
                            value={1}
                            size='xs'
                            color='primary'
                          />
                          <p className='text-sm whitespace-nowrap'>
                            1 & up (100)
                          </p>
                        </div>
                      }
                    />
                  </div>
                </Radio.Group>
              </Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value='brand'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Brand
              </Accordion.Control>
              <Accordion.Panel>
                <TextInput
                  color='primary'
                  radius='xl'
                  leftSection={<LuSearch />}
                  placeholder='Search brand'
                />
                <div className='flex flex-col gap-2 mt-4'>
                  <Checkbox
                    label='Rare Beauty by Selena Gomez (4)'
                    color='primary'
                  />
                  <Checkbox label='PATRICK TA (1)' color='primary' />
                  <Checkbox label='Saie (2)' color='primary' />
                  <Checkbox label='MILK MAKEUP (3)' color='primary' />
                  <Checkbox label='Benefit Cosmetics (10)' color='primary' />
                  <Checkbox label='MAKEUP BY MARIO (3)' color='primary' />
                  <Checkbox label='Tower 28 Beauty (1)' color='primary' />
                  <Checkbox label='NARS (6)' color='primary' />
                  <Checkbox label='MERIT (1)' color='primary' />
                  <Checkbox label='Dior (3)' color='primary' />
                </div>
                <button className='text-sm text-blue-600 mt-2'>
                  Show more
                </button>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='concerns'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Concerns
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Puffiness (1)' color='primary' />
                  <Checkbox
                    label='Loss of firmness / Elasticity (1)'
                    color='primary'
                  />
                  <Checkbox label='Fine lines / Wrinkles (1)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='finish'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Finish
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Radiant (46)' color='primary' />
                  <Checkbox label='Matte (24)' color='primary' />
                  <Checkbox label='Natural (38)' color='primary' />
                  <Checkbox label='Shimmer (17)' color='primary' />
                  <Checkbox label='Satin (8)' color='primary' />
                  <Checkbox label='High Shine (4)' color='primary' />
                  <Checkbox label='Metallic (1)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='formulation'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Formulation
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Liquid (15)' color='primary' />
                  <Checkbox label='Cream (28)' color='primary' />
                  <Checkbox label='Pressed powder (18)' color='primary' />
                  <Checkbox label='Stick (14)' color='primary' />
                  <Checkbox label='Loose powder (1)' color='primary' />
                  <Checkbox label='Gel (2)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='ingredient-preferences'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Ingredient Preferences
              </Accordion.Control>
              <Accordion.Panel>
                <TextInput
                  color='primary'
                  radius='xl'
                  leftSection={<LuSearch />}
                  placeholder='Search Ingredient'
                />
                <div className='flex flex-col gap-2 mt-4'>
                  <Checkbox label='Vegan (84)' color='primary' />
                  <Checkbox label='Paraben-free (78)' color='primary' />
                  <Checkbox label='Cruelty-Free (53)' color='primary' />
                  <Checkbox label='Sulfate-free (60)' color='primary' />
                  <Checkbox label='Fragrance Free (46)' color='primary' />
                  <Checkbox label='Clean at Beauty Barn (41)' color='primary' />
                  <Checkbox label='Silicone Free (25)' color='primary' />
                  <Checkbox label='Oil-free (14)' color='primary' />
                  <Checkbox label='Alcohol Free (16)' color='primary' />
                  <Checkbox label='Hyaluronic Acid (13)' color='primary' />
                </div>
                <button className='text-sm text-blue-600 mt-2'>
                  Show more
                </button>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='new'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                New
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='New (19)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='sale'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Sale
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Sale (6)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='shopping-preferences'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Shopping Preferences
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Only at Beauty Barn (33)' color='primary' />
                  <Checkbox label='Best of Allure (10)' color='primary' />
                  <Checkbox label='Planet Aware (5)' color='primary' />
                  <Checkbox label='Luxury Makeup (10)' color='primary' />
                  <Checkbox label='Black-Owned Brands (14)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='size'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Size
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Mini (19)' color='primary' />
                  <Checkbox label='Refill (2)' color='primary' />
                  <Checkbox label='Value (3)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='benefits'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Benefits
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Long-wearing (17)' color='primary' />
                  <Checkbox label='Hydrating (15)' color='primary' />
                  <Checkbox label='Transfer-resistant (2)' color='primary' />
                  <Checkbox label='Transfer-proof (2)' color='primary' />
                  <Checkbox label='Waterproof (1)' color='primary' />
                  <Checkbox label='Moisturizing (1)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='skin-type'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Skin Type
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Normal (43)' color='primary' />
                  <Checkbox label='Dry (40)' color='primary' />
                  <Checkbox label='Oily (38)' color='primary' />
                  <Checkbox label='Combination (38)' color='primary' />
                  <Checkbox label='Sensitive (4)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='coverage'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Coverage
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Medium (16)' color='primary' />
                  <Checkbox label='Light (13)' color='primary' />
                  <Checkbox label='Sheer (4)' color='primary' />
                  <Checkbox label='Buildable (2)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='age-range'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Age Range
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='20s (3)' color='primary' />
                  <Checkbox label='30s (3)' color='primary' />
                  <Checkbox label='40s (3)' color='primary' />
                  <Checkbox label='50+ (3)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='bristle-type'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Bristle Type
              </Accordion.Control>
              <Accordion.Panel>
                <div className='flex flex-col gap-2'>
                  <Checkbox label='Synthetic (1)' color='primary' />
                </div>
              </Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value='price-range'>
              <Accordion.Control
                classNames={{
                  label: "text-sm !font-bold hover:underline",
                }}
              >
                Price Range
              </Accordion.Control>
              <Accordion.Panel>
                <Radio.Group>
                  <div className='flex flex-col gap-2'>
                    <Radio label='Under ₹25' value='under-25' />
                    <Radio label='₹25 to ₹50' value='25-50' />
                    <Radio label='₹50 to ₹100' value='50-100' />
                    <Radio label='₹100 and above' value='100-plus' />
                    <Radio
                      label={
                        <div className='flex flex-col gap-2'>
                          <div className='flex items-center gap-2'>
                            <NumberInput
                              placeholder='$ Min'
                              leftSection={<LuDollarSign size={10} />}
                              hideControls
                              min={0}
                              w={70}
                            />
                            <NumberInput
                              placeholder='$ Min'
                              leftSection={<LuDollarSign size={10} />}
                              hideControls
                              min={0}
                              w={70}
                            />
                          </div>
                          <div>
                            <Button
                              variant='light'
                              radius='xl'
                              color='gray'
                              size='xs'
                            >
                              Apply
                            </Button>
                          </div>
                        </div>
                      }
                      value='custom'
                    />
                  </div>
                </Radio.Group>
              </Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </div>
        <div className='border-t sticky bottom-0 bg-white '>
          <div className='px-4 py-2 pb-3 flex items-center justify-between'>
            <Anchor href='#' size='xs'>
              Clear all
            </Anchor>
            <Button variant='filled' color='primary' radius='xl'>
              Show results
            </Button>
          </div>
        </div>
      </Modal>
    </form>
  )
}

export default FilterModal
