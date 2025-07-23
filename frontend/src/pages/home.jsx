import React from "react";
import "../styles/Home.css";

function Home() {
  return (
    <>
      <Carousel />
      <HeroSection />
      <CustomCards />
      <PortfolioSection />
      <GallerySection />
      <HowWeWork />
      <CardItem />
      <ContactSection />
    </>
  );
}

function Carousel() {
  return (
    <div id="myCarousel" className="carousel slide carousel-fade mb-5" data-bs-ride="carousel">
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" className="active" />
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="1" />
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2" />
      </div>
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img
            src="https://www.weddingsutra.com/images/Vendor_Images/Wedding_Planners/q-events/q-events%20(11).jpg"
            className="d-block w-100 custom-carousel-img"
            alt="Wedding"
          />
          <div className="carousel-overlay"></div>
          <div className="carousel-caption caption-center">
            <h1>Crafting Moments, Creating Magic</h1>
            <p>Turning your dream wedding into an unforgettable reality.</p>
            <a className="btn btn-lg btn-primary" href="#">Learn More</a>
          </div>
        </div>
        <div className="carousel-item">
          <img
            src="https://wtop.com/wp-content/uploads/2017/05/ThinkstockPhotos-526833490.jpg"
            className="d-block w-100 custom-carousel-img"
            alt="Music Event"
          />
          <div className="carousel-overlay"></div>
          <div className="carousel-caption caption-center">
            <h1>Feel the Beat. Live the Moment.</h1>
            <p>Step into the sound. The energy is all yours.</p>
            <a className="btn btn-lg btn-primary" href="#">Get Started</a>
          </div>
        </div>
        <div className="carousel-item">
          <img
            src="https://cdn.firstcry.com/education/2022/12/29111202/101-Of-Planning-An-Unforgettable-Kids-Birthday-Party.jpg"
            className="d-block w-100 custom-carousel-img"
            alt="Birthday"
          />
          <div className="carousel-overlay"></div>
          <div className="carousel-caption caption-center">
            <h1>Where Every Birthday Becomes an Adventure!</h1>
            <p>Making your child's special day full of joy and magic.</p>
            <a className="btn btn-lg btn-primary" href="#">Browse Gallery</a>
          </div>
        </div>
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" />
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="hero-section">
      <div className="container px-5">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <h1 className="display-4 fw-bold mb-3">Make Every Event Unforgettable</h1>
            <p className="lead">
              From weddings to concerts, we turn moments into memories with creative excellence.
            </p>
            <div className="d-grid gap-2 d-md-flex mt-3">
              <button className="btn btn-light btn-lg px-4 me-md-2">Explore Services</button>
              <button className="btn btn-outline-light btn-lg px-4">Get a Quote</button>
            </div>
          </div>
          <div className="col-md-6 mt-4 mt-md-0 text-center">
            <img
              src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=80"
              alt="Event illustration"
              className="img-fluid rounded-4 shadow-lg hero-img"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomCards() {
  const cards = [
    {
      title: "Elegant Wedding Events",
      location: "Paris",
      duration: "3 days",
      imageUrl: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Live Music Concerts",
      location: "New York",
      duration: "1 night",
      imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Kids Birthday Party",
      location: "San Francisco",
      duration: "1 day",
      imageUrl: "https://images.unsplash.com/photo-1508176338-0a376a1e0b05?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="container-fluid px-0 py-5" id="custom-cards">
      <h2 className="pb-2 border-bottom text-center">Custom cards</h2>
      <div className="row row-cols-1 row-cols-lg-3 g-4 px-4">
        {cards.map((card, index) => (
          <div className="col" key={index}>
            <div className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
              style={{
                backgroundImage: `url(${card.imageUrl})`
              }}>
              <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
                <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">{card.title}</h3>
                <ul className="d-flex list-unstyled mt-auto">
                  <li className="me-auto">
                    <img
                      src="https://github.com/twbs.png"
                      alt="Bootstrap"
                      width="32"
                      height="32"
                      className="rounded-circle border border-white"
                    />
                  </li>
                  <li className="d-flex align-items-center me-3">📍 <small className="ms-2">{card.location}</small></li>
                  <li className="d-flex align-items-center">📅 <small className="ms-2">{card.duration}</small></li>
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioSection() {
  return (
    <div className="portfolio-section">
      <div className="portfolio-overlay"></div>
      <div className="portfolio-text">
        <h2>Our Portfolio</h2>
        <p>
          A diverse collection of events, ranging from sophisticated soirees to vibrant and energetic gatherings. 
          Our events cater to every occasion and guest, ensuring a unique and memorable experience for all.
        </p>
      </div>
    </div>
  );
}

function GallerySection() {
  const galleryImages = [
    "https://capturely.com/wp-content/uploads/events-carousel-15.webp",
    "https://dream-craft-event.web.app/assets/portfolio3-RQfNcWVr.jpg",
    "https://images.unsplash.com/photo-1665607438186-7755c7f4dd30?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGV2ZW50JTIwdmVudWV8ZW58MHx8MHx8fDA%3D",
    "https://partyslate.imgix.net/companies-cover-image/58631/image-9ae78e78-4ff5-4cee-8f51-0cf05b3fc49c.jpg?ixlib=js-2.3.2&auto=compress%2Cformat&bg=fff",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHu_oi79pWGstKxwG3JefNK8RxJ7u0d_hSTA&s",
    "https://fashion-balloons.com/wp-content/uploads/2024/10/5-Unique-Balloon-Centerpieces-for-Corporate-Events-2.jpeg",
    "https://partynowtampa.com/wp-content/uploads/2024/04/corporate-balloon-decoration-1.webp",
    "https://www.jantadecorators.com/wp-content/uploads/2025/05/Event-Planning.jpeg",
    "https://livescope.co/wp-content/uploads/live-music-2023-1024x683.jpg",
  ];

  return (
    <div className="gallery-section">
      <h2>
        Our <span>Gallery</span>
      </h2>
      <div className="gallery-grid">
        {galleryImages.map((img, index) => (
          <img src={img} alt={`gallery-${index}`} key={index} />
        ))}
      </div>
    </div>
  );
}


function HowWeWork() {
  return (
    <div className="howwework-section">
      <h3>How We Work</h3>
      <p>
      At the heart of every memorable event lies thoughtful planning, elegant design, and genuine passion.
Whether it’s a wedding, corporate gala, or milestone celebration, we bring creativity and precision
to turn your vision into an extraordinary experience — where every detail matters and every moment feels magical.
      </p>
      <button className="watch-btn">WATCH VIDEO</button>
    </div>
  );
}


function CardItem() {
  const cards = [
    {
      title: "Event Planning",
      description: "Expert coordination from start to finish for weddings, parties, and more.",
      label: "Plan"
    },
    {
      title: "Venue Design",
      description: "Transform spaces with beautiful decor and lighting tailored to your theme.",
      label: "Design"
    },
    {
      title: "Artist Booking",
      description: "From DJs to performers, we book top talent to light up your event.",
      label: "Book"
    }
  ];

  return (
    <div className="carditem-section">
      <div className="carditem-container">
        {cards.map((card, index) => (
          <div className="carditem-box" key={index}>
            <div className="carditem-icon">{card.label}</div>
            <h4 className="carditem-title">{card.title}</h4>
            <p className="carditem-description">{card.description}</p>
            <button className="btn btn-outline-primary mt-4">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}
function ContactSection() {
  return (
    <div className="contact-section">
      <div className="contact-heading">
        <h2>Contact Us</h2>
      </div>
      <div className="contact-container">
        <div className="contact-left">
         
          <h3>Address</h3>
          <p><strong>+880 1682 872654</strong><br />Book online or call</p>
          <p><strong>contact@EventManager.com</strong><br />Send us an email or use contact form</p>
          <p><strong>Our address</strong><br />Bangalore, Karnataka<br />India</p>
        </div>
        <div className="contact-right">
          <h3>SEND US A MESSAGE</h3>
          <form>
            <label>Your email</label>
            <input type="email" placeholder="Enter your email" required />

            <label>Subject</label>
            <input type="text" placeholder="Let us know how we can help you" required />

            <label>Your message</label>
            <textarea placeholder="Leave a message..." rows="5" required></textarea>

            <button type="submit" className="send-btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Home;
