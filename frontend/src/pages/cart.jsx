import React, { useEffect, useState } from 'react';
import { useCart } from './CartContext';
import { supabase } from '../supabaseClient';
import '../styles/cart.css';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();
  const [shopItems, setShopItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch shop items from Supabase
  useEffect(() => {
    const fetchItems = async () => {
      const { data, error } = await supabase.from('shopitems').select('*');
      if (error) {
        console.error('Error fetching items:', error.message);
      } else {
        setShopItems(data);
      }
      setLoading(false);
    };
    fetchItems();
  }, []);

  // ✅ Map cart items with Supabase data
  const cartItems = Object.entries(cart).map(([id, quantity]) => {
    const item = shopItems.find((i) => i.id === parseInt(id));
    return item ? { ...item, quantity } : null;
  }).filter(Boolean); // Remove nulls

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 10.00;
  const finalTotal = total + shipping;

  if (loading) {
    return <div className="cart-page"><h2>Loading your cart...</h2></div>;
  }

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

          {/* Right: Summary and Coupon */}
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
