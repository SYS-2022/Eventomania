import React from 'react';
import { useCart } from './CartContext'; 
import '../styles/cart.css';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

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

  const cartItems = Object.entries(cart).map(([id, quantity]) => {
    const item = shopItems.find((i) => i.id === parseInt(id));
    return { ...item, quantity };
  });

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 10.00;
  const finalTotal = total + shipping;

  return (
    <div className="cart-page">
      <h1 className="cart-title">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h4>Your cart is empty. Browse the shop and add some items!</h4>
          <Link to="/shop" className="browse-link">Go to Shop</Link>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Left: Cart Items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.img} alt={item.title} className="cart-item-img" />
                <div className="cart-item-details">
                  <h3>{item.title}</h3>
                  <p className="cart-price">${(item.price * item.quantity).toFixed(2)}</p>
                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                  &#10005;
                </button>
              </div>
            ))}
          </div>

          {/* Right: Coupon and Summary */}
          <div className="cart-summary">
            <h2>Apply Coupon</h2>
            <input type="text" placeholder="x304k45" className="coupon-input" />
            <button className="apply-btn">Apply</button>

            <h2>Cart totals</h2>
            <div className="summary-line">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="summary-line total">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>

            <button className="place-order-btn">Place My Order</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
