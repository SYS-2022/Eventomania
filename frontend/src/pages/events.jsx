import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Events.css'; // Import the CSS file

const Events = () => {
  const [category, setCategory] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleApply = () => {
    console.log('Selected Category:', category);
    console.log('Selected Date:', selectedDate);
  };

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
          {/* Filter Label */}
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

          {/* Apply Filters Button */}
          <button
            className={`apply-btn ${isHovered ? 'hovered' : ''}`}
            onClick={handleApply}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default Events;
