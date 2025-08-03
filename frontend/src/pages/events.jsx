// Events.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/events.css';
import { supabase } from '../supabaseClient';

// EventCard component (no changes needed here as it already calls onViewDetails)
const EventCard = React.memo(({ event, onViewDetails, onEdit, onDelete, userRole }) => {
  console.log("Image URL:", event.img);
  return (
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
          {/* This button will trigger navigation to the detailed event page */}
          <button classname="view"onClick={() => onViewDetails(event)}>View Details</button>
          <span>Seats: {event.seats}</span>
          {userRole === 'admin' && (
            <div className="admin-controls">
              <button className="edit-btn" onClick={() => onEdit(event)}>Edit</button>
              <button className="delete-btn" onClick={() => onDelete(event.id)}>Delete</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

const Events = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const addedEventIds = useRef(new Set()); // Used for handling new events added via state

  const [eventData, setEventData] = useState([]);
  const [category, setCategory] = useState('');
  const [userRole, setUserRole] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const fetchUserRole = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        console.error('Error fetching user:', error.message);
        return;
      }

      const role = user?.user_metadata?.role || 'user'; // fallback role
      setUserRole(role);
    };

    fetchUserRole();
  }, []);


  useEffect(() => {
    // This logic is for dynamically adding a new event to the list
    // after it's been created (e.g., from an 'Add Event' form).
    const newEvent = location.state?.newEvent; // Access the newEvent property
    if (newEvent && !addedEventIds.current.has(newEvent.tempId || newEvent.id)) {
      setEventData(prev => {
        // Check if event already exists by id to prevent duplicates if id is already set
        const existingEvent = prev.find(e => e.id === newEvent.id);
        if (existingEvent) {
          return prev.map(e => e.id === newEvent.id ? newEvent : e); // Update if exists
        }
        addedEventIds.current.add(newEvent.tempId || newEvent.id);
        return [...prev, newEvent]; // Add new event
      });
      // Clear the state after processing to prevent re-adding on re-render
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate, eventData]); // Added eventData to dependency array for re-evaluation


  // Navigation to the detailed event page
  const handleViewDetails = (event) => {
    // We pass the event ID in the URL. The EventPage component will fetch details using this ID.
    navigate(`/events/${event.id}`);
  };

  const handleEdit = (event) => {
    navigate(`/edit-event/${event.id}`, { state: event });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this event?');
    if (!confirmDelete) return;

    const { error } = await supabase
      .from('eventData')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting event:', error.message);
    } else {
      setEventData((prev) => prev.filter((event) => event.id !== id));
      alert('Event deleted successfully');
    }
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
  const handleShowFavorites = async () => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();
  
    if (userError || !user) {
      alert("Please log in to view favorites.");
      return;
    }
  
    const { data: favorites, error } = await supabase
      .from('favorites')
      .select('event_id')
      .eq('user_id', user.id); // Filter for current user
  
    if (error) {
      console.error("Error fetching favorites:", error);
      return;
    }
  
    const eventIds = favorites.map(fav => fav.event_id);
  
    const { data: events, error: eventError } = await supabase
      .from('eventData')
      .select('*')
      .in('id', eventIds);
  
    if (eventError) {
      console.error("Error fetching favorite events:", eventError);
    } else {
      setEventData(events);
    }
  };

  return (
    <div className="events-container">
      <div className="header-spacer"></div>
      <div className="events-header">
        <h2 className="header-title">Discover Inspiring Events</h2>
      </div>

      <div className="filter-wrapper">
        <div className="filter-group">
          <span className="filter-label">Filter:</span>
          <div className="favorite-button-wrapper">
          </div>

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
        <button className="applyy-btn" onClick={handleShowFavorites}>❤️ Favorite</button>
      </div>
      
      

      <div className="event-container">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onViewDetails={handleViewDetails}
              onEdit={handleEdit}
              onDelete={handleDelete}
              userRole={userRole}
            />
          ))
        ) : (
          <p>No events found for the selected filters.</p>
        )}
      </div>
    </div>
  );
};

export default Events;