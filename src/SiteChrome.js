import React, { useState } from "react";

export function SiteHeader({ homePrefix = "", blogActive = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <img src="/images/LOGO3.png" alt="Suha Digitech" />
        </div>

        <button className="hamburger" type="button" aria-label="Toggle navigation" aria-controls="navLinks" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          &#9776;
        </button>

        <div className={`nav-links ${menuOpen ? "show" : ""}`} id="navLinks">
          <a href={homePrefix + "#home"} onClick={() => setMenuOpen(false)}>Home</a>
          <a href={homePrefix + "#course"} onClick={() => setMenuOpen(false)}>Courses</a>
          <a href={homePrefix + "#who-we-are"} onClick={() => setMenuOpen(false)}>About Us</a>
          <a href={homePrefix + "#company"} onClick={() => setMenuOpen(false)}>Suha Group</a>
          <a href={homePrefix + "#foot"} onClick={() => setMenuOpen(false)}>Contact</a>
          <a href="/blog" className={blogActive ? "active" : undefined} aria-current={blogActive ? "page" : undefined} onClick={() => setMenuOpen(false)}>Blog</a>
        </div>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="custom-footer" id="foot">
      <div className="footer-container">

        <div className="footer-left">
          <div className="logo-row">
            <img loading="lazy" decoding="async" src="/images/LOGOS/LOGO 2.png" alt="Suha Digitech" className="footer-logo" />
            <img loading="lazy" decoding="async" src="/images/LOGOS/iso 9001 copy.png" alt="ISO Quality Logo" className="footer-logo-small" />
            <img loading="lazy" decoding="async" src="/images/LOGOS/WhatsApp Image 2025-05-24 at 11.55.50_e5bd1db6.png" alt="ISO Education Logo" className="footer-logo-small" />
            <img loading="lazy" decoding="async" src="/images/LOGOS/IAF.png" alt="IAF Logo" className="footer-logo-small" />
          </div>
        </div>

        <div className="footer-center">
          <h3>Resources</h3>
          <ul>
            <li><a href="/artificial-intelligence-course">Artificial Intelligence (AI)</a></li>
            <li><a href="/data-science-with-analytics">Data Science with Analytics</a></li>
            <li><a href="/python-full-stack-with-react">Python Full Stack Development with React</a></li>
            <li><a href="/digital-marketing-with-graphic-design">Digital Marketing with Graphic Design</a></li>
          </ul>
        </div>

        <div className="footer-right">
          <h3>Contact</h3>
          <a href="https://www.instagram.com/suha.digitech">
            <p>
              <img loading="lazy" decoding="async" src="/images/instagram.png" alt="" className="icon" />
              suha.digitech
            </p>
          </a>
          <p>📧 suhadigitech@gmail.com</p>
          <p>📞 8590338499</p>
          <p><a href="/locations/nilambur">Nilambur campus</a></p>
          <p><a href="/locations/kochi">Kochi campus</a></p>
        </div>

      </div>
    </footer>
  );
}
