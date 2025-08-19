import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import ChatbotWrapper from "./ChatbotWrapper";
import Caurosel from "./Caurosel";

function Getproducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [visibleCount, setVisibleCount] = useState(10);

  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  useEffect(() => {
    setLoading("Loading products...");
    axios
      .get("https://Patrick101.pythonanywhere.com/api/getproducts")
      .then((res) => {
        const productsWithStock = res.data.map((p) => ({
          ...p,
          stock: Math.floor(Math.random() * 10),
        }));
        setProducts(productsWithStock);
        setLoading("");
      })
      .catch((err) => {
        setError(err.message);
        setLoading("");
      });
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add to Cart with simple unique cartId and decrease stock
  const addToCart = (product) => {
    if (product.stock <= 0) return;

    setCart((prevCart) => [
      ...prevCart,
      { ...product, quantity: 1, cartId: Date.now() + Math.random() }
    ]);

    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      )
    );
  };

  let filtered = products.filter(
    (p) =>
      p.product_name.toLowerCase().includes(search.toLowerCase()) ||
      p.product_description.toLowerCase().includes(search.toLowerCase())
  );

  filtered = filtered.filter((p) => {
    if (minPrice && p.product_cost < Number(minPrice)) return false;
    if (maxPrice && p.product_cost > Number(maxPrice)) return false;
    return true;
  });

  filtered.sort((a, b) =>
    sortOrder === "asc" ? a.product_cost - b.product_cost : b.product_cost - a.product_cost
  );

  const imagepath = "https://Patrick101.pythonanywhere.com/static/images/";

  return (
    <div className="p-4 bg-dark-subtle">
      <div className="d-flex justify-content-end mb-3">
        <button
          className="btn btn-warning"
          onClick={() => navigate("/cart", { state: { cart } })}
        >
          Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
        </button>
      </div>

      <Caurosel />

      <div className="row justify-content-center mb-3">
        <input
          type="search"
          className="form-control w-50"
          placeholder="Search Products..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="row justify-content-center mb-3 g-2">
        <div className="col-auto">
          <input
            type="number"
            placeholder="Min Price"
            className="form-control"
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>
        <div className="col-auto">
          <input
            type="number"
            placeholder="Max Price"
            className="form-control"
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
        <div className="col-auto">
          <select className="form-control" onChange={(e) => setSortOrder(e.target.value)}>
            <option value="asc">Price: Low → High</option>
            <option value="desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      {loading && <p>{loading}</p>}
      {error && <p className="text-danger">{error}</p>}

      <div className="row text-center">
        {filtered.slice(0, visibleCount).map((product) => (
          <div key={product.id} className="col-md-3 mb-4">
            <div className="card h-100 border-0 rounded-4 shadow-sm bg-white">
              <div className="overflow-hidden rounded-top-4">
                <img
                  src={imagepath + product.product_photo}
                  alt={product.product_name}
                  className="img-fluid rounded-top-4"
                  style={{ height: "250px", objectFit: "cover" }}
                />
              </div>
              <div className="card-body text-center">
                <h5 className="fw-bold text-dark">{product.product_name}</h5>
                <p className="text-muted small">{product.product_description}</p>
                <b className="text-primary fs-5">Ksh {product.product_cost}</b>

                <p className="mt-2">
                  <button
                    className={`btn btn-sm rounded-pill ${
                      product.stock > 0 ? "btn-success" : "btn-danger"
                    }`}
                    disabled
                    style={{ cursor: "default", padding: "6px 14px" }}
                  >
                    {product.stock > 0 ? `In Stock: ${product.stock}` : "Out of Stock"}
                  </button>
                </p>
              </div>
              <div className="card-footer bg-transparent border-0">
                <button
                  className="btn btn-outline-primary w-100 mb-2 rounded-pill"
                  onClick={() => addToCart(product)}
                  disabled={product.stock <= 0}
                >
                  {product.stock > 0 ? "Add to Cart" : "Unavailable"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filtered.length && (
        <div className="text-center mt-3">
          <button
            className="btn btn-primary"
            onClick={() => setVisibleCount(visibleCount + 10)}
          >
            Load More Products
          </button>
          <br />
        </div>
      )}

      <Footer />
      <ChatbotWrapper />
    </div>
  );
}

export default Getproducts;
