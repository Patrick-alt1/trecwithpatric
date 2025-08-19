import axios from "axios";
import React, { useState } from "react";
import { Link, } from "react-router-dom"; 

const Signup = () => {
  // States for form fields
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  // Password strength states
  const [strength, setStrength] = useState("");
  const [strengthColor, setStrengthColor] = useState("");

  // API feedback states
  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");


  

  // Password strength checker
  const checkStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) {
      setStrength("Weak Password");
      setStrengthColor("red");
    } else if (score === 2) {
      setStrength("Fair Password");
      setStrengthColor("orange");
    } else if (score === 3) {
      setStrength("Good Password");
      setStrengthColor("blue");
    } else if (score === 4) {
      setStrength("Strong Password");
      setStrengthColor("green");
    } else {
      setStrength("");
      setStrengthColor("");
    }
  };

  // Submit form data
  const submit = async (e) => {
    e.preventDefault();
    setLoading("Please wait as we upload your data...");
    setSuccess("");
    setError("");

    try {
      const formdata = new FormData();
      formdata.append("username", username);
      formdata.append("email", email);
      formdata.append("phone", phone);
      formdata.append("password", password);

      const response = await axios.post(
        "https://Patrick101.pythonanywhere.com/api/signup",
        formdata
      );

      setLoading("");
      setSuccess(response.data.message);

      // ✅ redirect to Getproducts after success
      setTimeout(() => {
    
      }, 1000); // waits 1 second so user sees success message
    } catch (error) {
      setLoading("");
      setError(error.message);
    }
  };

  return (
    <div className="row justify-content-center mt-4">
      <div className="col-md-6 card shadow p-4">
        <h1>Sign Up</h1>

        {/* Messages */}
        <h5 className="text-warning">{loading}</h5>
        <h5 className="text-success">{success}</h5>
        <h5 className="text-danger">{error}</h5>

        <form onSubmit={submit} className="text-start p-5">
          <label>Username</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter username"
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Phone</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter phone number"
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              checkStrength(e.target.value);
            }}
            required
          />
          <small style={{ color: strengthColor }}>{strength}</small>

          {/* Strength bar */}
          <div
            style={{
              height: "5px",
              width: "100%",
              backgroundColor: "#ddd",
              marginTop: "5px",
              borderRadius: "4px",
            }}
          >
            <div
              style={{
                height: "100%",
                width:
                  strength === "Weak Password"
                    ? "25%"
                    : strength === "Fair Password"
                    ? "50%"
                    : strength === "Good Password"
                    ? "75%"
                    : strength === "Strong Password"
                    ? "100%"
                    : "0%",
                backgroundColor: strengthColor,
                borderRadius: "4px",
              }}
            ></div>
          </div>

          <br />
          <input
            type="submit"
            value="Sign Up"
            className="form-control btn btn-primary"
          />
        </form>

        <Link to="/signin">Already have an account? Click to sign in</Link>
      </div>
    </div>
  );
};

export default Signup;
