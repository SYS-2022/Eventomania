import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../styles/EditShop.css';

const EditShop = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    desc: '',
    img: '',
    price: ''
  });

  const [loading, setLoading] = useState(true);
  const [sessionUserId, setSessionUserId] = useState(null);

  // ✅ Fetch session user ID once
  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
        error
      } = await supabase.auth.getUser();

      if (user) {
        setSessionUserId(user.id);
      } else {
        toast.error('You must be logged in to edit items.');
        console.error('Auth error:', error);
        navigate('/login');
      }
    };

    fetchUser();
  }, [navigate]);

  // ✅ Fetch the item by ID
  useEffect(() => {
    const fetchItem = async () => {
      const { data, error } = await supabase
        .from('shopitems')
        .select('*')
        .eq('id', parseInt(id))
        .single();

      if (error || !data) {
        toast.error('Error loading item');
        console.error('Fetch error:', error);
      } else {
        setFormData({
          title: data.title || '',
          desc: data.desc || '',
          img: data.img || '',
          price: data.price?.toString() || '',
        });
      }

      setLoading(false);
    };

    fetchItem();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const parsedId = parseInt(id);
    const parsedPrice = parseFloat(formData.price);

    if (!sessionUserId) {
      toast.error('User not authenticated.');
      return;
    }

    // ✅ Do not update `user_id` during edit — keep it as it is
    const { error } = await supabase
      .from('shopitems')
      .update({
        title: formData.title,
        desc: formData.desc,
        img: formData.img,
        price: parsedPrice,
      })
      .eq('id', parsedId);

    if (error) {
      toast.error('Failed to update item.');
      console.error('Update error:', error);
    } else {
      toast.success('Item updated!');
      navigate('/shop');
    }
  };

  return (
    <div className="edit-shop-form">
      <h2>Edit Shop Item</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            required
          />
          <textarea
            name="desc"
            value={formData.desc}
            onChange={handleChange}
            placeholder="Description"
            required
          />
          <input
            type="url"
            name="img"
            value={formData.img}
            onChange={handleChange}
            placeholder="Image URL"
            required
          />
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            required
          />
          <button type="submit">Update Item</button>
        </form>
      )}
      <ToastContainer />
    </div>
  );
};

export default EditShop;
