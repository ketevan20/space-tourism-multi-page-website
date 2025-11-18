import { Link } from "react-router-dom"


const HomePage = () => {
  return (
    <div className="w-full flex-1 py-[clamp(24px,12vh,128px)] px-[clamp(24px,8vw,165px)] flex items-end max-lg:py-14 max-lg:justify-center max-lg:items-start max-sm:py-6">
      <div className="flex items-center gap-[30px] max-lg:h-[-webkit-fill-available] max-lg:flex-col max-lg:text-center max-lg:w-lg max-lg:gap-[66px]">

            <div className="flex-1 flex flex-col gap-6 max-lg:items-center max-lg:text-center max-sm:flex-none max-sm:max-w-[327px]">
                <p className="text-[rgba(208,214,249,1)] font-normal font-['Barlow_Condensed'] uppercase text-[28px] tracking-[4px] max-sm:text-[16px] max-sm:tracking-[0.15em]">so, you want to travel to</p>
                <p className="font-[Bellefair] uppercase text-[144px] text-[rgba(255,255,255,1)] leading-[165px] p-0 m-0 max-sm:text-[80px] max-sm:leading-[90px]">space</p>
                <small className="font-[Barlow] font-normal text-[18px] text-[rgba(208,214,249,1)] leading-[1.8] max-lg:text-[16px] max-sm:text-[15px]">
                    Let’s face it; if you want to go to space, you might as well genuinely go to outer space and not hover kind of on the edge of it. Well sit back, and relax because we’ll give you a truly out of this world experience!
                </small>
            </div>

            <div className="flex-1 text-end max-lg:flex max-lg:items-center">
              <Link to={'/destination'}>
                <button className="border-none text-[32px] font-['Bellefair'] w-[272px] h-[272px] rounded-full bg-[rgba(255,255,255,1)] max-sm:w-36 max-sm:h-36 max-sm:text-[18px] hover:text-[rgba(11,13,23,0.5)] hover:shadow-[0px_0px_0px_50px_rgba(255,255,255,0.2)]">EXPLORE</button>
              </Link>
            </div>

        </div>
    </div>
  )
}

export default HomePage