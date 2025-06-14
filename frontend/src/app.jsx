import {BrowserRouter, Router, Routes , Route} from "react-router-dom"
import Home from "./pages/home.jsx";
import Events from "./pages/events.jsx";
import About from "./pages/about.jsx";
import Shop from "./pages/shop.jsx";
import Nav from "./components/navbar.jsx";

function App() {
  return (

    <BrowserRouter>
    <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>
    </BrowserRouter>

  )
}

export default App;
