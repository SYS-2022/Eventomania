import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../styles/EditShop.css';

const EditShop = () => {
  const { id } = useParams(); // get shop item ID from URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    desc: '',
    img: '',
    price: ''
  });

  useEffect(() => {
    const fetchItem = async () => {
      const { data, error } = await supabase
        .from('shopitems')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        toast.error("Error loading item");
        console.error(error);
      } else {
        setFormData(data);
      }
    };

    fetchItem();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { error } = await supabase
      .from('shopitems')
      .update({
        title: formData.title,
        desc: formData.desc,
        img: formData.img,
        price: parseFloat(formData.price),
      })
      .eq('id', id);

    if (error) {
      toast.error("Failed to update item.");
      console.error(error);
    } else {
      toast.success("Item updated!");
      navigate('/shop');
    }
  };

  return (
    <div className="edit-shop-form">
      <h2>Edit Shop Item</h2>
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
      <ToastContainer />
    </div>
  );
};

export default EditShop;
