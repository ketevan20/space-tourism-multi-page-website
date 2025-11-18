import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom"

const NavBar = () => {
    const { pathname } = useLocation();

    const [mobile, setMobile] = useState(false);

    useEffect(() => {
        if(mobile) setMobile(false);
    }, [pathname])

    return (
        <div className="flex items-center pt-10 max-[1302px]:justify-between max-[1302px]:pt-0 max-md:py-6">
            <div className="w-[50%] pl-16 flex items-center gap-16 max-[1302px]:w-auto max-[1302px]:pl-10 max-md:pl-6">
                <Link to={"/"} className="pointer"><img className="max-md:w-10" src="/images/shared/logo.svg" alt="" /></Link>
                <div className="bg-[rgba(255,255,255,0.25)] w-full h-px max-[1302px]:hidden"></div>
            </div>

            <div className="w-[50%] px-16 text-[rgba(255,255,255,1)] uppercase gap-12 max-md:hidden flex justify-end bg-[rgba(255,255,255,0.05)] backdrop-blur-xl max-[1302px]:w-auto">
                <Link to="/" className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] float-left px-0 py-[38.5px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)]" style={{ borderColor: pathname == '/' ? 'rgba(255, 255, 255, 1)' : '' }}><span className="font-bold">00 </span>Home</Link>
                <Link to="/destination" className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] float-left px-0 py-[38.5px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)]" style={{ borderColor: pathname == '/destination' ? 'rgba(255, 255, 255, 1)' : '' }}><span className="font-bold">01 </span>Destination</Link>
                <Link to="/crew" className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] float-left px-0 py-[38.5px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)]" style={{ borderColor: pathname == '/crew' ? 'rgba(255, 255, 255, 1)' : '' }}><span className="font-bold">02 </span>Crew</Link>
                <Link to="/technology" className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] float-left px-0 py-[38.5px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)]" style={{ borderColor: pathname == '/technology' ? 'rgba(255, 255, 255, 1)' : '' }}><span className="font-bold">03 </span>Technology</Link>
            </div>

            <div className="hidden max-md:block">
                <div className={`${mobile ? 'is-open' : 'nav-appearence'} absolute right-0 w-[60%] bottom-0 top-0 z-10 pl-8 text-[rgba(255,255,255,1)] uppercase bg-[rgba(11,13,23,0.15)] backdrop-blur-xl`}>
                    <div className="flex justify-end py-8 px-6 mb-12">
                        <img onClick={() => { setMobile(false) }} className="cursor-pointer" src="/images/shared/icon-close.svg" alt="" />
                    </div>
                    <div className="flex flex-col gap-8">
                        <Link to="/" className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] border-r-3 border-transparent hover:border-[rgba(255,255,255,0.5)]" style={{ borderColor: pathname == '/' ? 'rgba(255, 255, 255, 1)' : '' }}><span className="font-bold">00 </span>Home</Link>
                        <Link to="/destination" className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] border-r-3 border-transparent hover:border-[rgba(255,255,255,0.5)]" style={{ borderColor: pathname == '/destination' ? 'rgba(255, 255, 255, 1)' : '' }}><span className="font-bold">01 </span>Destination</Link>
                        <Link to="/crew" className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] border-r-3 border-transparent hover:border-[rgba(255,255,255,0.5)]" style={{ borderColor: pathname == '/crew' ? 'rgba(255, 255, 255, 1)' : '' }}><span className="font-bold">02 </span>Crew</Link>
                        <Link to="/technology" className="text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] border-r-3 border-transparent hover:border-[rgba(255,255,255,0.5)]" style={{ borderColor: pathname == '/technology' ? 'rgba(255, 255, 255, 1)' : '' }}><span className="font-bold">03 </span>Technology</Link>
                    </div>
                </div>
            </div>

            <div onClick={() => setMobile(true)} className="hidden max-md:block max-md:pr-6">
                <img src="/images/shared/icon-hamburger.svg" alt="" />
            </div>
        </div>
    )
}

export default NavBar