import React from "react";
import "./Home.css"; // Keep the styles in this file

function Home() {
  return (
    <>
      <Carousel />
      <HeroSection />
      <CustomCards />
      <CardItem />
    </>
  );
}

// 1️⃣ Carousel Component
function Carousel() {
  return (
    <div id="myCarousel" className="carousel slide carousel-fade mb-5" data-bs-ride="carousel">
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" className="active" />
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="1" />
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2" />
      </div>

      <div className="carousel-inner">
        <div className="carousel-item active custom-carousel-item">
          <img
            src="https://www.weddingsutra.com/images/Vendor_Images/Wedding_Planners/q-events/q-events%20(11).jpg"
            className="d-block w-100 custom-carousel-img"
            alt="Wedding"
          />
          <div className="carousel-overlay"></div>
          <div className="carousel-caption caption-left">
            <h1>Crafting Moments, Creating Magic</h1>
            <p>Turning your dream wedding into an unforgettable reality.</p>
            <a className="btn btn-lg btn-primary" href="#">Learn More</a>
          </div>
        </div>

        <div className="carousel-item custom-carousel-item">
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

        <div className="carousel-item custom-carousel-item">
          <img
            src="https://cdn.firstcry.com/education/2022/12/29111202/101-Of-Planning-An-Unforgettable-Kids-Birthday-Party.jpg"
            className="d-block w-100 custom-carousel-img"
            alt="Birthday"
          />
          <div className="carousel-overlay"></div>
          <div className="carousel-caption caption-right">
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

// 2️⃣ Hero Section Component
function HeroSection() {
  return (
    <div className="container col-xxl-8 px-4 py-5 bg-dark text-white rounded-3">
      <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
        <div className="col-10 col-sm-8 col-lg-6">
          <img
            src="https://getbootstrap.com/docs/5.3/assets/brand/bootstrap-logo.svg"
            className="d-block mx-lg-auto img-fluid"
            alt="Bootstrap"
            width="700"
            height="500"
          />
        </div>
        <div className="col-lg-6">
          <h1 className="display-5 fw-bold text-white lh-1 mb-3">
            Responsive left-aligned hero with image
          </h1>
          <p className="lead">
            Quickly design and customize responsive mobile-first sites with Bootstrap.
          </p>
          <div className="d-grid gap-2 d-md-flex justify-content-md-start">
            <button className="btn btn-primary btn-lg px-4 me-md-2">Primary</button>
            <button className="btn btn-outline-light btn-lg px-4">Default</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3️⃣ Custom Cards Container
function CustomCards() {
  const cards = [
    {
      title: "Short title, long jacket",
      location: "Earth",
      duration: "3d",
      imageUrl: "https://source.unsplash.com/random/400x300?event"
    },
    {
      title: "Much longer title that wraps to multiple lines",
      location: "Pakistan",
      duration: "4d",
      imageUrl: "https://source.unsplash.com/random/400x300?music"
    },
    {
      title: "Another longer title belongs here",
      location: "California",
      duration: "5d",
      imageUrl: "https://source.unsplash.com/random/400x300?birthday"
    }
  ];

  return (
    <div className="container px-4 py-5" id="custom-cards">
      <h2 className="pb-2 border-bottom">Custom cards</h2>
      <div className="row row-cols-1 row-cols-lg-3 align-items-stretch g-4 py-5">
        {cards.map((card, index) => (
          <CardItem key={index} {...card} />
        ))}
      </div>
    </div>
  );
}

// 4️⃣ Individual Card Component
function CardItem({ title, location, duration, imageUrl }) {
  return (
    <div className="col">
      <div
        className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
        style={{
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
          <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">{title}</h3>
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
            <li className="d-flex align-items-center me-3">📍 <small className="ms-2">{location}</small></li>
            <li className="d-flex align-items-center">📅 <small className="ms-2">{duration}</small></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home;
