// Events.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/events.css';
import { supabase } from '../supabaseClient';

const EventCard = React.memo(({ event, onViewDetails, userRole }) => (
  <div className="event-card">
    <div
      className="event-image"
      style={{ backgroundImage: `url(${event.img})` }}

    >
      <div className="event-info-overlay">
        <span className="left">
          <i className="fas fa-calendar-alt"></i> {event.date}
        </span>
        <span className="right">
          <i className="fas fa-map-marker-alt"></i> {event.location}
        </span>
      </div>
    </div>
    <div className="event-content">
      <h6 className="event-title">{event.title}</h6>
      <p className="event-desc">{event.desc}</p>
      <div className="event-buttons">
  <button onClick={() => onViewDetails(event)}>View Details</button>
  <span>Seats: {event.seats}</span>
  {userRole === 'admin' && (
    <div className="admin-controls">
      <button className="edit-btn">Edit</button>
      <button className="delete-btn">Delete</button>
    </div>
  )}
</div>
    </div>
  </div>
));

const Events = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const addedEventIds = useRef(new Set()); // to track already added event IDs

  const [eventData, setEventData] = useState([]);

  const [category, setCategory] = useState('');
  const [userRole, setUserRole] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem('role');
    setUserRole(role || '');
  }, []);

  useEffect(() => {
    const newEvent = location.state;
    if (newEvent && !addedEventIds.current.has(newEvent.tempId)) {
      setEventData(prev => [
        ...prev,
        {
          ...newEvent,
          id: prev.length + 1
        }
      ]);
      addedEventIds.current.add(newEvent.tempId);
    }
  }, [location.state]);

  const handleViewDetails = (event) => {
    navigate(`/events/${event.id}`);
  };

  useEffect(() => {
  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from('eventData')
      .select('*');

    if (error) {
      console.error('Error fetching events:', error.message);
    } else {
      setEventData(data);
    }
  };

  fetchEvents();
}, []);

  const filteredEvents = eventData.filter(event => {
    const matchesCategory = category ? event.category === category : true;
    const matchesDate = selectedDate
      ? new Date(event.date).toDateString() === selectedDate.toDateString()
      : true;
    return matchesCategory && matchesDate;
  });

  return (
    <div className="events-container">
      <div className="header-spacer"></div>
      <div className="events-header">
        <h2 className="header-title">Discover Inspiring Events</h2>
      </div>

      <div className="filter-wrapper">
        <div className="filter-group">
          <span className="filter-label">Filter:</span>

          <div className="filter-item">
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="conference">Conference</option>
              <option value="workshop">Workshop</option>
              <option value="webinar">Webinar</option>
              <option value="concert">Concert</option>
              <option value="adventure">Adventure</option>
              <option value="seminar">Seminar</option>
            </select>
          </div>

          <div className="filter-item">
            <DatePicker
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              className="form-control"
              placeholderText="Choose a date"
              dateFormat="MMMM d, yyyy"
            />
          </div>

          <button
            className={`Apply-btn ${isHovered ? 'hovered' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Apply Filters
          </button>

          {userRole === 'admin' && (
            <button
              className="add-event-btns"
              onClick={() => navigate('/add-event')}
            >
              Add Event
            </button>
          )}
        </div>
      </div>

      <div className="event-container">
        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onViewDetails={handleViewDetails}
            userRole={userRole}
          />
        ))}
      </div>
    </div>
  );
};

export default Events;