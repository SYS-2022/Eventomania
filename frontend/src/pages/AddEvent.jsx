import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import '../styles/addEvent.css';

const AddEvent = () => {
  const [formData, setFormData] = useState({
    title: '',
    desc: '',
    date: '',
    time: '',
    location: '',
    seats: '',
    category: '',
    img: '',
    photos: '',
    organizerName: '',
    organizerPhone: '',
    organizerEmail: '',
    organizerWebsite: '',
    organizerProfilePic: ''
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
      const {
        data: { user },
        error: userError
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      const payload = {
        title: formData.title,
        desc: formData.desc,
        date: formData.date,
        time: formData.time,
        location: formData.location,
        seats: parseInt(formData.seats),
        category: formData.category,
        img: formData.img,
        photos: formData.photos
          ? formData.photos.split(',').map((url) => url.trim())
          : [],
        organizer: {
          name: formData.organizerName,
          phone: formData.organizerPhone,
          email: formData.organizerEmail,
          website: formData.organizerWebsite,
          profilePic: formData.organizerProfilePic
        },
        user_id: user.id
      };

      console.log('Submitting payload:', payload);
      console.log("user_id being passed:", user.id);

      const { data, error } = await supabase
        .from('eventData')
        .insert([payload])
        .select();

      if (error) throw error;

      if (data && data.length > 0) {
        navigate(`/events/${data[0].id}`);
      } else {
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
        <input type="text" name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />
        <textarea name="desc" placeholder="Description" value={formData.desc} onChange={handleChange} required />
        <input type="date" name="date" value={formData.date} onChange={handleChange} required />
        <input type="text" name="time" placeholder="Time (e.g., 6:30 PM)" value={formData.time} onChange={handleChange} />
        <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
        <input type="number" name="seats" placeholder="Available Seats" value={formData.seats} onChange={handleChange} required />

        <select name="category" value={formData.category} onChange={handleChange} required>
          <option value="">Select Category</option>
          <option value="conference">Conference</option>
          <option value="workshop">Workshop</option>
          <option value="webinar">Webinar</option>
          <option value="concert">Concert</option>
          <option value="adventure">Adventure</option>
          <option value="seminar">Seminar</option>
        </select>

        <input type="text" name="img" placeholder="Main Image URL" value={formData.img} onChange={handleChange} required />
        <input type="text" name="photos" placeholder="Photo URLs (comma-separated)" value={formData.photos} onChange={handleChange} />

        <h3>Organizer Info</h3>
        <input type="text" name="organizerName" placeholder="Organizer Name" value={formData.organizerName} onChange={handleChange} />
        <input type="text" name="organizerPhone" placeholder="Organizer Phone" value={formData.organizerPhone} onChange={handleChange} />
        <input type="email" name="organizerEmail" placeholder="Organizer Email" value={formData.organizerEmail} onChange={handleChange} />
        <input type="text" name="organizerWebsite" placeholder="Organizer Website" value={formData.organizerWebsite} onChange={handleChange} />
        <input type="text" name="organizerProfilePic" placeholder="Organizer Profile Pic URL" value={formData.organizerProfilePic} onChange={handleChange} />

        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Event'}
        </button>
      </form>
    </div>
  );
};

export default AddEvent;
