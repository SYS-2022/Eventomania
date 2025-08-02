import React, { useEffect, useState } from 'react';
import '../styles/shop.css';
import { useCart } from "../pages/CartContext";
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { toast, Slide } from 'react-toastify';

const ShopCard = ({ item, onDelete, userRole }) => {
  const navigate = useNavigate();
  const { cart, addToCart, increaseQuantity, decreaseQuantity } = useCart();
  const quantity = cart[item.id] || 0;

  const handleDelete = async () => {
    const confirmed = window.confirm(`Are you sure you want to delete "${item.title}"?`);
    if (!confirmed) return;

    try {
      const { error } = await supabase.from("shopitems").delete().eq("id", item.id);
      if (error) {
        toast.error("Failed to delete item.");
        console.error("Delete error:", error);
      } else {
        toast.success("Item deleted successfully.");
        onDelete(item.id);
      }
    } catch (err) {
      toast.error("Unexpected error occurred.");
      console.error("Unexpected error:", err);
    }
  };

  return (
    <div className="event-card">
      <div
        className="event-image"
        style={{ backgroundImage: `url(${item.img})` }}
      >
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
            <div className="quantity-control">
              <button className="quantity-btn" onClick={() => decreaseQuantity(item.id)}>-</button>
              <span className="quantity-number">{quantity}</span>
              <button className="quantity-btn" onClick={() => increaseQuantity(item.id)}>+</button>
            </div>
          )}

          {/* ✅ Show edit/delete only if admin */}
          {userRole === "admin" && (
            <div className="admin-buttons">
              <button className="shop-admin-btn" onClick={() => navigate(`/EditShop/${item.id}`)}>Edit</button>
              <button className="shop-admin-btn" onClick={handleDelete}>Delete</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Shop = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState('');
  const totalItemsInCart = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  useEffect(() => {
    const fetchUserRole = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        console.error('Error fetching user:', error.message);
        return;
      }

      const role = user?.user_metadata?.role || 'user';
      setUserRole(role);
    };

    fetchUserRole();
  }, []);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("shopitems").select("*");
      if (error) {
        toast.error("Error fetching items");
        console.error(error);
      } else {
        setItems(data);
        setFilteredItems(data);
      }
      setLoading(false);
    };

    fetchItems();
  }, []);

  const handleSearch = () => {
    const results = items.filter(item =>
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

          {userRole === "admin" && (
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
        {loading ? (
          <p className="loading-message">Loading items...</p>
        ) : filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <ShopCard
              key={item.id}
              item={item}
              userRole={userRole}
              onDelete={(deletedId) =>
                setFilteredItems((prev) => prev.filter(i => i.id !== deletedId))
              }
            />
          ))
        ) : (
          <p className="no-items-message">No items found.</p>
        )}
      </div>
    </div>
  );
};

export default Shop;