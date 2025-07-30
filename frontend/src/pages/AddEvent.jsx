// AddEvent.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import '../styles/addEvent.css'; // Make sure this CSS exists!

const AddEvent = () => {
  const [formData, setFormData] = useState({
    title: '',
    desc: '',
    date: '',
    location: '',
    seats: '',
    category: '',
    img: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;
    setLoading(true);
    setError(null);

    try {
      // Parse seat count as integer
      const payload = {
        ...formData,
        seats: parseInt(formData.seats),
        // Ensure date is in a format Supabase expects (e.g., 'YYYY-MM-DD')
        // If formData.date is already 'YYYY-MM-DD' from the input type="date", it's fine.
        // If not, you might need a conversion here.
      };

      console.log('Submitting event to Supabase:', payload);

      const { data, error } = await supabase
        .from('eventData')
        .insert([payload])
        .select(); // <--- IMPORTANT: Add .select() to get the inserted data back!

      if (error) {
        throw error;
      }

      console.log('Supabase insert successful, data:', data);

      if (data && data.length > 0) {
        // Pass the new event data nested under 'newEvent'
        navigate('/events', { state: { newEvent: data[0] } }); // <--- FIX HERE
      } else {
        // This case should ideally not happen if .insert().select() is successful
        // but as a fallback, navigate without state.
        navigate('/events');
      }
    } catch (err) {
      console.error('Insert error:', err.message || err);
      setError('Failed to add event: ' + (err.message || 'Unknown error.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-event-container">
      <h2>Add New Event</h2>

      {error && <div className="error-message">{error}</div>}

      <form className="add-event-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="desc"
          placeholder="Description"
          value={formData.desc}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="seats"
          placeholder="Available Seats"
          value={formData.seats}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="conference">Conference</option>
          <option value="workshop">Workshop</option>
          <option value="webinar">Webinar</option>
          <option value="concert">Concert</option>
          <option value="adventure">Adventure</option>
          <option value="seminar">Seminar</option>
        </select>

        <input
          type="text"
          name="img"
          placeholder="Image URL"
          value={formData.img}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Event'}
        </button>
      </form>
    </div>
  );
};

export default AddEvent;