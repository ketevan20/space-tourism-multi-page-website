import { useState } from "react";
import { useSwipeable } from "react-swipeable";

const Member = () => {
  type MemberName = 'douglas' | 'mark' | 'victor' | 'ansari';
  const [page, setPage] = useState<MemberName>('douglas');

  const pageContent = {
    douglas: {
      image: '/images/crew/image-douglas-hurley.webp',
      name: 'Douglas Hurley',
      description: 'Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.',
      position: 'Commander '
    },
    mark: {
      image: '/images/crew/image-mark-shuttleworth.webp',
      name: 'MARK SHUTTLEWORTH',
      description: 'Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.',
      position: 'Mission Specialist'
    },
    victor: {
      image: '/images/crew/image-victor-glover.webp',
      name: 'Victor Glover',
      description: 'Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer. ',
      position: 'PILOT'
    },
    ansari: {
      image: '/images/crew/image-anousheh-ansari.webp',
      name: 'Anousheh Ansari',
      description: 'Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.',
      position: 'Flight Engineer'
    }
  }

  const pages: MemberName[] = ['douglas', 'mark', 'victor', 'ansari'];

  const handlers = useSwipeable({
    onSwipedLeft: () => {
      const currentIndex = pages.indexOf(page);
      if (currentIndex < pages.length - 1) {
        setPage(pages[currentIndex + 1]);
      }
    },
    onSwipedRight: () => {
      const currentIndex = pages.indexOf(page);
      if (currentIndex > 0) {
        setPage(pages[currentIndex - 1]);
      }
    },
    trackMouse: false,
    trackTouch: true,
  });

  return (
    <div {...handlers} className="flex-1 h-full flex items-center justify-center gap-8 max-lg:flex-col">

        <div className="flex-1 h-[-webkit-fill-available] flex flex-col gap-10 max-lg:text-center max-lg:max-w-lg max-lg:mt-10">
            <div className="flex-1 max-w-[539px] flex justify-center flex-col">
                <p className="font-['Bellefair'] font-normal text-[rgba(255,255,255,0.5)] text-[32px] tracking-0 leading-[36.7px] max-lg:text-[24px] max-lg:leading-[27.5px] uppercase">{pageContent[page].position}</p>
                <p className="font-['Bellefair'] font-normal text-[rgba(255,255,255,1)] text-[56px] tracking-0 leading-[64.2px] mt-4 mb-6 uppercase max-lg:text-[40px] max-lg:leading-[45.8px] max-sm:text-[24px] max-sm:leding-[27.5px]">{pageContent[page].name}</p>
                <p className="font-[Barlow] text-[18px] leading-[180%] text-[rgba(208,214,249,1)] tracking-0 max-lg:text-[16px] max-sm:text-[15px]">{pageContent[page].description}</p>
            </div>
            <div className="flex gap-10 mb-12 max-lg:justify-center max-lg:mb-0 max-lg:gap-4">
              <div onClick={() => setPage('douglas')} className="w-[15px] h-[15px] cursor-pointer bg-[rgba(255,255,255,0.17)] rounded-full max-lg:w-2.5 max-lg:h-2.5" style={{backgroundColor: page == 'douglas' ? 'rgba(255, 255, 255, 1)' : ''}}></div>
              <div onClick={() => setPage('mark')}className="w-[15px] h-[15px] cursor-pointer bg-[rgba(255,255,255,0.17)] rounded-full max-lg:w-2.5 max-lg:h-2.5" style={{backgroundColor: page == 'mark' ? 'rgba(255, 255, 255, 1)' : ''}}></div>
              <div onClick={() => setPage('victor')} className="w-[15px] h-[15px] cursor-pointer bg-[rgba(255,255,255,0.17)] rounded-full max-lg:w-2.5 max-lg:h-2.5" style={{backgroundColor: page == 'victor' ? 'rgba(255, 255, 255, 1)' : ''}}></div>
              <div onClick={() => setPage('ansari')}className="w-[15px] h-[15px] cursor-pointer bg-[rgba(255,255,255,0.17)] rounded-full max-lg:w-2.5 max-lg:h-2.5" style={{backgroundColor: page == 'ansari' ? 'rgba(255, 255, 255, 1)' : ''}}></div>
            </div>
        </div>

        <div className="flex-1 flex justify-center overflow-hidden">
            <img src={pageContent[page].image} className="fade-bottom max-sm:max-h-[340px]" alt="" />
        </div>
    </div>
  )
}

export default Member