import React from 'react'
import '../Component/AboutUs.css';

export default function AboutUs() {
  return (
    <>
      {/* <!-- About Us Section --> */}
      <section>
        <img src="https://chiripalgroup.com/img/about-us-banner.jpg" alt="Leadership Team" className="about-image"/>
      </section>

      <section className="about-section">
        <div className="container">
          <h2 className="about-title">About Us</h2>
          <p className="about-text">
            Commencing in 1972 in Ahmedabad, Chiripal Group embarked on its journey with a handful of power looms.
            Swiftly conquering the polyester yarn domain, the group diversified into cotton spinning and denim
            fabric,
            solidifying its status as Asia’s premier denim manufacturer. Pillars in the textile and petrochemical
            verticals include Nandan Denim, Chiripal Industries, Vishal Fabrics, Nandan Terry, and CIL Nova
            Petrochemicals. The newest addition, Nandan Terry, has swiftly gained acclaim in terry towels. In
            flexible
            packaging, Chiripal Poly Films Limited (2012) holds its ground. The infrastructure arm boasts Vraj
            Integrated
            Textile Park (2005), Dholi Integrated Spinning Park (2007), and Shanti Developers. In education, Shanti
            Juniors,
            Shanti Asiatic School, and Shanti Business School underscore the group’s commitment to shaping future
            leaders.
            Venturing into education with Shanti Educational Initiatives in 2009 reflects Chiripal Group’s strategic
            dedication to community welfare.
          </p>
        </div>
      </section>


      <div className="container-fluid achievements-section">
        {/* <!-- Left Title --> */}
        <div className="col-md-2 col-12 d-flex justify-content-center align-items-center">
          <div className="achievements-title text-center">Achievements</div>
        </div>

        {/* <!-- Achievements Content --> */}
        <div className="col-md-10 col-12">
          <div className="achievement-item item-1">
            <div className="d-flex justify-content-between">
              <div className="achievement-heading">Founding Visionary Era</div>
              <div className="achievement-date">1972–1993</div>
            </div>
            <div className="achievement-description">
              Chiripal Industries emerged in 1972 with 12 power looms in Ahmedabad, focusing on textile trading
              and polyester yarn manufacturing.
            </div>
          </div>

          <div className="achievement-item item-2">
            <div className="d-flex justify-content-between">
              <div className="achievement-heading">Textile Dominance</div>
              <div className="achievement-date">2004–2016</div>
            </div>
            <div className="achievement-description">
              Diversifying into cotton spinning and denim weaving propelled Chiripal Group to become India’s
              largest denim manufacturer.
            </div>
          </div>

          <div className="achievement-item item-3">
            <div className="d-flex justify-content-between">
              <div className="achievement-heading">Packaging Eminence</div>
              <div className="achievement-date">2009–2015</div>
            </div>
            <div className="achievement-description">
              Chiripal Polyfilms rose as the third-largest packaging manufacturer in India, producing BOPP and
              BOPET.
            </div>
          </div>

          <div className="achievement-item item-4">
            <div className="d-flex justify-content-between">
              <div className="achievement-heading">Educational Foray</div>
              <div className="achievement-date">2010–2014</div>
            </div>
            <div className="achievement-description">
              Chiripal expanded into education with Shanti Juniors, Shanti Asiatic School, and Shanti Business
              School.
            </div>
          </div>

          <div className="achievement-item item-5">
            <div className="d-flex justify-content-between">
              <div className="achievement-heading">Towel Artistry</div>
              <div className="achievement-date">2016–2018</div>
            </div>
            <div className="achievement-description">
              Establishing Nandan Terry Ltd., Chiripal Group ventured into the terry towel textile segment.
            </div>
          </div>

          <div className="achievement-item item-6">
            <div className="d-flex justify-content-between">
              <div className="achievement-heading">Financial Prowess</div>
              <div className="achievement-date">2016</div>
            </div>
            <div className="achievement-description">
              The group diversified into non-banking finance by launching VITA Loan.
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5 pt-0">
        <h2 className="text-center fw-bold mb-4">Leadership Team</h2>

        <div id="teamCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">

            {/* <!-- Slide 1 --> */}
            <div className="carousel-item active">
              <div className="row g-4">
                <div className="col-12 col-sm-6 col-md-4">
                  <div className="card team-card">
                    <img src="https://chiripalgroup.com/img/mr.-vedprakash-chiripal.jpg" alt="Leader 1" className="team-img" />
                    <div className="card-body text-start">
                      <p className="team-title">Mr. Vedprakash Chiripal</p>
                      <p className="text-muted mb-0">Group Chairman</p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4">
                  <div className="card team-card">
                    <img src="https://chiripalgroup.com/img/Mr.-Jaiprakash-Chiripal.jpg" alt="Leader 2"
                      className="team-img" />
                    <div className="card-body text-start">
                      <p className="team-title">Mr. Jaiprakash Chiripal</p>
                      <p className="text-muted mb-0">Promoter</p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4">
                  <div className="card team-card">
                    <img src="https://chiripalgroup.com/img/mr.-jyotiprasad-chiripal.jpg" alt="Leader 3"
                      className="team-img" />
                    <div className="card-body text-start">
                      <p className="team-title">Mr. Jyotiprasad Chiripal</p>
                      <p className="text-muted mb-0">Promoter</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* <!-- Slide 2 --> */}
            <div className="carousel-item">
              <div className="row g-4">
                <div className="col-12 col-sm-6 col-md-4">
                  <div className="card team-card">
                    <img src="https://chiripalgroup.com/img/mr.-brijmohan-chiripal.jpg" alt="Leader 4"
                      className="team-img" />
                    <div className="card-body text-start">
                      <p className="team-title">Mr.Brijmohan Chiripal </p>
                      <p className="text-muted mb-0">Promoter</p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4">
                  <div className="card team-card">
                    <img src="https://chiripalgroup.com/img/mr.-vishal-chiripal.jpg" alt="Leader 5"
                      className="team-img" />
                    <div className="card-body text-start">
                      <p className="team-title">Mr. Vishal Chiripap</p>
                      <p className="text-muted mb-0">Promoter</p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4">
                  <div className="card team-card">
                    <img src="https://chiripalgroup.com/img/mr.-deepak-chiripal.jpg" alt="Leader 6"
                      className="team-img" />
                    <div className="card-body text-start">
                      <p className="team-title">Ms. Deepak Chiripal</p>
                      <p className="text-muted mb-0">Promoter</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* <!-- Slide 3 --> */}
            <div className="carousel-item">
              <div className="row g-4">
                <div className="col-12 col-sm-6 col-md-4">
                  <div className="card team-card">
                    <img src="https://chiripalgroup.com/img/Mr.-Ronak-Chiripal.jpg" alt="Leader 7"
                      className="team-img" />
                    <div className="card-body text-start">
                      <p className="team-title">Mr. Ronak Chiripal</p>
                      <p className="text-muted mb-0">Promoter
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4">
                  <div className="card team-card">
                    <img src="https://chiripalgroup.com/img/mr-vansh-chiripal.jpg" alt="Leader 8"
                      className="team-img" />
                    <div className="card-body text-start">
                      <p className="team-title">Mr. Vansh Chiripal</p>
                      <p className="text-muted mb-0">Promoter</p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 col-md-4">
                  <div className="card team-card">
                    <img src="https://chiripalgroup.com/img/mr.-vedprakash-chiripal.jpg" alt="Leader 9"
                      className="team-img" />
                    <div className="card-body text-start">
                      <p className="team-title">Mr. Vedprakash Chiripal</p>
                      <p className="text-muted mb-0">Group Chairman</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* <!-- Controls --> */}
          <button className="carousel-control-prev" type="button" data-bs-target="#teamCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#teamCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>

          {/* <!-- Dots --> */}
          <div className="carousel-indicators mt-4">
            <button type="button" data-bs-target="#teamCarousel" data-bs-slide-to="0" className="active"
              aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#teamCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#teamCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
        </div>
      </div>
    </>
  )
}
