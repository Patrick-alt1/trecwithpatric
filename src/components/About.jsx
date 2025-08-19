import React from "react";
import Footer from "./Footer";
import ChatbotWrapper from "./ChatbotWrapper";

function About() {
  return (
    <div className="p-4 bg-light">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">About Our Pharmacy</h1>
        <p className="text-muted fs-5">
          Your trusted online pharmacy delivering quality medications, supplements, and health products safely to your doorstep.
        </p>
      </div>

      {/* About Content */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src="logo.png"
            alt="Our Pharmacy"
            className="img-fluid rounded shadow-sm"
            width={1000}
          />
        </div>
        <div className="col-md-6">
          <h3 className="fw-bold">Our Mission</h3>
          <p className="text-muted">
            We are committed to making healthcare accessible and reliable. 
            From prescription medications to health supplements, we ensure quality products and prompt delivery so you can focus on your well-being.
          </p>

          <h3 className="fw-bold mt-4">Why Choose Us?</h3>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              • Wide selection of prescription and over-the-counter medications
            </li>
            <li className="list-group-item">
              • Fast and reliable home delivery
            </li>
            <li className="list-group-item">
              • Expert support for health queries and guidance
            </li>
            <li className="list-group-item">
              • Secure and confidential transactions
            </li>
          </ul>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mb-5">
        <h4 className="fw-bold">Start Your Wellness Journey Today!</h4>
        <p className="text-muted">
          Browse our extensive range of medications, vitamins, and healthcare products—all with the assurance of quality and safety.
        </p>
        <button
          className="btn btn-primary btn-lg rounded-pill"
          onClick={() => (window.location.href = "/")}
        >
          Browse Products
        </button>
      </div>

      <Footer />
      <ChatbotWrapper />
    </div>
  );
}

export default About;
