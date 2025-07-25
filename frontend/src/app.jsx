import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home.jsx";
import Events from "./pages/events.jsx";
import EventDetails from "./pages/eventDetails.jsx";
import About from "./pages/about.jsx";
import Shop from "./pages/shop.jsx";
import Nav from "./components/navbar.jsx";
import Footer from "./components/footer.jsx";
import AdminLogin from "./pages/adminlogin.jsx";
import { CartProvider } from "./pages/CartContext.jsx";
import Cart from "./pages/cart.jsx";
import ScrollToTop from "./components/ScrollToTop";
import AddEvent from "./pages/AddEvent.jsx";
import AddShop from './pages/AddShop.jsx';
import EditEvent from './pages/EditEvent.jsx';
import EditShop from './pages/EditShop.jsx';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/login" element={<AdminLogin />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-event" element={<AddEvent />} />
          <Route path="/edit-event/:id" element={<EditEvent />} />
          <Route path="/add-shop" element={<AddShop />} />
          <Route path="/edit-shop/:id" element={<EditShop />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
