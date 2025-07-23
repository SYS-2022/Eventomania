// AddEvent.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/addEvent.css';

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

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    // Get existing events from localStorage
    const existingEvents = JSON.parse(localStorage.getItem('events')) || [];
  
    const newEvent = {
      ...formData,
      id: existingEvents.length + 1,
    };
  
    const updatedEvents = [...existingEvents, newEvent];
  
    // Save updated events to localStorage
    localStorage.setItem('events', JSON.stringify(updatedEvents));
  
    // Redirect to Events and pass newEvent (optional, for further use)
    navigate('/events', { state: newEvent });
  };
  

  return (
    <div className="add-event-container">
      <h2>Add New Event</h2>
      <form className="add-event-form" onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Title" onChange={handleChange} required />
        <textarea name="desc" placeholder="Description" onChange={handleChange} required />
        <input type="date" name="date" onChange={handleChange} required />
        <input type="text" name="location" placeholder="Location" onChange={handleChange} required />
        <input type="number" name="seats" placeholder="Available Seats" onChange={handleChange} required />
        <select name="category" onChange={handleChange} required>
          <option value="">Select Category</option>
          <option value="conference">Conference</option>
          <option value="workshop">Workshop</option>
          <option value="webinar">Webinar</option>
          <option value="concert">Concert</option>
          <option value="adventure">Adventure</option>
          <option value="seminar">Seminar</option>
        </select>
        <input type="text" name="img" placeholder="Image URL" onChange={handleChange} required />
        <button type="submit">Create Event</button>
      </form>
    </div>
  );
};

export default AddEvent;
