import React from 'react';
import './Home.css';

export default function Home() {
    return (
        <>
            <div id="demo" className="carousel slide" data-bs-ride="carousel">

                {/* Indicators/dots */}
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#demo" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#demo" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    <button type="button" data-bs-target="#demo" data-bs-slide-to="3" aria-label="Slide 4"></button>
                </div>

                {/* The slideshow/carousel */}
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img
                            src="https://chiripalgroup.com/img/chiripal-group-banner1.jpg"
                            alt="Banner 1"
                            className="d-block w-100"
                        />
                    </div>
                    <div className="carousel-item">
                        <img
                            src="https://chiripalgroup.com/img/chiripal-group-banner-2.jpg"
                            alt="Banner 2"
                            className="d-block w-100"
                        />
                    </div>
                    <div className="carousel-item">
                        <img
                            src="https://chiripalgroup.com/img/chiripal-group-banner-3.jpg"
                            alt="Banner 3"
                            className="d-block w-100"
                        />
                    </div>
                    <div className="carousel-item">
                        <img
                            src="https://chiripalgroup.com/img/chiripal-group-banner-4.jpg"
                            alt="Banner 4"
                            className="d-block w-100"
                        />
                    </div>
                </div>

                {/* Controls/icons */}
                <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            {/* Basic Info Of Chiripal */}
            <div className="container my-5">
                <div className="row align-items-center">
                    {/* Left Image */}
                    <div className="col-md-6 mb-4 mb-md-0">
                        <img src="https://chiripalgroup.com/img/chiripal-home1.jpg" alt="Growth Plant"
                            className="img-fluid rounded shadow" />
                    </div>

                    {/* Right Text Content */}
                    <div className="col-md-6 ps-md-5">
                        <h2 className="hero-title display-6 mb-4">
                            Evolving India:<br />
                            Culturally,<br />
                            Technologically,<br />
                            Sustainably.
                        </h2>
                        <p className="hero-text mb-3">
                            At its heart, Chiripal Group is a growing family of innovators anchoring and nurturing India’s
                            position as a global leader.
                        </p>
                        <p className="hero-text mb-4">
                            Building on a commendable legacy of 5 decades, Chiripal Group has positioned itself as one of the
                            country’s paramount conglomerates. The group laid down its operating base in Ahmedabad with a small
                            production unit and now sits atop an empire built on innovation and sustainability.
                        </p>
                        <a href="#" className="btn btn-outline-secondary">View More</a>
                    </div>
                </div>
            </div>

            <div className="container my-5">
                <div className="row g-4">
                    {/* Card 1 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="info-card d-flex">
                            <img
                                src="https://chiripalgroup.com/wp-content/uploads/2022/05/water-managment.png"
                                alt="Water Management"
                                className="info-icon"
                            />
                            <div>
                                <div className="info-title">Water Management</div>
                                <div className="info-text">
                                    At Chiripal Group, our commitment to sustainability is demonstrated through our advanced
                                    water management systems.
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="info-card d-flex">
                            <img
                                src="https://chiripalgroup.com/wp-content/uploads/2022/05/social.png"
                                alt="Social, Health & Safety"
                                className="info-icon"
                            />
                            <div>
                                <div className="info-title">Social, Health & Safety</div>
                                <div className="info-text">
                                    A crucial part of sustainability is fostering a safe working environment via social security
                                    and health facilities for employees.
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="info-card d-flex">
                            <img
                                src="https://chiripalgroup.com/wp-content/uploads/2022/05/waste-managment.png"
                                alt="Waste Management"
                                className="info-icon"
                            />
                            <div>
                                <div className="info-title">Waste Management</div>
                                <div className="info-text">
                                    Strict adherence to the 'three Rs' approach for reducing wastage and controlled waste disposal.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* View More Button */}
                <div className="text-center btn-view-more">
                    <button className="btn btn-outline-secondary px-4">View More</button>
                </div>
            </div>

            <section className="glance-section">
                <div className="container">
                    <h2 className="glance-title">The Group at Glance</h2>
                    <p className="glance-subtitle">A Conglomerate Pushing The Horizons Of Growth & Development</p>

                    <div className="row g-4 justify-content-center">
                        {/* Workforce */}
                        <div className="col-6 col-sm-4 col-md-2">
                            <img
                                src="https://chiripalgroup.com/wp-content/uploads/2022/01/workforce.png"
                                alt="Workforce"
                                className="glance-icon"
                            />
                            <div className="glance-stat">20000</div>
                            <div className="glance-label">Workforce</div>
                        </div>

                        {/* Years */}
                        <div className="col-6 col-sm-4 col-md-2">
                            <img
                                src="https://chiripalgroup.com/wp-content/uploads/2022/01/years.png"
                                alt="Years"
                                className="glance-icon"
                            />
                            <div className="glance-stat">52</div>
                            <div className="glance-label">Years</div>
                        </div>

                        {/* Countries Export */}
                        <div className="col-6 col-sm-4 col-md-2">
                            <img
                                src="https://chiripalgroup.com/wp-content/uploads/2022/01/countries-export.png"
                                alt="Countries Export"
                                className="glance-icon"
                            />
                            <div className="glance-stat">52+</div>
                            <div className="glance-label">Countries Export</div>
                        </div>

                        {/* Pre-school to B-school */}
                        <div className="col-6 col-sm-4 col-md-2">
                            <img
                                src="https://chiripalgroup.com/img/From-Pre-School-to-B-School.png"
                                alt="School"
                                className="glance-icon"
                            />
                            <div className="glance-label">From Pre-School<br />to B-School</div>
                        </div>

                        {/* Textile */}
                        <div className="col-6 col-sm-4 col-md-2">
                            <img
                                src="https://chiripalgroup.com/wp-content/uploads/2022/01/textile.png"
                                alt="Textile"
                                className="glance-icon"
                            />
                            <div className="glance-stat">3</div>
                            <div className="glance-label">Textile</div>
                        </div>

                        {/* Companies */}
                        <div className="col-6 col-sm-4 col-md-2">
                            <img
                                src="https://chiripalgroup.com/wp-content/uploads/2022/01/companies.png"
                                alt="Companies"
                                className="glance-icon"
                            />
                            <div className="glance-stat">11</div>
                            <div className="glance-label">Companies</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="news-section">
                <div className="container">
                    <h2 className="news-title">Latest News</h2>
                    <p className="news-subtitle">Stay up-to-date with the latest happenings at the Chiripal Group.</p>

                    <div className="row g-4 justify-content-center">
                        {/* News Card 1 */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="card news-card">
                                <img
                                    src="https://chiripalgroup.com/img/Foundation-Day_Outside.jpg"
                                    alt="Chiripal Foundation Day"
                                    className="news-image"
                                />
                                <div className="news-content">
                                    <h5 className="news-heading">Chiripal Foundation Day</h5>
                                    <a href="#" className="read-more">Read More</a>
                                </div>
                            </div>
                        </div>

                        {/* News Card 2 */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="card news-card">
                                <img
                                    src="https://chiripalgroup.com/img/Sports_Outside.jpg"
                                    alt="Chiripal Sports Fest"
                                    className="news-image"
                                />
                                <div className="news-content">
                                    <h5 className="news-heading">Chiripal Sports Fest</h5>
                                    <a href="#" className="read-more">Read More</a>
                                </div>
                            </div>
                        </div>

                        {/* News Card 3 */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="card news-card">
                                <img
                                    src="https://chiripalgroup.com/img/media/chiripal-mirchi-green-yodha.jpg"
                                    alt="Chiripal Green Yodha"
                                    className="news-image"
                                />
                                <div className="news-content">
                                    <h5 className="news-heading">Chiripal Mirchi Green Yodha</h5>
                                    <a href="#" className="read-more">Read More</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="blog-section">
                <div className="container">
                    <h2 className="blog-title">Blogs</h2>
                    <p className="blog-subtitle">Stay up-to-date with the latest happenings at the Chiripal Group.</p>

                    <div className="row g-4 justify-content-center">
                        {/* Blog Card 1 */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="card blog-card">
                                <img
                                    src="https://chiripalgroup.com/img/indias-solar-revolution.jpg"
                                    alt="Blog 1"
                                    className="blog-img"
                                />
                                <div className="blog-content">
                                    <h5 className="blog-heading">
                                        Accelerating India’s Solar Revolution: Grew Energy and the Union Budget 2025
                                    </h5>
                                    <p className="blog-text">
                                        The Union Budget 2025 placed a significant emphasis on renewable energy...
                                    </p>
                                    <a href="#" className="read-more">Read More</a>
                                </div>
                            </div>
                        </div>

                        {/* Blog Card 2 */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="card blog-card">
                                <img
                                    src="https://chiripalgroup.com/img/Heimtextil-2025.jpg"
                                    alt="Blog 2"
                                    className="blog-img"
                                />
                                <div className="blog-content">
                                    <h5 className="blog-heading">
                                        Chiripal Group at Heimtextil 2025: A Step Forward in Global Textile Leadership
                                    </h5>
                                    <p className="blog-text">
                                        The Chiripal Group, one of India’s leading names in the textile and manufacturing...
                                    </p>
                                    <a href="#" className="read-more">Read More</a>
                                </div>
                            </div>
                        </div>

                        {/* Blog Card 3 */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="card blog-card">
                                <img
                                    src="https://chiripalgroup.com/img/Solar-Revolution.jpg"
                                    alt="Blog 3"
                                    className="blog-img"
                                />
                                <div className="blog-content">
                                    <h5 className="blog-heading">
                                        India’s Solar Revolution: Pioneering Growth and Grew Energy’s Role in Shaping the Future.
                                    </h5>
                                    <p className="blog-text">
                                        India's journey toward sustainable energy has witnessed a remarkable surge in solar power adoption,...
                                    </p>
                                    <a href="#" className="read-more">Read More</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
