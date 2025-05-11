import Link from "next/link"

export default function NotFound() {
  return (
    <>
      <div className='flex flex-col items-center justify-center min-h-[50vh] py-16 text-center'>
        <h1 className='text-2xl font-semibold text-gray-700 mb-4'>
          This page is not available right now.
        </h1>
        <Link
          href='/'
          className='bg-[#D93C7F] text-white px-6 py-2 rounded-md text-sm hover:bg-blue-700'
        >
          Go to Homepage
        </Link>
      </div>
    </>
  )
}
