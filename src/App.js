import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const placements = [
  ["adharsh.jpg", "Adharsh P"],
  ["adilck.jpg", "Adhil CK"],
  ["shadiya.jpg", "Shadhiya V"],
  ["jishnu.jpg", "Jishnu KP"],
  ["shifa.jpg", "Shifa"],
  ["jasim.jpg", "Jasim"],
  ["jayasree.jpg", "Jayasree"],
  ["hiba mol.jpg", "Hebamol C"],
  ["arjun.jpg", "Arjun P"],
  ["ashitha.jpg", "Ashitha"],
  ["midhun ok.jpg", "Midhun OK"],
  ["PLACEMENT HENNA PARWEEN.jpg", "Henna Parween K"],
  ["shemil.jpg", "Shemil PT"],
  ["shibila.jpg", "Shibila"],
  ["adhil dm diya.jpg", "Muhammed Adhil"]
];

const group = [
  ["/grp_img/WhatsApp Image 2025-05-06 at 11.00.44_20c3ecaa.jpg", "Group photo at a Suha Group event"],
  ["/grp_img/WhatsApp Image 2025-05-06 at 11.00.44_abf936c3.jpg", "Suha Digitech reception and office entrance"],
  ["/grp_img/WhatsApp Image 2025-05-06 at 11.00.44_ae24b114.jpg", "Certificate presentation at a Suha Group event"],
  ["/grp_img/WhatsApp Image 2025-05-06 at 11.00.45_914a6e71.jpg", "Attendees at a Suha Group gathering"],
  ["/grp_img/WhatsApp Image 2025-05-06 at 11.00.45_a0ae720b.jpg", "Suha Medical Centre exterior and group photo"],
  ["/grp_img/WhatsApp Image 2025-05-06 at 11.00.46_93ba8941.jpg", "Suha Gold & Diamonds storefront"],
];


const teamMembers = [
  {
    image: "/images/teams/fasal.jpg",
    name: "Fadlu Rahman",
    designation: "Academic Director",
    experience: "7+ Years of Experience in AI & Software Development",
  },
  {
    image: "/images/teams/shabin.png",
    name: "Shabin N",
    designation: "Academic Director",
    experience: "Commonwealth Scholar, UCL, London.",
  },
  {
    image: "/images/teams/anjana.jpg",
    name: "Anjana Jayakumar",
    designation: "AI Development,Data Science and Python Trainer",
    experience: "4+ Years Experience",
  },
  {
    image: "/images/teams/yahya1.jpg",
    name: "Yahya KT",
    designation: "AI Development,Data Science and Python Trainer",
    experience: "4+ Years Experience",
  },
  {
    image: "/images/teams/niya.png",
    name: "Niya Fathima",
    designation: "Digital Marketing with Graphic Design Trainer",
    experience: "3+ Years Experience",
  },
  {
    image: "/images/teams/diya.png",
    name: "Diya Mehrin",
    designation: "Digital Marketing with Graphic Design Trainer",
    experience: "3+ Years Experience",
  },
     {
    image: "/images/teams/munavir.jpg",
    name: "Munavir Ali",
    designation: "Mentor",
    experience: "4+ Years Experience",
  },
   {
    image: "/images/teams/jenna.png",
    name: "Sherin Jenna",
    designation: "Mentor",
    experience: "4+ Years Experience",
  },
     {
    image: "/images/teams/neeraja.jpg",
    name: "Neeraja",
    designation: "Mentor",
    experience: "2+ Years Experience",
  },
];

function MyComponent() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <img src="/images/LOGO3.png" alt="Suha Digitech" />
          </div>

          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            &#9776;
          </button>

          <div className={`nav-links ${menuOpen ? "show" : ""}`} id="navLinks">
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#course" onClick={() => setMenuOpen(false)}>Courses</a>
            <a href="#who-we-are" onClick={() => setMenuOpen(false)}>About Us</a>
            <a href="#company" onClick={() => setMenuOpen(false)}>Suha Group</a>
            <a href="#foot" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="container">
          <div className="content">
            <div className="left">
              <h1>
                <span>IT &amp; Digital Skills</span> Training in Nilambur and Kochi
              </h1>

              <p>
                Explore job-oriented IT courses in Kerala with hands-on projects and mentorship.
                Choose from Python Full Stack Development with React, Digital Marketing with Graphic Design,
                Data Science with Analytics, and Artificial Intelligence (AI).
              </p>

              <div className="cta-group">
                <a href="#course" className="cta-btn">🚀 Start Learning</a>
                <div className="phone">
                  📞 <a href="tel:9249057232">Kochi:- 92 49 05 72 32</a>
                </div>
                <div className="phone">
                  📞 <a href="tel:8590338499">Nilambur:- 85 90 33 84 99</a>
                </div>
              </div>

              <div className="tech-stack">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" />
              </div>
            </div>

            <div className="right">
              <div className="image-wrap">
                <img src="/images/men.png" alt="" width="1496" height="1051" fetchPriority="high" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="section-header">
          <h2 className="section-title">OUR PLACEMENTS</h2>
          <p className="section-subtitle">
            Follow us on <a href="https://instagram.com" className="social-link">Instagram</a>
          </p>
        </div>

        <div className="slider-container">
          <Swiper
            className="mySwiper"
            modules={[Autoplay]}
            slidesPerView="auto"
            spaceBetween={20}
            loop={true}
            speed={4000}
            grabCursor={true}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
          >
            {placements.map(([img, name]) => (
              <SwiperSlide key={img}>
                <div className="slide-content">
                  <img loading="lazy" decoding="async" src={`images/${img}`} alt={`Placement announcement for ${name}`} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* COURSES */}
      <section className="course-section" id="course">
        <h2 className="section-heading">Our Featured Courses</h2>

        <div className="course-container">

          <div className="course-card">
            <img loading="lazy" decoding="async" src="/images/ai image.jpg" alt="" className="course-image" />
            <h3 className="course-title">Artificial Intelligence (AI)</h3>
            <div className="course-info">
              <p><i className="fa-regular fa-clock"></i> Duration: <strong>1 Year</strong></p>
              <p>💼 100% Placement Assistance</p>
            </div>
            <a href="/artificial-intelligence-course" className="see-more" aria-label="More details about Artificial Intelligence (AI)">
              More Details
            </a>
          </div>

          <div className="course-card">
            <img loading="lazy" decoding="async" src="/images/image.jpg" alt="" className="course-image" />
            <h3 className="course-title">Python Full Stack Development with React</h3>
            <div className="course-info">
              <p><i className="fa-regular fa-clock"></i> Duration: <strong>6 Months</strong></p>
              <p>💼 100% Placement Assistance</p>
            </div>
            <a href="/python-full-stack-with-react" className="see-more" aria-label="More details about Python Full Stack Development with React">
              More Details
            </a>
          </div>

          <div className="course-card">
            <img loading="lazy" decoding="async" src="/images/ds image.jpg" alt="" className="course-image" />
            <h3 className="course-title">Data Science with Analytics</h3>
            <div className="course-info">
              <p><i className="fa-regular fa-clock"></i> Duration: <strong>7 Months</strong></p>
              <p>💼 100% Placement Assistance</p>
            </div>
            <a href="/data-science-with-analytics" className="see-more" aria-label="More details about Data Science with Analytics">
              More Details
            </a>
          </div>

          <div className="course-card">
            <img loading="lazy" decoding="async" src="/images/digital image.jpg" alt="" className="course-image" />
            <h3 className="course-title">Digital Marketing with Graphic Design</h3>
            <div className="course-info">
              <p><i className="fa-regular fa-clock"></i> Duration: <strong>6 Months</strong></p>
              <p>💼 100% Placement Assistance</p>
            </div>
            <a href="/digital-marketing-with-graphic-design" className="see-more" aria-label="More details about Digital Marketing with Graphic Design">
              More Details
            </a>
          </div>

        </div>
      </section>

      {/* WHO WE ARE */}
      <section id="who-we-are">
        <div className="who-container">

          <div className="who-images">

            <div className="main-image">
              <img loading="lazy" decoding="async"
                src="/images/grand.jpeg"
                alt="Guests cutting the ribbon at a Suha Digitech opening"
              />
            </div>

            <div className="floating-image">
              <img loading="lazy" decoding="async"
                src="/images/IMG_6686.JPG"
                alt="Group gathered at the Suha Digitech reception"
              />
            </div>

          </div>

          <div className="who-content">

            <span className="badge">
              <i className="fas fa-certificate"></i>
              Industry Experts
            </span>

            <h2>
              Gain Expertise from <span>Global</span><br />
              <span>Industry Experts</span>
            </h2>

            <p className="description">
              Suha Digitech is an IT training institute with centres in Nilambur and Kochi.
              Instructors guide learners through software development training, digital marketing and design,
              data science and analytics, and artificial intelligence training.
            </p>

          </div>

        </div>
      </section>
      {/* TEAMS */}
      <section className="team-section">
        <div className="container">

          <div className="team-header">
            <h2>MEET OUR TEAM</h2>
            <p>
              Our experienced professionals are dedicated to helping students
              achieve success through quality training and mentorship.
            </p>
          </div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div className="team-card" key={index}>

                <img loading="lazy" decoding="async" src={member.image} alt={member.name} />

                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="designation">{member.designation}</span>
                  <p className="experience">{member.experience}</p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* COMPANIES */}
      <section className="instagram-section" id="company">
        <div className="container">

          <div className="section-header">
            <h2 className="section-title">Suha Group of Companies</h2>
            <p className="section-subtitle">
              Follow us on <a href="https://instagram.com" className="social-link">Instagram</a>
            </p>
          </div>

          <div className="slider-container">

            <Swiper
              className="mySwiper"
              modules={[Autoplay]}
              slidesPerView="auto"
              spaceBetween={20}
              loop={true}
              speed={4000}
              grabCursor={true}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
              }}
            >
              {group.map(([img, alt]) => (
                <SwiperSlide key={img}>
                  <div className="slide-content">
                    <img loading="lazy" decoding="async" src={img} alt={alt} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

          </div>



          <div className="logos-section">
            <div className="section-header">
              <h3 className="section-title">Our Companies</h3>
            </div>

            <div className="logos-container">
              <div className="logo-box"><img loading="lazy" decoding="async" src="/grp_img/GOLD.jpg" alt="Gold" /></div>
              <div className="logo-box"><img loading="lazy" decoding="async" src="/images/LOGOS/MEDICAL.jpg" alt="Medical" /></div>
              <div className="logo-box"><img loading="lazy" decoding="async" src="/images/LOGOS/DIGITECH.jpg" alt="Digitech" /></div>
              <div className="logo-box"><img loading="lazy" decoding="async" src="/images/LOGOS/BULDING.jpg" alt="Building" /></div>
              <div className="logo-box"><img loading="lazy" decoding="async" src="/images/LOGOS/PHARMACY.jpg" alt="Pharmacy" /></div>
              <div className="logo-box"><img loading="lazy" decoding="async" src="/images/LOGOS/TYRE.jpg" alt="Tyre" /></div>
            </div>
          </div>

        </div>
      </section>

      {/* WHY SUHA */}
      <section id="why-suha">
        <div className="container">
          <span className="section-label">Our Commitment to Excellence</span>

          <h2>
            Why Choose <span className="highlight">Suha Digitech</span>
          </h2>

          <div className="features">

            <div className="feature-box">
              <img loading="lazy" decoding="async" src="/images/handshake-svgrepo-com (1).svg" alt="" />
              <h3>Career-Focused Support</h3>
            </div>

            <div className="feature-box">
              <img loading="lazy" decoding="async" src="/images/suit-and-tie-outfit.png" alt="" />
              <h3>Expert Mentorship</h3>
            </div>

            <div className="feature-box">
              <img loading="lazy" decoding="async" src="/images/icons8-coding-50.png" alt="" />
              <h3>Project-Based Learning</h3>
            </div>

            <div className="feature-box">
              <img loading="lazy" decoding="async" src="/images/icons8-iso-50.png" alt="" />
              <h3>International Standards</h3>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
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
    </>
  );
}

export default MyComponent;
