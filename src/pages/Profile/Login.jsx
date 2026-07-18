import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  // If already logged in, go directly to Profile
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      navigate("/profile");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.get(
        "https://6a3210337bc5e1c6126686d8.mockapi.io/crud-operation"
      );

      console.log("API Data:", res.data);
      console.log("Login Data:", loginData);

      const user = res.data.find(
        (item) =>
          item.email.trim() === loginData.email.trim() &&
          item.password === loginData.password
      );

      if (user) {
        // Save user in localStorage
        localStorage.setItem("loggedInUser", JSON.stringify(user));

        alert("Login Successful");

        navigate("/profile");
      } else {
        alert("Invalid Email or Password");
      }
    } catch (err) {
      console.log(err);
      alert("Server Error");
    }
  };

  return (
    <>
      <div
        className="container-fluid d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="row justify-content-center w-100">
          <div className="col-lg-4 col-md-6">
            <div className="card shadow p-4">

              <ul className="nav nav-pills nav-justified mb-3">
                <li className="nav-item">
                  <span className="nav-link active">Login</span>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Register
                  </Link>
                </li>
              </ul>

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Email</label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter Email"
                    value={loginData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="form-control"
                    placeholder="Enter Password"
                    value={loginData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-check mb-3">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={showPassword}
                    onChange={() => setShowPassword(!showPassword)}
                  />

                  <label className="form-check-label">
                    Show Password
                  </label>
                </div>

                <div className="form-check mb-3">
                  <input
                    type="checkbox"
                    className="form-check-input"
                  />

                  <label className="form-check-label">
                    Remember Me
                  </label>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Sign In
                </button>

                <div className="text-center mt-3">
                  <p>
                    Not a member?{" "}
                    <Link to="/register">
                      Register
                    </Link>
                  </p>
                </div>

              </form>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;