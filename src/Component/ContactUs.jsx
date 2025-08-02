import React from 'react';
import '../Component/ContactUs.css';

export default function ContactUs() {
  return (
    <>
      <section>
        <img
          src="https://chiripalgroup.com/img/contact.jpg"
          alt="Chiripal Innetiatives"
          className="about-image"
        />
      </section>

      <div className="container">
        <h2 className="contact-heading">Contact Us</h2>
        <div className="row g-4">
          {/* Left Contact Info */}
          <div className="col-lg-6">
            <div className="contact-box">
              <h5><i className="bi bi-geo-alt-fill"></i> Chiripal Group of Companies:</h5>
              <p>
                Chiripal House, Shivranjani Cross Road, 132 Feet Ring Rd, Satellite, Ahmedabad,<br />
                Gujarat 380015
              </p>

              <h5 className="mt-4"><i className="bi bi-telephone-fill"></i> Phone:</h5>
              <p>(+79) 6966 0000</p>

              <h5 className="mt-4"><i className="bi bi-envelope-fill"></i> Write Us:</h5>
              <p>corporate@chiripalgroup.com</p>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="col-lg-6">
            <div className="contact-box">
              <form>
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  placeholder="Enter your name"
                  required
                />

                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />

                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  className="form-control"
                  placeholder="Enter your phone number"
                />

                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  className="form-control"
                  rows="3"
                  placeholder="Type your message..."
                ></textarea>

                <button type="submit" className="btn btn-submit mt-2">Submit</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid map_location">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3672.0009046757564!2d72.530744!3d23.023739!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84cf0a8203a1%3A0x136a9d45ea7a1e70!2sChiripal%20Group%20of%20Companies!5e0!3m2!1sen!2sin!4v1744163406495!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </>
  );
}
