import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
function Footer() {
    return (
        <>
            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="row gy-4">
                        {/* About */}
                        <div className="col-12 col-md-6 col-lg-3">
                            <a href="Home_Page.html">
                                <img src="https://chiripalgroup.com/img/chiripal-logo.png" alt="Chiripal Logo" className="logo" />
                            </a>
                            <p>
                                Chiripal Group is India’s leading business conglomerate, committed to putting the nation on a
                                global pedestal with its value-driven philosophy.
                            </p>
                        </div>

                        {/* Group Companies */}
                        <div className="col-12 col-md-6 col-lg-3">
                            <h5>GROUP COMPANIES</h5>
                            <hr />
                            <ul className="list-unstyled">
                                <li><a href="#">Textiles</a></li>
                                <li><a href="#">Packaging</a></li>
                                <li><a href="#">Chiripal Renewables</a></li>
                                <li><a href="#">Chemicals</a></li>
                                <li><a href="#">Education</a></li>
                                <li><a href="#">Infrastructure</a></li>
                            </ul>
                        </div>

                        {/* Useful Links */}
                        <div className="col-12 col-md-6 col-lg-3">
                            <h5>USEFUL LINKS</h5>
                            <hr />
                            <ul className="list-unstyled">
                                <li><a href="Home_Page.html">Home</a></li>
                                <li><a href="About_Us_Page.html">About us</a></li>
                                <li><a href="#">Csr</a></li>
                                <li><a href="#">Media</a></li>
                                <li><a href="#">Sustainability</a></li>
                                <li><a href="#">Life at Chiripal</a></li>
                                <li><a href="#">Current Opening</a></li>
                                <li><a href="#">Blogs</a></li>
                                <li><a href="#">Contact Us</a></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="col-12 col-md-6 col-lg-3">
                            <h5>CONTACT US</h5>
                            <hr />
                            <p>
                                <i className="fas fa-map-marker-alt me-2"></i>
                                <strong>Chiripal House,</strong><br />
                                Shivranjani Cross Road, Satellite,<br />
                                Ahmedabad – 380 015. Gujarat
                            </p>
                            <p>
                                <i className="fas fa-phone me-2"></i>
                                (+79) 6966 0000
                            </p>
                            <p>
                                <i className="fas fa-envelope me-2"></i>
                                corporate@chiripalgroup.com
                            </p>
                            <div className="d-flex social-icons mt-3">
                                <a href="#"><i className="fab fa-facebook-f"></i></a>
                                <a href="#"><i className="fab fa-twitter"></i></a>
                                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                                <a href="#"><i className="fab fa-instagram"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Footer;
