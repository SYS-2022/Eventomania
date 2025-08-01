import React, { useState } from 'react';
import '../styles/about.css';

const features = [
  {
    heading: 'Your Vision, Our Mission.',
    subheading: 'Crafting unforgettable events with precision.',
    description: 'We specialize in transforming ideas into immersive event experiences. From concept to execution, we handle every detail to make your event a seamless success.',
    img: 'https://media.istockphoto.com/id/479977238/photo/table-setting-for-an-event-party-or-wedding-reception.jpg?s=612x612&w=0&k=20&c=yIKLzW7wMydqmuItTTtUGS5cYTmrRGy0rXk81AltdTA='
  },
  {
    heading: 'Tailored Experiences for Every Occasion.',
    subheading: 'Your event deserves the spotlight.',
    description: 'Whether it’s a corporate gathering, a wedding, or a live performance, we create experiences that reflect your brand and your story — beautifully and meaningfully.',
    img: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?cs=srgb&dl=pexels-bertellifotografia-2608517.jpg&fm=jpg'
  },
  {
    heading: 'Innovation Meets Elegance.',
    subheading: 'Reimagining events, one detail at a time.',
    description: 'We blend creativity with strategy to deliver event solutions that are not only stunning but also efficient. From décor to digital integrations, we’ve got it all covered.',
    img: 'https://img.freepik.com/free-photo/couples-celebrating-birthday_23-2149891235.jpg'
  }
];

const testimonials = [
  {
    text: "EventManager made our annual corporate meet unforgettable with flawless execution and attention to detail.",
    name: "Amit Sharma",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    text: "Our wedding was pure perfection—beautiful decor and seamless coordination by EventManager’s team.",
    name: "Riya & Karan Mehra",
    avatar: "https://randomuser.me/api/portraits/women/45.jpg"
  },
  {
    text: "As festival organizers, we loved EventManager’s creativity and professionalism. Can’t wait to work again!",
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
      <h1>About EventManager</h1>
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
      <h2>Why Choose EventManager?</h2>
      <p>
        At EventManager, we believe every event tells a story — your story. Our passion lies in curating experiences that leave lasting impressions,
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
        <textarea
          name="name"
          maxLength="30"
          placeholder="Your Name"
          required
        ></textarea>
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
