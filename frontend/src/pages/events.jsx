import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './events.css';

const eventData = [
  {
    img: "https://images.pexels.com/photos/3184436/pexels-photo-3184436.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Startup Meetup",
    desc: "Connect with startups. Explore new ideas.",
    date: "March 10, 2025",
    location: "San Francisco",
    seats: 50,
    category: "conference"
  },
  {
    img: "https://images.pexels.com/photos/3321797/pexels-photo-3321797.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Creative Art Workshop",
    desc: "Hands-on art session. Materials included.",
    date: "April 18, 2025",
    location: "New York",
    seats: 30,
    category: "workshop"
  },
  {
    img: "https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Mountain Hiking Trip",
    desc: "Hike scenic trails. Enjoy the fresh air.",
    date: "May 25, 2025",
    location: "Rocky Mountains",
    seats: 15,
    category: "adventure"
  },
  {
    img: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Tech Conference 2025",
    desc: "Latest tech insights. Networking galore.",
    date: "June 12, 2025",
    location: "Silicon Valley",
    seats: 200,
    category: "conference"
  },
  {
    img: "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Business Seminar",
    desc: "Top CEOs speak. Learn strategies.",
    date: "July 8, 2025",
    location: "London",
    seats: 80,
    category: "seminar"
  },
  {
    img: "https://images.pexels.com/photos/3184160/pexels-photo-3184160.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Photography Walk",
    desc: "Capture stunning shots. Learn tips.",
    date: "August 14, 2025",
    location: "Paris",
    seats: 20,
    category: "workshop"
  },
];

const handleViewDetails = (event) => {
  alert(`Redirecting to details of: ${event.title}`);
};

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
const EventCard = React.memo(({ event }) => (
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
        <button onClick={() => handleViewDetails(event)}>View Details</button>
        <span>Seats: {event.seats}</span>
      </div>
    </div>
  </div>
));

const Events = () => {
  const [category, setCategory] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const filteredEvents = filterEvents(eventData, category, selectedDate);

  return (
    <div className="events-container">

      {/* Spacer between navbar and header */}
      <div className="header-spacer"></div>

      {/* Header Section */}
      <div className="events-header">
        <h2 className="events-title">Discover Inspiring Events</h2>
      </div>

      {/* Filter Section */}
      <div className="filter-wrapper">
        <div className="filter-group">
          <span className="filter-label">Filter:</span>

          {/* Category Dropdown */}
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

          {/* Date Picker */}
          <div className="filter-item">
            <DatePicker
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              className="form-control"
              placeholderText="Choose a date"
              dateFormat="MMMM d, yyyy"
            />
          </div>

          {/* Apply Button */}
          <button
            className={`apply-btn ${isHovered ? 'hovered' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => {
              console.log('Selected Category:', category);
              console.log('Selected Date:', selectedDate);
            }}
          >
            Apply Filters
          </button>
        </div>
      </div>

      {/* Event Cards */}
      <div className="event-container">
        {filteredEvents.map((event, index) => (
          <EventCard event={event} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Events;
