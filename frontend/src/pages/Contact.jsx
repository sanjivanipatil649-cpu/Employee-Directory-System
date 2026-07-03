import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import Footer from "../component/Footer";

import "../style/Contact.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot
} from "@fortawesome/free-solid-svg-icons";

function Contact() {

  return (
    <>
      <Navbar />

      <div className="layout">

        <Sidebar />

        <div className="contact-container">

          <h1>Contact Us</h1>

          <p>
            Have questions? We'd love to hear from you.
          </p>

          <div className="contact-card">

            <div className="contact-item">

              <div className="contact-icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>

              <div className="contact-info">
                <h3>Email</h3>
                <p>support@employeems.com</p>
              </div>

            </div>

            <div className="contact-item">

              <div className="contact-icon">
                <FontAwesomeIcon icon={faPhone} />
              </div>

              <div className="contact-info">
                <h3>Phone</h3>
                <p>+91 9876543210</p>
              </div>

            </div>

            <div className="contact-item">

              <div className="contact-icon">
                <FontAwesomeIcon icon={faLocationDot} />
              </div>

              <div className="contact-info">
                <h3>Address</h3>
                <p>Pune, Maharashtra, India</p>
              </div>

            </div>

            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Message Sent Successfully!");
              }}
            >

              <input
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                required
              />

              <textarea
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>

              <button type="submit">
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Contact;