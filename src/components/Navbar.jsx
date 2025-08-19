import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
  // Retrieve the user from local storage
  const loggeduser = JSON.parse(localStorage.getItem("user"));
  const [cartCount, setCartCount] = useState(0);

  let navigate = useNavigate();

  const handlelogout = () => {
    localStorage.removeItem("user");
    navigate("/signin");
  };

  // Load cart count from localStorage
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  return (
    <div>
      <section className="row">
        <div className="col-md-12">
          <nav className="navbar navbar-expand-md navbar-light bg-warning-subtle">
            {/* Brand */}
            <Link to="/" className="navbar-brand text-info d-flex align-items-center">
              <img
                src="/logo.png"
                alt="Logo"
                className="me-2"
                style={{ height: "40px" }}
              />
              <h3>
                Phar<i className="text-danger">matek</i>
              </h3>
            </Link>

            <button
              className="navbar-toggler"
              data-bs-toggle="collapse"
              data-bs-target="#navbarcollapse"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarcollapse">
              {/* Left side links */}
              <div className="navbar-nav">
                {!loggeduser && (
                  <>
                    <Link to="/signup" className="nav-link text-primary">
                      Sign up
                    </Link>
                    <Link to="/signin" className="nav-link text-primary">
                      Sign in
                    </Link>
                    <Link to="/about" className="nav-link text-primary">
                      About
                    </Link>
                  </>
                )}
                <Link to="/addproducts" className="nav-link text-primary">
                  Add products
                </Link>
                <Link to="/" className="nav-link text-primary">
                  Get Products
                </Link>
              </div>

              {/* Right side */}
              <div className="ms-auto d-flex align-items-center gap-3">
                {loggeduser && (
                  <div className="navbar-nav d-flex align-items-center">
                    <span className="text-success me-3">
                      Welcome back, <b>{loggeduser.username}</b>
                    </span>
                    {/* Logout button */}
                    <button
                      className="btn btn-outline-danger ms-2"
                      onClick={handlelogout}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </nav>
        </div>
      </section>
    </div>
  );
};

export default Navbar;
