import "../style/Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faGoogle,
} from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <p>© 2026 Employee Management System. All Rights Reserved.</p>

        <div className="footer-links">
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
          <a href="/terms">Terms of Use</a>
        </div>

      </div>

      <div className="footer-social">
        <a href="https://instagram.com">
          <FontAwesomeIcon icon={faInstagram} />
        </a>

        <a href="mailto:info@gmail.com">
          <FontAwesomeIcon icon={faGoogle} />
        </a>
      </div>

      <div className="footer-credit">
        <p>Code & Design by <strong>Sanjivani Patil</strong></p>
        <p>Powered by <strong>Employee Management System</strong></p>
      </div>

    </footer>
  );
}

export default Footer;