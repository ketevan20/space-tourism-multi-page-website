import { useState } from "react"

const Planet = () => {
  type PlanetName = 'moon' | 'mars' | 'europa' | 'titan';
  const [page, setPage] = useState<PlanetName>('moon');

  const pageContent = {
    moon: {
      image: '/images/destination/image-moon.webp',
      name: 'moon',
      description: 'See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.',
      distance: '384,400 km',
      travelTime: '3 days'
    },
    mars: {
      image: '/images/destination/image-mars.webp',
      name: 'mars',
      description: 'Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!',
      distance: '225 MIL. km',
      travelTime: '9 months'
    },
    europa: {
      image: '/images/destination/image-europa.webp',
      name: 'EUROPA',
      description: 'The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.',
      distance: '628 MIL. km',
      travelTime: '3 years'
    },
    titan: {
      image: '/images/destination/image-titan.webp',
      name: 'titan',
      description: 'The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.',
      distance: '1.6 BIL. km',
      travelTime: '7 years'
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center gap-8 max-lg:flex-col">
      <div className="flex-1 flex justify-center items-center overflow-hidden">
        <img className="animate-spin-slow max-lg:max-w-[300px] max-lg:max-h-[300px] max-lg:my-[42px] max-sm:my-[26.5px] max-sm:max-w-[150px] max-sm:max-h-[150px]" src={pageContent[page].image} alt="" />
      </div>

      <div className="flex-1 2xl:flex 2xl:justify-center">
        <div className="w-full max-w-[445px] flex flex-col gap-10 max-lg:gap-6 max-lg:max-w-[514px] max-sm:max-w-[327px] max-lg:text-center">
          <div>
            <ul className="flex gap-8 max-lg:justify-center">
              <li onClick={() => setPage('moon')} className="text-[rgba(255,255,255,1)] text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] cursor-pointer float-left px-0 pb-[13px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)] max-sm:text-[14px] max-sm:tracking-[15%] max-sm:leading-[16.8px]" style={{borderColor: page == 'moon' ? 'rgba(255, 255, 255, 1)' : ''}}>MOON</li>
              <li onClick={() => setPage('mars')} className="text-[rgba(255,255,255,1)] text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] cursor-pointer float-left px-0 pb-[13px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)] max-sm:text-[14px] max-sm:tracking-[15%] max-sm:leading-[16.8px]" style={{borderColor: page == 'mars' ? 'rgba(255, 255, 255, 1)' : ''}}>MARS</li>
              <li onClick={() => setPage('europa')} className="text-[rgba(255,255,255,1)] text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] cursor-pointer float-left px-0 pb-[13px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)] max-sm:text-[14px] max-sm:tracking-[15%] max-sm:leading-[16.8px]" style={{borderColor: page == 'europa' ? 'rgba(255, 255, 255, 1)' : ''}}>EUROPA</li>
              <li onClick={() => setPage('titan')} className="text-[rgba(255,255,255,1)] text-[16px] leading-[19.2px] tracking-[2px] font-['Barlow_Condensed'] cursor-pointer float-left px-0 pb-[13px] border-b-3 border-transparent hover:border-[rgba(255,255,255,0.5)] max-sm:text-[14px] max-sm:tracking-[15%] max-sm:leading-[16.8px]" style={{borderColor: page == 'titan' ? 'rgba(255, 255, 255, 1)' : ''}}>TITAN</li>
            </ul>
          </div>
          <div>
            <p className="uppercase text-[96px] tracking-0 leading-[110px] font-[Bellefair] text-[rgba(255,255,255,1)] max-lg:text-[80px] max-lg:leading-[91.7px] max-sm:leading-[64.2px] max-sm:text-[56px]">{pageContent[page].name}</p>
            <p className="font-[Barlow] text-[18px] leading-[180%] text-[rgba(208,214,249,1)] tracking-0 mt-4 max-lg:text-[16px] max-sm:text-[15px]">{pageContent[page].description}</p>
          </div>
          <div className="w-full h-px bg-[rgba(255,255,255,0.4)]"></div>
          <div className="flex gap-6 max-sm:flex-col">
            <div className="flex-1">
              <p className="font-['Barlow_Condensed'] font-normal text-[rgba(208,214,249,1)] text-[14px] tracking-[2px] leading-[16.8px] max-lg:text-[14px] uppercase">AVG. DISTANCE</p>
              <p className="font-['Bellefair'] font-normal text-[rgba(255,255,255,1)] text-[28px] tracking-0 leading-[32.1px] mt-3 uppercase">{pageContent[page].distance}</p>
            </div>
            <div className="flex-1">
              <p className="font-['Barlow_Condensed'] font-normal text-[rgba(208,214,249,1)] text-[14px] tracking-[2px] leading-[16.8px] max-lg:text-[14px] uppercase">Est. travel time</p>
              <p className="font-['Bellefair'] font-normal text-[rgba(255,255,255,1)] text-[28px] tracking-0 leading-[32.1px] mt-3 uppercase">{pageContent[page].travelTime}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Planet