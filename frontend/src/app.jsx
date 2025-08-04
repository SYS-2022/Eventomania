import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/home.jsx";
import Events from "./pages/events.jsx";
import EventDetails from "./pages/eventDetails.jsx";
import About from "./pages/about.jsx";
import Shop from "./pages/shop.jsx";
import AdminLogin from "./pages/adminlogin.jsx";
import { CartProvider } from "./pages/CartContext.jsx";
import Cart from "./pages/cart.jsx";
import ScrollToTop from "./components/ScrollToTop";
import AddEvent from "./pages/AddEvent.jsx";
import AddShop from './pages/AddShop.jsx';
import EditEvent from './pages/EditEvent.jsx';
import EditShop from './pages/EditShop.jsx';
import SignUp from './pages/signup.jsx'; 
import { ToastContainer } from 'react-toastify';
import LoadingScreen from "./components/LoadingScreen";
import NotFound from "./pages/NotFound";
import MainLayout from "./components/MainLayout";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/login" element={<AdminLogin />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/add-event" element={<AddEvent />} />
            <Route path="/edit-event/:id" element={<EditEvent />} />
            <Route path="/addshop" element={<AddShop />} />
            <Route path="/editshop/:id" element={<EditShop />} />
            <Route path="/signup" element={<SignUp />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
