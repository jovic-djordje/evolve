import "./contact.style.css";

const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-holder">
        {/* 1. Naslov ide iznad grida */}
        <h1 className="contact-title about-title">CONTACT US</h1>

        {/* 2. Tekst i kontakt blok dijele isti gornji rub (grid) */}
        <div className="contact-grid">
          <p className="contact-text about-text">
            Based in Cape Town but available for your projects in the rest of
            the World
          </p>

          <div className="contact-details">
            <span className="contact-label">BUSINESS</span>
            <a
              href="mailto:ryan@evolvekeepchanging.com"
              className="studio-mail"
            >
              Ryan@evolvekeepchanging.com
            </a>

            <span className="contact-label">PHONE</span>
            <a href="tel:+27720546508" className="phone-link">
              +27 72 054 6508
            </a>

            <div className="address-block">
              <span className="contact-label">ADDRESS</span>

              <ul className="address-list">
                <li>Fareham St</li>
                <li>Woodstock,</li>
                <li>Cape Town, 7915</li>
              </ul>
            </div>

            <img
              src="/images/contact-01.webp"
              alt="Woman holding a phone in a dimly lit studio"
              className="contact-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
