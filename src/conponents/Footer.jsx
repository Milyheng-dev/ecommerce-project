
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer background-image">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h2 className="footer-logo">
            MuyTeuk
          </h2>
          <p>
            Your trusted online shopping destination.
            Discover great products at great prices.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/about">About Us</a>
        </div>

        {/* Customer Service */}
        <div className="footer-column">
          <h3>Customer Service</h3>
          <a href="/faq">FAQs</a>
          <a href="/shipping">Shipping Information</a>
          <a href="/returns">Returns & Refunds</a>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h3>Contact Us</h3>
          <p>Email: muyteuk@gmail.com</p>
          <p>Phone: +855 9696084</p>
          <p>Location: Phnom Penh, Cambodia</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} <b>MyTeuk.
            All rights reserved.</b>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
