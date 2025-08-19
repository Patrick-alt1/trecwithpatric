import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Cart() {
  const location = useLocation();
  const navigate = useNavigate();

  // Initialize cart from location.state or localStorage
  const [cart, setCart] = useState(
    location.state?.cart || JSON.parse(localStorage.getItem("cart")) || []
  );

  // Keep cart synced with localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Remove item by cartId
  const removeItem = (cartId) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartId !== cartId));
  };

  // Increase quantity
  const increaseQty = (cartId) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrease quantity
  const decreaseQty = (cartId) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.cartId === cartId && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Total price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product_cost * item.quantity,
    0
  );

  // Navigate to payment page
  const handleCheckout = () => {
    navigate("/makepayment", { state: { cart, totalPrice } });
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center"> Your Cart</h2>

      {cart.length === 0 ? (
        <>
          <p className="text-center">Your cart is empty</p>
          <div className="text-center mt-3">
            <button
              className="btn btn-outline-primary rounded-pill"
              onClick={() => navigate("/")}
            >
              Continue Shopping
            </button>
          </div>
        </>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.cartId}
              className="card mb-3 shadow-sm rounded-4 border-0"
              style={{ overflow: "hidden" }}
            >
              <div className="row g-0 align-items-center">
                <div className="col-md-3">
                  <img
                    src={
                      item.product_photo
                        ? `https://Patrick101.pythonanywhere.com/static/images/${item.product_photo}`
                        : "/placeholder.png"
                    }
                    alt={item.product_name || "Product"}
                    className="img-fluid rounded-start"
                    style={{ height: "180px", objectFit: "cover", width: "100%" }}
                  />
                </div>

                <div className="col-md-6">
                  <div className="card-body">
                    <h5 className="fw-bold text-dark">{item.product_name}</h5>
                    <p className="text-muted small">{item.product_description}</p>
                    <p className="mb-1">
                      <b className="text-primary fs-5">Ksh {item.product_cost}</b>
                    </p>

                    <div className="d-flex align-items-center mb-2">
                      <button
                        className="btn btn-outline-secondary btn-sm rounded-pill px-3 me-2"
                        onClick={() => decreaseQty(item.cartId)}
                      >
                        −
                      </button>
                      <span className="fw-bold">{item.quantity}</span>
                      <button
                        className="btn btn-outline-secondary btn-sm rounded-pill px-3 ms-2"
                        onClick={() => increaseQty(item.cartId)}
                      >
                        +
                      </button>
                    </div>

                    <p className="fw-bold mb-0">
                      Subtotal: Ksh {item.product_cost * item.quantity}
                    </p>
                  </div>
                </div>

                <div className="col-md-3 text-center">
                  <button
                    className="btn btn-outline-danger rounded-pill w-75 mt-3"
                    onClick={() => removeItem(item.cartId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="text-center mt-4">
            <h4 className="fw-bold mb-3">Total: Ksh {totalPrice}</h4>
            <button
              className="btn btn-success btn-lg rounded-pill px-5"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>
            <div className="text-center mt-3">
              <button
                className="btn btn-outline-primary rounded-pill"
                onClick={() => navigate("/")}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
