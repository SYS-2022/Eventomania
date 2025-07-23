import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/EventDetails.css";

const eventData = [
  {
    id: 1,
    title: "Tech Innovators Summit",
    date: "July 20, 2025",
    time: "10:00 AM - 5:00 PM",
    location: "Silicon Valley",
    category: "Conference",
    description:
      "Join top tech leaders and entrepreneurs at the Tech Innovators Summit to discuss the latest in AI, blockchain, cybersecurity, and more. Network with visionaries and explore cutting-edge tech demos and keynote sessions.",
    imageUrl:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    seats: 100,
  },
  {
    id: 2,
    title: "Art & Creativity Workshop",
    date: "August 5, 2025",
    time: "11:00 AM - 3:00 PM",
    location: "New York",
    category: "Workshop",
    description:
      "Discover your inner artist at this hands-on workshop that explores various mediums including painting, sculpting, and mixed media. Perfect for beginners and experienced artists alike. All materials provided.",
    imageUrl:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    seats: 25,
  },
  {
    id: 3,
    title: "Digital Marketing Webinar",
    date: "September 12, 2025",
    time: "6:00 PM - 8:00 PM",
    location: "Online",
    category: "Webinar",
    description:
      "Attend this virtual webinar led by top marketing experts as they share insights on SEO, social media, paid advertising, and content strategy. Learn how to grow your brand online effectively in 2025.",
    imageUrl:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    seats: 200,
  },
  {
    id: 4,
    title: "Live Music Concert",
    date: "October 30, 2025",
    time: "7:00 PM - 11:00 PM",
    location: "Los Angeles",
    category: "Concert",
    description:
      "Get ready for an electric night of music featuring live performances from top artists across genres. From indie rock to pop to EDM, this concert promises an unforgettable experience under the stars.",
    imageUrl:
      "https://images.unsplash.com/photo-1529243856184-fd5465488984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    seats: 500,
  },
  {
    id: 5,
    title: "Mountain Adventure Trek",
    date: "November 15, 2025",
    time: "8:00 AM - 6:00 PM",
    location: "Colorado",
    category: "Adventure",
    description:
      "Embark on a scenic and challenging trek through the beautiful Colorado mountains. Experience nature, wildlife, and breathtaking views. Guides, safety equipment, and meals are included. Limited slots available.",
    imageUrl:
      "https://images.unsplash.com/photo-1573164574230-6c093ad7e4bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    seats: 15,
  },
  {
    id: 6,
    title: "Business Growth Seminar",
    date: "December 3, 2025",
    time: "9:00 AM - 1:00 PM",
    location: "Chicago",
    category: "Seminar",
    description:
      "Learn proven business scaling strategies from seasoned entrepreneurs and consultants. Topics include market expansion, revenue optimization, team building, and more. Ideal for startups and SMEs.",
    imageUrl:
      "https://images.unsplash.com/photo-1573496267526-08a69e46a409?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    seats: 80,
  },
];

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const found = eventData.find((e) => e.id === parseInt(id));
    setEvent(found);
  }, [id]);

  if (!event) return <div className="loading-msg">Loading event...</div>;

  return (
    <div className="page-body">
        <div className="event-detail-wrapper">
        {/* Banner */}
            <div className="event-banner">
                <img src={event.imageUrl} alt={event.title} />
            </div>

        {/* Title + Category */}
            <div className="event-title-header">
                <div className="title-meta">
                    <h1 className="eventd-title">{event.title}</h1>
                    <span className="badge">{event.category}</span>
                </div>
            </div>

        {/* Two-column layout */}
            <div className="event-columns">
        {/* Overview - Left 70% */}
                <div className="event-overview-box">
                    <h2>Overview</h2>
                        <h4>{event.description}</h4>
                </div>

        {/* Meta Info - Right 25% */}
                <div className="event-meta-box">
                    <p><strong>📍 WHERE:</strong> {event.location}</p>
                    <p><strong>📅 WHEN:</strong> {event.date}</p>
                    <p><strong>🕒 TIME:</strong> {event.time}</p>
                </div>
            </div>

    {/* Action Button */}
            <div className="event-actions">
                <button className="btn-primary">Get Tickets</button>
            </div>
        </div>
    </div>
  );
}

export default EventDetails;
