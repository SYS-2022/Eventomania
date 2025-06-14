import React from "react";

function Home() {
  const overlayStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.4)", // Dark overlay
    zIndex: 1,
  };

  const carouselItemStyle = {
    position: "relative",
    width: "100%",
    height: "60vh", // Full height responsiveness
    overflow: "hidden",
  };

  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  // Common caption base
  const captionBaseStyle = {
    position: "absolute",
    bottom: "40px",
    zIndex: 2,
    color: "#fff",
    maxWidth: "80%",
  };

 const captionSlide1 = {
  ...captionBaseStyle,
  left: "200px", // moved further in
  textAlign: "left",
};

const captionSlide2 = {
  ...captionBaseStyle,
  left: "50%", // center stays the same
  transform: "translateX(-50%)",
  textAlign: "center",
};

const captionSlide3 = {
  ...captionBaseStyle,
  right: "200px", // moved further in
  textAlign: "right",
};


  return (
    <>
      <div id="myCarousel" className="carousel slide mb-5" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1" />
          <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="1" aria-label="Slide 2" />
          <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2" aria-label="Slide 3" />
        </div>

        <div className="carousel-inner">

          {/* Slide 1 — Bottom Left */}
          <div className="carousel-item active" style={carouselItemStyle}>
            <img
              src="https://www.weddingsutra.com/images/Vendor_Images/Wedding_Planners/q-events/q-events%20(11).jpg"
              style={imageStyle}
              className="d-block w-100"
              alt="Slide 1"
            />
            <div style={overlayStyle}></div>
            <div style={captionSlide1}>
              <h1>Crafting Moments, Creating Magic</h1>
              <p>Turning your dream wedding into an unforgettable reality.</p>
              <p><a className="btn btn-lg btn-primary" href="#">Learn More</a></p>
            </div>
          </div>

          {/* Slide 2 — Bottom Center */}
          <div className="carousel-item" style={carouselItemStyle}>
            <img
              src="https://wtop.com/wp-content/uploads/2017/05/ThinkstockPhotos-526833490.jpg"
              style={imageStyle}
              className="d-block w-100"
              alt="Slide 2"
            />
            <div style={overlayStyle}></div>
            <div style={captionSlide2}>
              <h1>Feel the Beat. Live the Moment.</h1>
              <p>Step into the sound. The energy is all yours.<br/>Where music meets magic, you're part of it.</p>
              <p><a className="btn btn-lg btn-primary" href="#">Get Started</a></p>
            </div>
          </div>

          {/* Slide 3 — Bottom Right */}
          <div className="carousel-item" style={carouselItemStyle}>
            <img
              src="https://cdn.firstcry.com/education/2022/12/29111202/101-Of-Planning-An-Unforgettable-Kids-Birthday-Party.jpg"
              style={imageStyle}
              className="d-block w-100"
              alt="Slide 3"
            />
            <div style={overlayStyle}></div>
            <div style={captionSlide3}>
              <h1>Where Every Birthday Becomes an Adventure!</h1>
              <p>Making your child's special day full of joy, laughter, and magical memories.</p>
              <p><a className="btn btn-lg btn-primary" href="#">Browse Gallery</a></p>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Buttons */}
        <button className="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Responsive adjustments */}
      <style>{`
        @media (max-width: 768px) {
          .carousel-item {
            height: 40vh !important;
          }
        }
        @media (max-width: 480px) {
          .carousel-item {
            height: 30vh !important;
          }
        }
      `}</style>
    </>
  );
}

export default Home;
