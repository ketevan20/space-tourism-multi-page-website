import Modules from "./Modules"

const Technology = () => {
  return (
    <div className="w-full flex-1 py-12 pl-[clamp(24px,8vw,165px)] pr-0 flex flex-col gap-6 max-lg:p-10 max-sm:p-6 max-sm:items-center">
      <div className="flex gap-6">
        <p className="font-['Barlow_Condensed'] text-[28px] leading-[34px] tracking-[4.27px] text-[rgba(204,204,204,0.25)] font-bold max-lg:text-[20px] max-lg:leading-6 max-sm:text-[16px] max-sm:leading-[19px]">03</p>
        <p className="font-['Barlow_Condensed'] text-[28px] leading-[33.6px] tracking-[4px] text-[rgba(255,255,255,1)] font-normal max-lg:text-[20px] max-lg:leading-6 max-sm:text-[16px] max-sm:leading-[19px] uppercase">SPACE LAUNCH 101</p>
      </div>
      <Modules />
    </div>
  )
}

export default Technology