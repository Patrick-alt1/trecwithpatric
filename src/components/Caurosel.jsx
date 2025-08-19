import React from "react";

function Caurosel() {
  return (
    <div
      id="productCarousel"
      className="carousel slide carousel-fade mb-4 shadow-lg rounded overflow-hidden"
      data-bs-ride="carousel"
      data-bs-interval="3000" // Slide every 3 seconds
    >
      <div className="carousel-inner">
        {/* Slide 1 */}
        <div className="carousel-item active position-relative">
          <img
            src="slide2.jpg"
            className="d-block w-100"
            style={{ height: "500px", objectFit: "cover" }}
            alt="Slide 1"
          />
          <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
            <h3>Best Pharmacy Deals</h3>
            <p>Save up to 30% on prescriptions this week!</p>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item position-relative">
          <img
            src="pexels-pranidchakan-boonrom-101111-1350560.jpg"
            className="d-block w-100"
            style={{ height: "500px", objectFit: "cover" }}
            alt="Slide 2"
          />
          <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
            <h3>Health Supplements</h3>
            <p>Boost your immunity with our quality products.</p>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item position-relative">
          <img
            src="med4.jpg"
            className="d-block w-100"
            style={{ height: "500px", objectFit: "cover" }}
            alt="Slide 3"
          />
          <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
            <h3>Free Delivery</h3>
            <p>On all orders above $50 — shop now!</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#productCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon bg-dark rounded-circle p-3"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#productCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon bg-dark rounded-circle p-3"></span>
      </button>
    </div>
  );
}

export default Caurosel;
