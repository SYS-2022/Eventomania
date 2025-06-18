import React from 'react';
import './shop.css';

const shopItems = [
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1602810314443-174e8fdf9d57?auto=format&fit=crop&w=800&q=60',
    title: 'Birthday Accessories',
    price: 19.99,
    desc: 'Everything you need for a birthday bash — hats, banners, candles, and colorful balloons to light up the party space!',
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1578926375605-eaf7559b1458?auto=format&fit=crop&w=800&q=60',
    title: 'Party Balloons',
    price: 14.99,
    desc: 'Vibrant helium and air-filled balloons of various shapes and themes — perfect for any celebration atmosphere.',
  },
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1600494603970-3b6d12e2c324?auto=format&fit=crop&w=800&q=60',
    title: 'Poolside Decor',
    price: 39.99,
    desc: 'Flamingos, floaties, streamers and lighting – turn your pool party into a tropical paradise.',
  },
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1587051321844-13e051655a06?auto=format&fit=crop&w=800&q=60',
    title: 'Glow Props & Neon Lights',
    price: 24.99,
    desc: 'Fun glow-in-the-dark glasses, bracelets, and light-up sticks to energize the night events!',
  },
  {
    id: 5,
    img: 'https://images.unsplash.com/photo-1578926287351-06672b3edaa4?auto=format&fit=crop&w=800&q=60',
    title: 'Themed Party Kits',
    price: 49.99,
    desc: 'Princess, superhero or jungle? We have ready-made kits to fit your party themes with props, masks, and streamers.',
  },
  {
    id: 6,
    img: 'https://images.unsplash.com/photo-1572188869930-8e8ee9f2a6c4?auto=format&fit=crop&w=800&q=60',
    title: 'Wedding Accessories',
    price: 89.99,
    desc: 'From floral archways to elegant table settings — make your event classy and unforgettable.',
  },
];
const ShopCard = ({ item }) => (
  <div className="event-card">
    <div
      className="event-image"
      style={{ backgroundImage: `url(${item.img})` }}

    >
      <div className="event-info-overlay">
      <div className="left">
  <i className="fas fa-tag"></i> ₹{item.price.toFixed(2)}
</div>
      </div>
    </div>
    <div className="event-content">
      <h3 className="event-title">{item.title}</h3>
      <p className="event-desc">{item.desc}</p>
      <div className="event-buttons">
        <button className="add-to-cart-btn">
          Add To Cart <i className="fas fa-shopping-cart"></i>
        </button>
      </div>
    </div>
  </div>
);


const Shop = () => {
  return (
    <div className="events-container">
      <div className="events-header">
        <h2 className="header-title">Popular Event Accessories</h2>
      </div>

      <div className="shop-controls">
        <div className="search-box">
          <input type="text" placeholder="Search by name" />
          <button className="search-btn"><i className="fas fa-search"></i></button>
        </div>
        <button className="cart-btn">
          <i className="fas fa-shopping-cart"></i> My Cart <span className="cart-badge">0</span>
        </button>
      </div>

      <div className="event-container">
        {shopItems.map((item) => (
          <ShopCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Shop;