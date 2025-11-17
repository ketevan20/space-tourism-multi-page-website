import { Link } from "react-router-dom"

const NavBar = () => {
    return (
        <div className="flex items-center pt-10 max-[1302px]:justify-between max-[1302px]:pt-0 max-md:py-6">
            <div className="w-[50%] pl-16 flex items-center gap-16 max-[1302px]:w-auto max-[1302px]:pl-10 max-md:pl-6">
                <img className="max-md:w-10" src="/images/shared/logo.svg" alt="" />
                <div className="bg-[rgba(255,255,255,0.25)] w-full h-px max-[1302px]:hidden"></div>
            </div>
            <div className="w-[50%] px-16 flex justify-end bg-[rgba(255,255,255,0.05)] max-[1302px]:w-auto max-md:bg-transparent max-md:pr-6">
                <ul className="list-none text-[rgba(255,255,255,1)] uppercase flex gap-12 max-md:hidden">
                    <li className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] float-left px-0 py-[38.5px] border-b-3 border-[rgba(255,255,255,1)] hover:border-[rgba(255,255,255,0.5)]"><Link to="/"><span className="font-bold">00 </span>Home</Link></li>
                    <li className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] float-left px-0 py-[38.5px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)]"><Link to="/destination"><span className="font-bold">01 </span>Destination</Link></li>
                    <li className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] float-left px-0 py-[38.5px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)]"><Link to="/crew"><span className="font-bold">02 </span>Crew</Link></li>
                    <li className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] float-left px-0 py-[38.5px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)]"><Link to="/technology"><span className="font-bold">03 </span>Technology</Link></li>
                </ul>
                <div className="hidden max-md:block">
                    <img src="/images/shared/icon-hamburger.svg" alt="" />
                </div>
            </div>
        </div>
    )
}

export default NavBar