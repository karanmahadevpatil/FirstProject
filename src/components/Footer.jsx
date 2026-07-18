import React from 'react'
// import Footer from '.'
import "./Footer.css";
function Footer() {
    return (
        <>
        <hr/>
     <div className="footer">

            <div className="container">
                <div className="row">
                    <div className="col-md-3">
                        <h6 className='fw-bold'>ONLINE SHOPPING</h6>
                        <ul className="list-unstyled">
                            <li>Men</li>
                            <li>Women</li>
                            <li>Kids</li>
                            <li>Home</li>
                            <li>Beauty</li>
                            <li>Genz</li>
                        </ul>
                    </div>

                    {/* CUSTOMER POLICIES */}
                    <div className="col-md-3">
                        <h6 className="fw-bold">CUSTOMER POLICIES</h6>

                        <ul className="list-unstyled">
                            <li>Contact Us</li>
                            <li>FAQ</li>
                            <li>T&C</li>
                            <li>Terms Of Use</li>
                            <li>Track Orders</li>
                            <li>Shipping</li>
                            <li>Returns</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>

                    {/* EXPERIENCE */}
                    <div className="col-md-3">
                        <h6 className="fw-bold">EXPERIENCE MYNTRA APP</h6>

                        <button className="btn btn-dark btn-sm mb-2 w-100">
                            Google Play
                        </button>

                        <button className="btn btn-dark btn-sm w-100">
                            App Store
                        </button>

                        <h6 className="fw-bold mt-4">KEEP IN TOUCH</h6>

                        <div className="d-flex gap-3 fs-4">
                            <i className="bi bi-facebook"></i>
                            <i className="bi bi-instagram"></i>
                            <i className="bi bi-twitter-x"></i>
                            <i className="bi bi-youtube"></i>
                        </div>
                    </div>


                    {/* PROMISE */}
                    <div className="col-md-3">

                        <div className="d-flex mb-4">
                            <i className="bi bi-patch-check-fill text-success fs-2 me-3"></i>

                            <div>
                                <strong>100% ORIGINAL</strong>
                                <p className="mb-0">
                                    guarantee for all products.
                                </p>
                            </div>
                        </div>

                        <div className="d-flex">
                            <i className="bi bi-arrow-repeat text-danger fs-2 me-3"></i>

                            <div>
                                <strong>14 Days</strong>
                                <p className="mb-0">
                                    Return available.
                                </p>
                            </div>
                        </div>

        
                    </div>
                </div>
            </div>
              <hr />

        <div className="text-center text-muted">
          © 2026 Myntra Clone 
        </div>
        </div>
        </>
    )
}

export default Footer