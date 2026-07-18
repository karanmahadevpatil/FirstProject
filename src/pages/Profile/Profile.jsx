import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  // Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  // If user is not logged in, go to Login page
  useEffect(() => {
    if (!user) {
      navigate("/Login");
    }
  }, [user, navigate]);

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    alert("Logout Successful");
    navigate("/Login");
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row">

        {/* Left Sidebar */}
        <div className="col-lg-3">
          <div className="card">
            <div className="card-body">

              <h5 className="fw-bold">
                Hello, {user?.name || "User"}
              </h5>

              <hr />

              <h6 className="text-secondary">Orders</h6>
              <p>Order History</p>

              <hr />

              <h6 className="text-secondary">Account</h6>

              <p>Profile Information</p>
              <p>Manage Addresses</p>
              <p>Saved Cards</p>
              <p>UPI</p>
              <p>Gift Cards</p>

              <hr />

              <h6 className="text-secondary">My Stuff</h6>

              <p>Wishlist</p>
              <p>Coupons</p>
              <p>Reviews</p>

              <hr />

              <button
                className="btn btn-danger w-100"
                onClick={handleLogout}
              >
                Logout
              </button>

            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="col-lg-9">

          <div className="card">
            <div className="card-body">

              <h3 className="fw-bold">Profile Information</h3>

              <hr />

              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={user?.name || ""}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={user?.email || ""}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Mobile</label>
                <input
                  type="text"
                  className="form-control"
                  value={user?.phone || ""}
                  readOnly
                />
              </div>

              <button className="btn btn-primary">
                Edit Profile
              </button>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;