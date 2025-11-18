import { Route, Routes, useLocation } from "react-router-dom"
import HomePage from "../../pages/home/Home"
import NavBar from "../NavBar/NavBar"
import Destination from "../../pages/destination/Destination"
import Crew from "../../pages/crew/Crew"
import Technology from "../../pages/technology/Technology"

const MainWrapper = () => {
  const { pathname } = useLocation();

  const backgrounds: Record<string, {
    desktop: string;
    tablet: string;
    mobile: string;
  }> = {
    '/': {
      desktop: "bg-[url(/images/home/background-home-desktop.jpg)]",
      tablet: "max-lg:bg-[url(/images/home/background-home-tablet.jpg)]",
      mobile: "max-sm:bg-[url(/images/home/background-home-mobile.jpg)]"
    },
    '/destination': {
      desktop: "bg-[url(/images/destination/background-destination-desktop.jpg)]",
      tablet: "max-lg:bg-[url(/images/destination/background-destination-tablet.jpg)]",
      mobile: "max-sm:bg-[url(/images/destination/background-destination-mobile.jpg)]"
    },
    '/crew': {
      desktop: "bg-[url(/images/crew/background-crew-desktop.jpg)]",
      tablet: "max-lg:bg-[url(/images/crew/background-crew-tablet.jpg)]",
      mobile: "max-sm:bg-[url(/images/crew/background-crew-mobile.jpg)]"
    },
    '/technology': {
      desktop: "bg-[url(/images/technology/background-technology-desktop.jpg)]",
      tablet: "max-lg:bg-[url(/images/technology/background-technology-tablet.jpg)]",
      mobile: "max-sm:bg-[url(/images/technology/background-technology-mobile.jpg)]"
    },
  };

  const bgImage = backgrounds[pathname] || backgrounds["/"];

  return (
    <div className={`relative w-screen min-h-screen flex flex-col bg-no-repeat bg-cover ${bgImage.desktop} ${bgImage.tablet} ${bgImage.mobile}`} >
        <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/destination" element={<Destination />} />
          <Route path="/crew" element={<Crew />} />
          <Route path="/technology" element={<Technology />} />
        </Routes>
    </div>
  )
}

export default MainWrapper