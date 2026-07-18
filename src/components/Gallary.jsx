import React from 'react';

function Gallary() {
    return (
        <>
            <div className="container mt-5 ">
                <h3 className='fw-bold display-4 text-primary text-center mb-5'> BUDGET BARGAINS</h3>
                
                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="card h-100" >
                            <img src="/images/car1.jpg" className="card-img-top" alt="Card 1" />
                            <div className="card-body">
                                <h5 className="card-title">Card title</h5>
                                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                <a href="#" className="btn btn-primary">Go somewhere</a>
                            </div>
                        </div>
                    </div>

                     <div className="col-md-4">
                        <div className="card h-100" >
                            <img src="/images/car1.jpg" className="card-img-top" alt="Card 1" />
                            <div className="card-body">
                                <h5 className="card-title">Card title</h5>
                                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                <a href="#" className="btn btn-primary">Go somewhere</a>
                            </div>
                        </div>
                    </div>

                     <div className="col-md-4">
                        <div className="card h-100" >
                            <img src="/images/car1.jpg" className="card-img-top" alt="Card 1" />
                            <div className="card-body">
                                <h5 className="card-title">Card title</h5>
                                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                <a href="#" className="btn btn-primary">Go somewhere</a>
                            </div>
                        </div>
                    </div>
                </div>

                 <div className="row g-4 mt-5">
                    <div className="col-md-4">
                        <div className="card h-100" >
                            <img src="/images/car1.jpg" className="card-img-top" alt="Card 1" />
                            <div className="card-body">
                                <h5 className="card-title">Card title</h5>
                                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                <a href="#" className="btn btn-primary">Go somewhere</a>
                            </div>
                        </div>
                    </div>

                     <div className="col-md-4">
                        <div className="card h-100" >
                            <img src="/images/car1.jpg" className="card-img-top" alt="Card 1" />
                            <div className="card-body">
                                <h5 className="card-title">Card title</h5>
                                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                <a href="#" className="btn btn-primary">Go somewhere</a>
                            </div>
                        </div>
                    </div>

                     <div className="col-md-4">
                        <div className="card h-80" >
                            <img src="/images/car1.jpg" className="card-img-top" alt="Card 1" />
                            <div className="card-body">
                                <h5 className="card-title">Card title</h5>
                                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                <a href="#" className="btn btn-primary">Go somewhere</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Gallary;