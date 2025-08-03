import { ActionIcon, Anchor, Button } from "@mantine/core"
import type { FC } from "react"
import { FaChevronDown, FaSearch } from "react-icons/fa"

interface QuestionsProps {}

const Questions: FC<QuestionsProps> = () => {
  return (
    <>
      <div className='space-y-2 flex justify-between items-center md:flex-col my-5 md:my-0'>
        <h2 className='text-xl font-bold'>Questions & answers (181)</h2>
        <p className='text-blue-500 text-sm'>Ask a question</p>
      </div>
      <div className='flex flex-col md:flex-row gap-4 md:gap-0 mt-2 mb-10'>
        <div className='w-[300px]'>
          <div className='flex gap-2'>
            <ActionIcon variant='default' size='lg' radius='xl'>
              <FaSearch />
            </ActionIcon>
            <Button
              variant='default'
              radius='xl'
              rightSection={<FaChevronDown />}
            >
              Sort
            </Button>
          </div>
        </div>
        <div className='flex-1 space-y-2'>
          <h3 className='text-sm font-bold'>Most Recent Questions</h3>
          <div className='flex gap-2'>
            <p className='text-sm font-semibold'>Q</p>
            <div className=''>
              <p className='text-sm font-semibold'>
                If i use this to put my hair in a slickback do i need to wash it
                out or can i just brush it out?
              </p>
              <p className='text-xs text-gray-500 mb-5 mt-2'>
                Asked 5 h ago by ReneeRapp
              </p>
              <p>
                <Anchor className='text-blue-500 text-sm' underline='hover'>
                  Answer this question
                </Anchor>
              </p>
            </div>
          </div>
          <Button variant='default' radius='xl' className='mb-10'>
            Show more Questions & Answers
          </Button>
        </div>
      </div>
    </>
  )
}

export default Questions
