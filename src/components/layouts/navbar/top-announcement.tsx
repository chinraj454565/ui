"use client"

import { FC } from "react"

const TopAnnouncement: FC = () => {
  return (
    <div className="w-full text-center text-xs leading-none">

      {/* VERIFY EMAIL BAR */}
      <div className="bg-[#f6caca] text-[#a94442] py-[6px]">
        Please verify your email address.{" "}
        <button className="underline font-medium">Verify</button>
      </div>

      {/* DEAL OF THE DAY */}
      <div className="bg-[#8f1d2c] text-white py-[7px] font-medium tracking-wide">
        Deal Of The Day
      </div>

    </div>
  )
}

export default TopAnnouncement
