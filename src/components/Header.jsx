import React from "react";
import { Link } from "react-router-dom";

function Header() {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
                <div className="container-fluid">

                    <Link to="/">
                        <img src="/Navlogo.png" alt="Myntra Logo" width="100" height="50" style={{ marginLeft: "5px", marginRight: "30px" }}
                        />
                    </Link>
                   <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Navbar */}
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">

                        {/* Menu */}
                        <ul className="navbar-nav me-auto gap-3">
                            <li className="nav-item">
                                <Link className="nav-link fw-bold" to="/Men">
                                    MEN
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link fw-bold" to="/Women">
                                    WOMEN
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link fw-bold" to="/Kids">
                                    KIDS
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link fw-bold" to="/Beauty">
                                    BEAUTY
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link fw-bold" to="/Home1">
                                    HOME
                                </Link>
                            </li>


                        </ul>

                        {/* Search Bar */}
                        <form className="d-flex align-items-center">

                            <div className="input-group me-4">
                                <span className="input-group-text">
                                    <i className="bi bi-search"></i>
                                </span>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search for products, brands and more" style={{ width: "400px" }}
                                />
                            </div>

                            {/* Icons */}
                            <div className="d-flex align-item-center gap-4">

                                <Link className="nav-link " to="/Login">
                                    <div className="text-center">
                                        <i className="bi bi-person fs-4"></i>
                                        <p className="mb-0 small">Profile</p>
                                    </div>
                                </Link>

                                <Link className="nav-link " to="/Wishlist">
                                    <div className="text-center">
                                        <i className="bi bi-heart fs-4"></i>
                                        <p className="mb-0 small">Wishlist</p>
                                    </div>
                                </Link>
                                <Link className="nav-link " to="/Bag">
                                    <div className="text-center me-5">
                                        <i className="bi bi-bag fs-4"></i>
                                        <p className="mb-0 small">Bag</p>
                                    </div>
                                </Link>

                            </div>

                        </form>

                    </div>
                </div>
            </nav>
        </>
    );
}

export default Header;