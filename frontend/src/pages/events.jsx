import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ Import useNavigate
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './events.css';

const eventData = [
  {
    id: 1,
    img: "https://images.pexels.com/photos/3184436/pexels-photo-3184436.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Startup Meetup",
    desc: "Connect with startups. Explore new ideas.",
    date: "March 10, 2025",
    location: "San Francisco",
    seats: 50,
    category: "conference"
  },
  {
    id: 2,
    img: "https://images.pexels.com/photos/3321797/pexels-photo-3321797.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Creative Art Workshop",
    desc: "Hands-on art session. Materials included.",
    date: "April 18, 2025",
    location: "New York",
    seats: 30,
    category: "workshop"
  },
  // ... other events
];

// Filter Events based on category and date
const filterEvents = (events, category, selectedDate) => {
  return events.filter(event => {
    const matchesCategory = category ? event.category === category : true;
    const matchesDate = selectedDate
      ? new Date(event.date).toDateString() === selectedDate.toDateString()
      : true;
    return matchesCategory && matchesDate;
  });
};

// Memoized Event Card Component for Performance
const EventCard = React.memo(({ event, onViewDetails }) => (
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
      <h3 className="event-title">{event.title}</h3>
      <p className="event-desc">{event.desc}</p>
      <div className="event-buttons">
        <button onClick={() => onViewDetails(event)}>View Details</button>
        <span>Seats: {event.seats}</span>
      </div>
    </div>
  </div>
));

const Events = () => {
  const [category, setCategory] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate(); // ✅ useNavigate hook

  const filteredEvents = filterEvents(eventData, category, selectedDate);

  const handleViewDetails = (event) => {
    navigate(`/events/${event.id}`); // ✅ Navigate to event details
  };

  return (
    <div className="events-container">
      <div className="header-spacer"></div>
      <div className="events-header">
        <h2 className="events-title">Discover Inspiring Events</h2>
      </div>

      {/* Filter Section */}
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
            className={`apply-btn ${isHovered ? 'hovered' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Apply Filters
          </button>
        </div>
      </div>

      {/* Event Cards */}
      <div className="event-container">
        {filteredEvents.map((event, index) => (
          <EventCard event={event} key={index} onViewDetails={handleViewDetails} />
        ))}
      </div>
    </div>
  );
};

export default Events;
