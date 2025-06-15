import React, { useState } from 'react';
import './About.css';

const features = [
  {
    heading: 'First featurette heading.',
    subheading: 'It’ll blow your mind.',
    description: 'Some great placeholder content for the first featurette here. Imagine some exciting prose here.',
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
  },
  {
    heading: 'Oh yeah, it’s that good.',
    subheading: 'See for yourself.',
    description: 'Another featurette? Of course. More placeholder content here to give you an idea of how this layout would work.',
    img: 'https://images.unsplash.com/photo-1521334884684-d80222895322?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
  },
  {
    heading: 'Third amazing feature.',
    subheading: 'Unbelievable.',
    description: 'This is some more placeholder content for the third featurette. Making things look good.',
    img: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
  }
];

const testimonials = [
  {
    text: "DreamCraft made our annual corporate meet unforgettable with flawless execution and attention to detail.",
    name: "Amit Sharma",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    text: "Our wedding was pure perfection—beautiful decor and seamless coordination by DreamCraft’s team.",
    name: "Riya & Karan Mehra",
    avatar: "https://randomuser.me/api/portraits/women/45.jpg"
  },
  {
    text: "As festival organizers, we loved DreamCraft’s creativity and professionalism. Can’t wait to work again!",
    name: "Priya Nair",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    text: "Great service and smooth coordination—highly recommend for any event.",
    name: "John Doe",
    avatar: "https://randomuser.me/api/portraits/men/52.jpg"
  },
  {
    text: "Perfect for intimate gatherings—personal and attentive service.",
    name: "Jane Smith",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg"
  },
  {
    text: "Solid team and seamless experience overall—thank you!",
    name: "Michael Lee",
    avatar: "https://randomuser.me/api/portraits/men/74.jpg"
  }
];

// Featurettes Section
const FeatureSection = () => (
  <div className="about-page">
    <header className="header">
      <h1>About Event Management</h1>
      <p>Turning Imagination into Reality</p>
    </header>

    <section className="featurettes-container">
      {features.map((feature, index) => (
        <div className={`featurette ${index % 2 !== 0 ? 'reverse' : ''}`} key={index}>
          <div className="text">
            <h2>{feature.heading} <span>{feature.subheading}</span></h2>
            <p>{feature.description}</p>
          </div>
          <div className="image">
            <img src={feature.img} alt={`Feature ${index + 1}`} />
          </div>
        </div>
      ))}
    </section>

    <section className="about-event">
      <h2>Why Choose Event Management?</h2>
      <p>
        At Event Management, we believe every event tells a story — your story. Our passion lies in curating experiences that leave lasting impressions,
        whether it's an elegant corporate gala, an energetic festival, or an intimate private celebration.
        Our team blends creativity with precision planning to craft events that are memorable, seamless, and reflective of your unique vision.
        Partner with us, and transform your ideas into extraordinary moments.
      </p>
    </section>
  </div>
);

// Testimonials Section
const TestimonialSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsToShow = 3;
  const total = testimonials.length;

  const change = (dir) =>
    setCurrentIndex((idx) => (idx + dir * itemsToShow + total) % total);

  const visible = Array.from({ length: itemsToShow }, (_, i) =>
    testimonials[(currentIndex + i) % total]
  );

  return (
    <div className="testimonial-container">
      <h2 className="testimonial-title">TESTIMONIALS</h2>
      <p className="testimonial-subtitle">What Our Clients Say</p>
      <div className="testimonial-carousel">
        <button className="arrow left-arrow" onClick={() => change(-1)}>‹</button>
        <div className="testimonial-wrapper">
          {visible.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <img className="testimonial-avatar" src={t.avatar} alt={t.name} />
              <p className="testimonial-text">"{t.text}"</p>
              <p className="testimonial-name">― {t.name}</p>
            </div>
          ))}
        </div>
        <button className="arrow right-arrow" onClick={() => change(1)}>›</button>
      </div>
      <div className="dots">
        {Array.from({ length: Math.ceil(total / itemsToShow) }, (_, i) => (
          <span
            key={i}
            className={`dot ${i === Math.floor(currentIndex / itemsToShow) ? 'active' : ''}`}
            onClick={() => setCurrentIndex(i * itemsToShow)}
          />
        ))}
      </div>
    </div>
  );
};

// Feedback Form Section
const FeedbackForm = () => {
  const [rating, setRating] = useState(0);

  const handleRating = (index) => setRating(index);

  return (
    <div className="feedback-section">
      <h2 className="feedback-title">Give Us Your Feedback</h2>
      <form className="feedback-form">
        <div className="rating">
          <label>Ratings</label>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleRating(index)}
                className={`star ${rating >= index ? 'active' : ''}`}
              >
                ★
              </button>
            ))}
          </div>
          <input type="hidden" name="rating" value={rating} />
        </div>
        <label>Name</label>
        <textarea
          name="name"
          maxLength="30"
          placeholder="Your Name"
          required
        ></textarea>

        <label>Write review</label>
        <textarea
          name="text"
          maxLength="200"
          placeholder="Write a review..."
          required
        ></textarea>

        <input type="submit" value="Add Review" className="submit-btn" />
      </form>
    </div>
  );
};

// About Page Main
const About = () => (
  <>
    <FeatureSection />
    <TestimonialSection />
    <FeedbackForm />
  </>
);

export default About;
