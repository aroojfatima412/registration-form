import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-content">
        <div className="footer-about">
          <h2>🎓 Student Registration</h2>

          <p>
            Start your learning journey with us. Register today and build a
            brighter future.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#registration">Registration</a>
          <a href="#students">Students</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>📧 aroojfatima405040@gmail.com</p>
          <p>📞 0308-5657618</p>
          <p>📍 Pakistan</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Student Registration. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
