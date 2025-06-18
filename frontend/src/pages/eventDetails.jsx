import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./EventDetails.css";

const eventData = [
  {
    id: 1,
    title: "Summer Beats Festival",
    date: "2025-07-15",
    time: "6:00 PM",
    location: "Mumbai, India",
    category: "Music",
    description:
      "An electrifying evening of music, food, and fun. Join us for the Summer Beats Festival featuring top DJs, live bands, and more!",
    imageUrl:
      "https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=1350&q=80",
  }, 
]
function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    // Replace this with real API call later
    const found = eventData.find((e) => e.id === id);
    setEvent(found);
  }, [id]);

  if (!event) return <div className="loading-msg">Loading event...</div>;

  return (
    <div className="event-detail-container">
      <div className="event-header">
        <img src={event.imageUrl} alt={event.title} className="event-image" />
        <div className="event-info">
          <h1 className="event-title">{event.title}</h1>
          <p className="event-meta">
            📍 {event.location} | 📅 {event.date} | 🕒 {event.time}
          </p>
          <span className="event-category">{event.category}</span>
        </div>
      </div>

      <div className="event-description">
        <h3>About the Event</h3>
        <p>{event.description}</p>
      </div>

      <div className="event-footer">
        <button className="btn-primary">Bookmark Event</button>
        <button className="btn-outline">Back to Events</button>
      </div>
    </div>
  );
}

export default EventDetails;

