import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "../../pages/home/HomePage"
import NavBar from "../NavBar/NavBar"
import Destination from "../../pages/destination/Destination"
import Crew from "../../pages/crew/Crew"
import Technology from "../../pages/technology/Technology"

const MainWrapper = () => {
  // const { pathname } = useLocation();

  // const backgrounds = {
  //   "/": {
  //     desktop: "/images/home/background-home-desktop.jpg",
  //     tablet: "/images/home/background-home-tablet.jpg",
  //     mobile: "/images/home/background-home-mobile.jpg"
  //   },
  //   "/destination": {
  //     desktop: "/images/destination/background-destination-desktop.jpg",
  //     tablet: "/images/destination/background-destination-tablet.jpg",
  //     mobile: "/images/destination/background-destination-mobile.jpg"
  //   },
  //   "/crew": {
  //     desktop: "/images/crew/background-crew-desktop.jpg",
  //     tablet: "/images/crew/background-crew-desktop.jpg",
  //     mobile: "/images/crew/background-crew-desktop.jpg"
  //   },
  //   "/technology": {
  //     desktop: "/images/technology/background-technology-desktop.jpg",
  //     tablet: "/images/technology/background-technology-tablet.jpg",
  //     mobile: "/images/technology/background-technology-mobile.jpg"
  //   },
  // };
  return (
    <div className="w-screen min-h-screen flex flex-col bg-[url(/images/home/background-home-desktop.jpg)] bg-cover bg-no-repeat max-lg:bg-[url(/images/home/background-home-tablet.jpg)] max-sm:bg-[url(/images/home/background-home-mobile.jpg)]">
        <BrowserRouter>
            <NavBar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/destination" element={<Destination />} />
              <Route path="/crew" element={<Crew />} />
              <Route path="/technology" element={<Technology />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default MainWrapper