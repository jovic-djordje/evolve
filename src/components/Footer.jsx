import { Link } from "react-router-dom";
import "./footer.style.css";

const Footer = () => {
  return (
    <footer>
      <div className="footer-holder">
        <Link
          to="https://jovicweb.dev/"
          target="_blank"
          className="footer-credit"
        >
          Credits
        </Link>

        <div className="socials-holder">
          <Link
            to="https://www.instagram.com/evolve_keepchanging"
            target="_blank"
            className="social"
          >
            Instagram
          </Link>
          <Link
            to="https://www.linkedin.com/company/evolve-keepchanging/"
            target="_blank"
            className="social"
          >
            Linkedin
          </Link>
        </div>

        <span className="copy">© 2026 evolve. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
