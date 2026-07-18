import React, { useState } from "react";
import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    birthday: "",
    gender: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!formData.terms) {
      alert("Please accept Terms & Conditions");
      return;
    }

    //   localStorage.setItem("user", JSON.stringify(formData));
    //    this is for stroe  data into console / localStorage
    //  const user = JSON.parse(localStorage.getItem("user"));
    //console.log(user);

    axios.post("https://6a3210337bc5e1c6126686d8.mockapi.io/crud-operation", formData)
      .then((res) => {
        // localStorage.setItem("user", JSON.stringify(formData));

        alert("Registration Successful!");

        navigate("/login");
      })
      .catch((err) => {
        console.log(err);
        alert("Registration Failed");
      }); e("/Login");
  };


  return (
    <>
      <section className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container py-5 h-100">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col-lg-8 col-xl-7">

              <div className="card shadow-lg"style={{ borderRadius: "15px" }} >
                <div className="card-body p-5">
                  <h2 className="text-center mb-4 fw-bold">
                    Registration Form
                  </h2>

                  <form onSubmit={handleSubmit}>

                    {/* First Name & Last Name */}
                    <div className="row">

                      <div className="col-md-6 mb-4">
                        <label className="form-label">
                          First Name
                        </label>

                        <input
                          type="text"
                          name="firstName"
                          className="form-control form-control-lg"
                          placeholder="Enter First Name"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6 mb-4">
                        <label className="form-label">
                          Last Name
                        </label>

                        <input
                          type="text"
                          name="lastName"
                          className="form-control form-control-lg"
                          placeholder="Enter Last Name"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                    </div>

                    {/* Birthday & Gender */}

                    <div className="row">

                      <div className="col-md-6 mb-4">
                        <label className="form-label">
                          Birthday
                        </label>

                        <input
                          type="date"
                          name="birthday"
                          className="form-control form-control-lg"
                          value={formData.birthday}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6 mb-4">

                        <label className="form-label d-block mb-3">
                          Gender
                        </label>

                        <div className="form-check form-check-inline">

                          <input
                            className="form-check-input"
                            type="radio"
                            name="gender"
                            value="Male"
                            checked={formData.gender === "Male"}
                            onChange={handleChange}
                          />

                          <label className="form-check-label">
                            Male
                          </label>

                        </div>

                        <div className="form-check form-check-inline">

                          <input
                            className="form-check-input"
                            type="radio"
                            name="gender"
                            value="Female"
                            checked={formData.gender === "Female"}
                            onChange={handleChange}
                          />

                          <label className="form-check-label">
                            Female
                          </label>

                        </div>

                        <div className="form-check form-check-inline">

                          <input
                            className="form-check-input"
                            type="radio"
                            name="gender"
                            value="Other"
                            checked={formData.gender === "Other"}
                            onChange={handleChange}
                          />

                          <label className="form-check-label">
                            Other
                          </label>

                        </div>

                      </div>

                    </div>

                    {/* Email & Phone */}

                    <div className="row">

                      <div className="col-md-6 mb-4">

                        <label className="form-label">
                          Email
                        </label>

                        <input
                          type="email"
                          name="email"
                          className="form-control form-control-lg"
                          placeholder="Enter Email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />

                      </div>

                      <div className="col-md-6 mb-4">

                        <label className="form-label">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          className="form-control form-control-lg"
                          placeholder="Enter Phone Number"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />

                      </div>

                    </div>

                    {/* Password */}

                    <div className="row">

                      <div className="col-md-6 mb-4">

                        <label className="form-label">
                          Password
                        </label>

                        <input
                          type="password"
                          name="password"
                          className="form-control form-control-lg"
                          placeholder="Enter Password"
                          value={formData.password}
                          onChange={handleChange}
                          required
                        />

                      </div>

                      <div className="col-md-6 mb-4">

                        <label className="form-label">
                          Confirm Password
                        </label>

                        <input
                          type="password"
                          name="confirmPassword"
                          className="form-control form-control-lg"
                          placeholder="Confirm Password"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          required
                        />

                      </div>

                    </div>

                    {/* Terms */}

                    <div className="form-check mb-4">

                      <input
                        className="form-check-input"
                        type="checkbox"
                        name="terms"
                        checked={formData.terms}
                        onChange={handleChange}
                      />

                      <label className="form-check-label">
                        I agree to the Terms & Conditions
                      </label>

                    </div>

                    {/* Register Button */}

                    <div className="text-center">

                      <button
                        type="submit"
                        className="btn btn-primary btn-lg px-5"
                      >
                        Register
                      </button>

                    </div>

                    {/* Login Link */}

                    <div className="text-center mt-4">

                      <p>
                        Already have an account?{" "}
                        <Link to="/login">
                          Login
                        </Link>
                      </p>

                    </div>

                  </form>

                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Register;