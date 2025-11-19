import { useState } from "react";
import { useSwipeable } from "react-swipeable";

const Modules = () => {
    type MemberName = 'launch' | 'spaceport' | 'capsule';
    const [page, setPage] = useState<MemberName>('launch');

    const pageContent = {
        launch: {
            imageDesktop: '/images/technology/image-launch-vehicle-portrait.jpg',
            imageMobile: '/images/technology/image-launch-vehicle-landscape.jpg',
            name: 'LAUNCH VEHICLE',
            description: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!"
        },
        spaceport: {
            imageDesktop: '/images/technology/image-spaceport-portrait.jpg',
            imageMobile: '/images/technology/image-spaceport-landscape.jpg',
            name: 'SPACEPORT',
            description: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch."
        },
        capsule: {
            imageDesktop: '/images/technology/image-space-capsule-portrait.jpg',
            imageMobile: '/images/technology/image-space-capsule-landscape.jpg',
            name: 'SPACE CAPSULE',
            description: "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained."
        }
    }

    const pages: MemberName[] = ['launch', 'spaceport', 'capsule'];

    const handlers = useSwipeable({
        onSwipedRight: () => {
            const index = pages.indexOf(page);
            if(index > 0) {
                setPage(pages[index - 1]);
            }
        },
        onSwipedLeft: () => {
            const index = pages.indexOf(page);
            if(index < pages.length-1) {
                setPage(pages[index + 1]);
            }
        },
        trackMouse: false,
        trackTouch: true,
    })

    return (
        <div {...handlers} className="flex-1 h-full flex items-center gap-8 max-lg:flex-col-reverse">
            <div className="flex-1 max-w-[635px] flex gap-16 items-center max-lg:max-w-lg max-lg:text-center max-lg:flex-col max-lg:gap-10">
                <div className="flex flex-col gap-8 max-lg:flex-row">
                    <div onClick={() => setPage('launch')} className="w-20 h-20 bg-transparent border border-[rgba(255,255,255,0.25)] rounded-full flex items-center justify-center text-[rgba(255,255,255,1)] text-[32px] font-['Bellefair'] leading-[36.7px] tracking-0 max-lg:w-14 max-lg:h-14 max-lg:text-[24px] max-lg:leading-[27.5px] hover:border-white" style={{backgroundColor: page === 'launch' ? 'white' : '', color: page === 'launch' ? 'rgba(11, 13, 23, 1)' : ''}}>1</div>
                    <div onClick={() => setPage('spaceport')} className="w-20 h-20 bg-transparent border border-[rgba(255,255,255,0.25)] rounded-full flex items-center justify-center text-[rgba(255,255,255,1)] text-[32px] font-['Bellefair'] leading-[36.7px] tracking-0 max-lg:w-14 max-lg:h-14 max-lg:text-[24px] max-lg:leading-[27.5px] hover:border-white" style={{backgroundColor: page === 'spaceport' ? 'white' : '', color: page === 'spaceport' ? 'rgba(11, 13, 23, 1)' : ''}}>2</div>
                    <div onClick={() => setPage('capsule')} className="w-20 h-20 bg-transparent border border-[rgba(255,255,255,0.25)] rounded-full flex items-center justify-center text-[rgba(255,255,255,1)] text-[32px] font-['Bellefair'] leading-[36.7px] tracking-0 max-lg:w-14 max-lg:h-14 max-lg:text-[24px] max-lg:leading-[27.5px] hover:border-white" style={{backgroundColor: page === 'capsule' ? 'white' : '', color: page === 'capsule' ? 'rgba(11, 13, 23, 1)' : ''}}>3</div>
                </div>
                <div>
                    <p className="font-['Bellefair'] font-normal text-[rgba(255,255,255,0.5)] text-[32px] tracking-0 leading-[36.7px] max-lg:text-[24px] max-lg:leading-[27.5px] uppercase">THE TERMINOLOGY…</p>
                    <p className="font-['Bellefair'] font-normal text-[rgba(255,255,255,1)] text-[56px] tracking-0 leading-[64.2px] mt-4 mb-6 uppercase max-lg:text-[40px] max-lg:leading-[45.8px] max-sm:text-[24px] max-sm:leding-[27.5px]">{pageContent[page].name}</p>
                    <p className="font-[Barlow] text-[18px] leading-[180%] text-[rgba(208,214,249,1)] tracking-0 max-lg:text-[16px] max-sm:text-[15px]">{pageContent[page].description}</p>
                </div>
            </div>

            <div className="flex-1 max-lg:flex-0 max-lg:-mx-10 max-lg:mt-16">
                <picture className="w-full max-lg:w-screen">
                    <source
                        media="(max-width: 1024px)"
                        srcSet={pageContent[page].imageMobile}
                    />
                    <img
                        className="w-full max-lg:w-screen"
                        src={pageContent[page].imageDesktop}
                        alt="Launch vehicle"
                    />
                </picture>
                {/* <img className="w-full max-lg:w-screen" src="/images/technology/image-launch-vehicle-landscape.jpg" alt="" /> */}
            </div>
        </div>
    )
}

export default Modules