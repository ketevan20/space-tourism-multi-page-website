import Planet from "./Planet"

const Destination = () => {
  return (
    <div className="w-full flex-1 py-[clamp(24px,12vh,128px)] px-[clamp(24px,8vw,165px)] flex flex-col gap-6 max-lg:p-10 max-sm:p-6 max-sm:gap-0 max-sm:items-center">
      <div className="flex gap-6">
        <p className="font-['Barlow_Condensed'] text-[28px] leading-[34px] tracking-[4.27px] text-[rgba(204,204,204,1)] font-bold max-lg:text-[20px] max-lg:leading-6 max-sm:text-[16px] max-sm:leading-[19px]">01</p>
        <p className="font-['Barlow_Condensed'] text-[28px] leading-[33.6px] tracking-[4px] text-[rgba(255,255,255,1)] font-normal max-lg:text-[20px] max-lg:leading-6 max-sm:text-[16px] max-sm:leading-[19px]">PICK YOUR DESTINATION</p>
      </div>
      <Planet />
    </div>
  )
}

export default Destination