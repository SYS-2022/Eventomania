
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient'; // Make sure this path is correct
import '../styles/EventDetails.css'; // You'll create this CSS file
import { toast } from 'react-toastify';

const EventDetails = () => {
  const { id } = useParams(); // Get the event ID from the URL parameter
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEventDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error } = await supabase
          .from('eventData') // Assuming your table name is 'eventData'
          .select('*')
          .eq('id', id)
          .single(); // Use .single() to get a single row

        if (error) {
          throw error;
        }
        if (data) {
          setEvent(data);
        } else {
          setError('Event not found.');
        }
      } catch (err) {
        console.error('Error fetching event details:', err.message);
        setError('Failed to load event details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEventDetails();
    }
  }, [id]); // Re-fetch if the ID in the URL changes
  const handleAddToFavorites = async () => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();
  
    if (userError || !user) {
      toast.warning("Please log in to add to favorites.");
      return;
    }
  
    try {
      const { data: existingFav, error: fetchError } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', user.id)
        .eq('event_id', event.id)
        .maybeSingle(); // replaces .single() to allow null without error
  
      if (fetchError) {
        console.error("Error checking favorites:", fetchError);
        toast.error("Something went wrong while checking favorites.");
        return;
      }
  
      if (existingFav) {
        toast.info("This event is already in your favorites ❤️");
        return;
      }
  
      const { error: insertError } = await supabase
        .from('favorites')
        .insert([{ user_id: user.id, event_id: event.id }]);
  
      if (insertError) {
        console.error("Error adding to favorites:", insertError);
        toast.error("Failed to add to favorites.");
      } else {
        toast.success("Added to favorites ❤️");
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      toast.error("Something went wrong.");
    }
  };
  if (loading) {
    return <div className="event-detail-loading">Loading event details...</div>;
  }

  if (error) {
    return <div className="event-detail-error">Error: {error}</div>;
  }

  if (!event) {
    return <div className="event-detail-not-found">Event not found.</div>;
  }
console.log("Image URL:", event.img);
  // --- Render the detailed event page content ---
  
return (
  <div>
    <div className="event-page-container">
      {/* Background Image Section (Adjust as per your Dribbble design) */}
      <div
        className="background-image-section overlay"
        style={{
          backgroundImage: `url(${event.img || 'https://via.placeholder.com/1200x300.png?text=Event+Banner'})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '300px',
          width: '100%',
        }}
      >
      </div>
    </div>

    <div className="event-content-wrapper">
      <div className="main-content-area">
        <div className="event-header-section">
          <h1>{event.title}</h1>
          <div className="event-meta">
            <div className="meta-item">
              <i className="fas fa-calendar-alt"></i>
              <span>Date</span>
              <p>{event.date}</p>
            </div>
            <div className="meta-item">
              <i className="fas fa-clock"></i>
              <span>Time</span>
              <p>{event.time || 'Not specified'}</p> {/* Assuming 'time' might be in your event object */}
            </div>
            <div className="meta-item address">
              <i className="fas fa-map-marker-alt"></i>
              <span>Location</span>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {event.location}
              </a>
            </div>
          </div>
          <div className="share-friends">
            <span>Share With Friends</span>
            <div className="social-icons">
              {/* Replace with actual share links, using event.title and event.location for example */}
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`} target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(event.title + ' at ' + event.location)}&url=${window.location.href}`} target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
              <a href={`mailto:?subject=${encodeURIComponent('Check out this event: ' + event.title)}&body=${encodeURIComponent('Find more details here: ' + window.location.href)}`}><i className="fas fa-envelope"></i></a>
              <button onClick={() => navigator.clipboard.writeText(window.location.href).then(() => alert('Link copied!'))}><i className="fas fa-link"></i></button>
            </div>
          </div>
        </div>

        <div className="event-details-section">
          <h2>Events Details</h2>
          <p>{event.desc}</p> {/* Assuming 'desc' is your description */}
          <div className="event-meta-boxes">
            <div className="info-box">
              <span className="label">Category:</span>
              <span className="value">{event.category}</span>
            </div>
            <div className="info-box">
              <span className="label">Available Seats:</span>
              <span className="value">{event.seats}</span>
            </div>
          </div>
        </div>

        {/* If you have 'photos' or 'videos' fields in your Supabase table */}
        {/* You'll need to adapt this section based on how you store them */}
        {event.photos && event.photos.length > 0 && (
          <div className="event-photos-videos-section">
            <h2>Event Photos And Videos</h2>
            <div className="media-gallery">
              {event.photos.map((photoUrl, index) => (
                <div key={index} className="media-item">
                  <img src={photoUrl} alt={`Event Photo ${index + 1}`} />
                </div>
              ))}
              {/* Add video rendering if you have video URLs in your data */}
            </div>
          </div>
        )}
      </div>

      <div className="sidebar-area">
        <div className="subscribe-section">
          <h3>Subscribe Now</h3>
          <p>Click to Add to your List</p>
          {/* Implement Add to Calendar logic here (e.g., using 'add-to-calendar-button' library) */}
          <button className="add-to-calendar-btn"onClick={handleAddToFavorites}>❤️ Add to Favorites</button>
          <div className="or-divider">OR</div>
          <p>Scan QR with your phone and you will subscribe automatically</p>
          {/* You'll need a way to generate or store QR codes.
              For demonstration, let's use a placeholder or a static one. */}
          <img src={'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + encodeURIComponent(window.location.href)} alt="QR Code" className="qr-code" />
        </div>

        {/* Assuming you have organizer details in your event object or linked */}
        {event.organizer && (
          <div className="organizer-info-section">
            <h3>Event Organizer</h3>
            <div className="organizer-card">
              <img
                src={event.organizer.profilePic || 'https://via.placeholder.com/50'}
                alt="Organizer Profile"
                className="organizer-profile-pic"
              />
              <h4>{event.organizer.name}</h4>
            </div>
            <div className="organizer-contact">
              {event.organizer.phone && <><p>Phone Number</p><a href={`tel:${event.organizer.phone}`}>{event.organizer.phone}</a></>}
              {event.organizer.email && <><p>Email</p><a href={`mailto:${event.organizer.email}`}>{event.organizer.email}</a></>}
              {event.organizer.website && <><p>Website</p><a href={event.organizer.website} target="_blank" rel="noopener noreferrer">{event.organizer.website}</a></>}
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);
};

export default EventDetails;