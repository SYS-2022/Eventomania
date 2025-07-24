import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";
import "../styles/EventDetails.css";

// Dummy data
const eventData = [
  {
    id: 1,
    title: "Tech Innovators Summit",
    date: "July 20, 2025",
    time: "10:00 AM - 5:00 PM",
    location: "Silicon Valley",
    category: "Conference",
    description: "Join top tech leaders and entrepreneurs at the Tech Innovators Summit...",
    imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    seats: 100,
  },
  // ... other dummy events ...
];

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      const localEvent = eventData.find((e) => e.id === parseInt(id));

      if (localEvent) {
        setEvent(localEvent);
        setLoading(false);
      } else {
        // Fetch from Supabase
        const { data, error } = await supabase
          .from("eventData")
          .select("*")
          .eq("id", id)
          .single();

        if (error) {
          console.error("Error fetching event:", error.message);
          setEvent(null);
        } else {
          setEvent(data);
        }
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) return <div className="loading-msg">Loading event...</div>;
  if (!event) return <div className="loading-msg">Event not found.</div>;

  return (
    <div className="page-body">
      <div className="event-detail-wrapper">
        <div className="event-banner">
          <img src={event.imageUrl} alt={event.title} />
        </div>

        <div className="event-title-header">
          <div className="title-meta">
            <h1 className="eventd-title">{event.title}</h1>
            <span className="badge">{event.category}</span>
          </div>
        </div>

        <div className="event-columns">
          <div className="event-overview-box">
            <h2>Overview</h2>
            <h4>{event.description}</h4>
          </div>

          <div className="event-meta-box">
            <p><strong>📍 WHERE:</strong> {event.location}</p>
            <p><strong>📅 WHEN:</strong> {event.date}</p>
            {event.time && <p><strong>🕒 TIME:</strong> {event.time}</p>}
          </div>
        </div>

        <div className="event-actions">
          <button className="btn-primary">Get Tickets</button>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
