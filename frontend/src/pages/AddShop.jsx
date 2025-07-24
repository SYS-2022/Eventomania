import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import '../styles/addShop.css';

const AddShop = () => {
  const [cleanFormData, setFormData] = useState({
    img: '',
    title: '',
    price: '',
    desc: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      console.log('Submitting form data:', cleanFormData);

      // 🔥 Avoid spreading cleanFormData to prevent id conflict
      const { data, error } = await supabase
        .from('shopitems')
        .insert([{
          img: cleanFormData.img,
          title: cleanFormData.title,
          desc: cleanFormData.desc,
          price: parseFloat(cleanFormData.price)
        }]);

      if (error) throw error;

      if (data && data.length > 0) {
        navigate('/shop', { state: data[0] });
      } else {
        navigate('/shop');
      }
    } catch (err) {
      console.error('Insert error:', err.message || err);
      setError('Failed to add item. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-shop-container">
      <h2>Add New Item</h2>
      {error && <div className="error-message">{error}</div>}
      <form className="add-shop-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="img"
          value={cleanFormData.img}
          placeholder="Image URL"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={cleanFormData.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="desc"
          placeholder="Description"
          value={cleanFormData.desc}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={cleanFormData.price}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Item'}
        </button>
      </form>
    </div>
  );
};

export default AddShop;
