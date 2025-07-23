import React, { useState } from 'react';
import './shop.css';
import { useCart } from "../pages/CartContext";
import { ToastContainer, toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const shopItems = [
  {
    id: 1,
    img: 'https://wannaparty.in/cdn/shop/files/5002014_Happy-Birthday-Decoration-Items-For-Husband-Combo-Set-68pcs-Birthday-Bunting-Golden-Foil-Curtain-Metallic-Confetti-Balloons-With-Balloon-Pump-Glue-Dot-_Birthday-Decoration-Kit_fd1df2d6-d4df-4c5e-a970-55931edab8de.jpg?v=1747727948&width=1445',
    title: 'Birthday Accessories',
    price: 19.99,
    desc: 'Everything you need for a birthday bash — hats, banners, candles, and colorful balloons to light up the party space!',
  },
  {
    id: 2,
    img: 'https://m.media-amazon.com/images/I/71DGVGWPbYS.jpg',
    title: 'Party Balloons',
    price: 14.99,
    desc: 'Vibrant helium and air-filled balloons of various shapes and themes — perfect for any celebration atmosphere.',
  },
  {
    id: 3,
    img: 'https://i.pinimg.com/originals/2a/c0/48/2ac048402fcb359d64099179ea01c0c8.jpg',
    title: 'Poolside Decor',
    price: 39.99,
    desc: 'Flamingos, floaties, streamers and lighting – turn your pool party into a tropical paradise.',
  },
  {
    id: 4,
    img: 'https://images.meesho.com/images/products/430818090/qaxdp_512.webp',
    title: 'Glow Props & Neon Lights',
    price: 24.99,
    desc: 'Fun glow-in-the-dark glasses, bracelets, and light-up sticks to energize the night events!',
  },
  {
    id: 5,
    img: 'https://images.meesho.com/images/products/356642141/akova_512.webp',
    title: 'Themed Party Kits',
    price: 49.99,
    desc: 'Princess, superhero or jungle? We have ready-made kits to fit your party themes with props, masks, and streamers.',
  },
  {
    id: 6,
    img: 'https://th.bing.com/th/id/OIP.EDkY_FRtP208UxSTaxbQQQAAAA?rs=1&pid=ImgDetMain&cb=idpwebpc2',
    title: 'Wedding Accessories',
    price: 89.99,
    desc: 'From floral archways to elegant table settings — make your event classy and unforgettable.',
  },
];

const ShopCard = ({ item }) => {
  const { cart, addToCart, increaseQuantity, decreaseQuantity } = useCart();
  const quantity = cart[item.id] || 0;
  const role = localStorage.getItem("role");

  return (
    <div className="event-card">
      <div className="event-image" style={{ backgroundImage: `url(${item.img})` }}>
        <div className="event-info-overlay">
          <div className="left">₹{item.price.toFixed(2)}</div>
        </div>
      </div>
      <div className="event-content">
        <h3 className="event-title">{item.title}</h3>
        <p className="event-desc">{item.desc}</p>
        <div className="event-buttons">
          {quantity === 0 ? (
            <button
              className="add-to-cart-btn"
              onClick={() => {
                addToCart(item);
                toast.success(`${item.title} added to cart! 🛒`, {
                  icon: '✅',
                  position: "top-right",
                  autoClose: 3000,
                  transition: Slide
                });
              }}
            >
              Add To Cart
            </button>
          ) : (
            <div className="quantity-controls">
              <button className="quantity-btn" onClick={() => decreaseQuantity(item.id)}>-</button>
              <span className="quantity-number">{quantity}</span>
              <button className="quantity-btn" onClick={() => increaseQuantity(item.id)}>+</button>
            </div>
          )}

          {role === "admin" ? (
            <div className="admin-buttons">
              <button className="shop-admin-btn">Edit</button>
              <button className="shop-admin-btn">Delete</button>
            </div>
          ) : (
            <button className="view-details-btn">View Details</button>
          )}
        </div>
      </div>
    </div>
  );
};

const Shop = () => {
  const { cart } = useCart();
  const totalItemsInCart = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredItems, setFilteredItems] = useState(shopItems);

  const handleSearch = () => {
    const results = shopItems.filter(item =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredItems(results);
  };

  return (
    <div className="events-container">
      <div className="events-header">
        <h2 className="header-title">Popular Event Accessories</h2>
      </div>

    <div className="shop-controls">
      <div className="left-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button className="search-btn" onClick={handleSearch}>
            <i className="fas fa-search"></i>
          </button>
        </div>

        {localStorage.getItem("role") === "admin" && (
          <div className="add-shop-wrapper">
            <button className="add-shop-btn" onClick={() => navigate("/addshop")}>
              Add New Shop Item
            </button>
          </div>
        )}
      </div>

      <div className="right-controls">
        <button className="cart-btn" onClick={() => navigate("/cart")}>
          <i className="fas fa-shopping-cart"></i> My Cart
          <span className="cart-badge">{totalItemsInCart}</span>
        </button>
      </div>
    </div>

      <div className="event-container">
        {filteredItems.map((item) => (
          <ShopCard key={item.id} item={item} />
        ))}
      </div>

      <ToastContainer />
    </div>
  );
};

export default Shop;
