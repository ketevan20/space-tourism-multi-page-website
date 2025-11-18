import { BrowserRouter } from "react-router-dom"
import MainWrapper from "./components/MainWrapper/MainWrapper"

const App = () => {
  return (
    <div className="overflow-x-hidden">
      <BrowserRouter>
        <MainWrapper />
      </BrowserRouter>
    </div>
  )
}

export default App