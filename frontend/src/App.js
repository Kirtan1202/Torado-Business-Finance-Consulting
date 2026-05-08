import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Link,
} from "react-router-dom";

import {
  FiPlus,
  FiSearch,
  FiMenu,
  FiX,
  FiMoon,
  FiSun,
} from "react-icons/fi";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaGlobe,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaArrowUp
} from "react-icons/fa";

import "./App.css";

import Home from "./home";

/* Services */
import Services from "./Services/services";
import ServiceDetails from "./Services/service-details";

/* Pages */
import AboutUs from "./Pages/aboutus";
import CompanyHistory from "./Pages/companyhistory";
import Team from "./Pages/team";
import PricingPlan from "./Pages/pricingplan";
import Testimonials from "./Pages/testimonials";
import Faq from "./Pages/faq";
import Privacypolicy from "./Pages/privacypolicy";
import Termsconditions from "./Pages/termsconditions";
import Error from "./Pages/error";

/* Portfolio */
import Allportfolio from "./Portfolio/allportfolio";
import Portfoliodetails from "./Portfolio/portfoliodetails";

/* Blog */
import Bloglayout from "./Blog/bloglayout";
import Singlebloglayout from "./Blog/singlebloglayout";

/* Contact */
import Contact from "./contact";
import AdminApp from "./admin/AdminApp";


/* ================= FOOTER ================= */

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const Footer = ({ settings }) => {
  const contactPhone = settings?.phone || "(800) 216 2020";
  const contactEmail = settings?.email || "info@mafi.com";
  const contactAddress =
    settings?.address || "No. 12, Ribon Building, Walse street, Australia";
  const footerContent =
    settings?.footerContent || "Torado is proudly owned by EnvyTheme";
  const footerLogo = settings?.logo ? `${API_BASE_URL}${settings.logo}` : "";

  return (
    <div className="footer-wrapper">

      <div className="subscribe-banner">
        <div className="subscribe-content">
          <h2>
            2000+ Our Clients Are <br />
            Subscribe Around The World
          </h2>

          <div className="subscribe-form">
            <input type="email" placeholder="Email Address" />
            <button>Subscribe Now</button>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-container">

          <div className="footer-col">
            {footerLogo ? (
              <img src={footerLogo} alt="Torado" style={{ maxWidth: "150px", marginBottom: "16px" }} />
            ) : (
              <h3 className="footer-logo">Torado</h3>
            )}
            <p>
              It is a long established fact that a reader will be distracted
              readable content of a page when looking at its layout.
            </p>

            <div className="mini-subscribe">
              <input type="email" placeholder="Email Address" />
              <button>
                <FaPaperPlane />
              </button>
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>About Us</li>
              <li>Company History</li>
              <li>Need A Career</li>
              <li>Blog Posts</li>
              <li>Services</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>Make Appointment</li>
              <li>Our Case Studies</li>
              <li>Free Consulting</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="contact-info">
              <li><FaPhoneAlt /> {contactPhone}</li>
              <li><FaEnvelope /> {contactEmail}</li>
              <li><FaGlobe /> www.envytheme.com</li>
              <li><FaMapMarkerAlt /> {contactAddress}</li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          © <span>Torado</span> {footerContent}
        </div>
      </footer>



      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <FaArrowUp />
      </button>

    </div>
  );
};

/* ================= MAIN APP ================= */

function PublicApp() {
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [settings, setSettings] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem("site-theme") || "light");

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("site-theme", theme);
  }, [theme]);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/cms/settings`);
        const payload = await response.json();

        if (response.ok && payload.success) {
          setSettings(payload.data || null);
        }
      } catch (_error) {
        setSettings(null);
      }
    };

    fetchSettings();
  }, []);

  const toggle = (menu) => {
    setOpen(open === menu ? null : menu);
  };

  const closeAll = () => {
    setMobile(false);
    setOpen(null);
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="navbar-container">

          <Link to="/" className="logo">Torado</Link>

          <nav className={`nav-links ${mobile ? "active" : ""}`}>

            {/* HOME */}
            <NavLink to="/" className="nav-link" onClick={closeAll}>
              Home <FiPlus className="chev" />
            </NavLink>

            {/* SERVICES */}
            <div
              className={`nav-item ${open === "services" ? "open" : ""}`}
              onMouseEnter={() => window.innerWidth > 992 && setOpen("services")}
              onMouseLeave={() => window.innerWidth > 992 && setOpen(null)}
            >
              <span onClick={() => toggle("services")}>
                Services <FiPlus className="chev" />
              </span>

              <div className="dropdown">
                <NavLink to="/services" onClick={closeAll}>All Services</NavLink>
                <NavLink to="/service-details" onClick={closeAll}>Service Details</NavLink>
              </div>
            </div>

            {/* PAGES */}
            <div
              className={`nav-item ${open === "pages" ? "open" : ""}`}
              onMouseEnter={() => window.innerWidth > 992 && setOpen("pages")}
              onMouseLeave={() => window.innerWidth > 992 && setOpen(null)}
            >
              <span onClick={() => toggle("pages")}>
                Pages <FiPlus className="chev" />
              </span>

              <div className="dropdown large">
                <NavLink to="Pages/aboutus" onClick={closeAll}>About Us</NavLink>
                <NavLink to="Pages/companyhistory" onClick={closeAll}>Company History</NavLink>
                <NavLink to="Pages/team" onClick={closeAll}>Team</NavLink>
                <NavLink to="Pages/pricingplan" onClick={closeAll}>Pricing Plan</NavLink>
                <NavLink to="Pages/testimonials" onClick={closeAll}>Testimonials</NavLink>
                <NavLink to="Pages/faq" onClick={closeAll}>FAQ</NavLink>
                <NavLink to="Pages/privacypolicy" onClick={closeAll}>Privacy Policy</NavLink>
                <NavLink to="Pages/termsconditions" onClick={closeAll}>Terms & Conditions</NavLink>
                <NavLink to="Pages/error" onClick={closeAll}>404 Error Page</NavLink>
              </div>
            </div>

            {/* PORTFOLIO */}
            <div
              className={`nav-item ${open === "portfolio" ? "open" : ""}`}
              onMouseEnter={() => window.innerWidth > 992 && setOpen("portfolio")}
              onMouseLeave={() => window.innerWidth > 992 && setOpen(null)}
            >
              <span onClick={() => toggle("portfolio")}>
                Portfolio <FiPlus className="chev" />
              </span>

              <div className="dropdown">
                <NavLink to="Portfolio/allportfolio" onClick={closeAll}>All Portfolio</NavLink>
                <NavLink to="Portfolio/portfoliodetails" onClick={closeAll}>Portfolio Details</NavLink>
              </div>
            </div>

            {/* BLOG */}
            <div
              className={`nav-item ${open === "blog" ? "open" : ""}`}
              onMouseEnter={() => window.innerWidth > 992 && setOpen("blog")}
              onMouseLeave={() => window.innerWidth > 992 && setOpen(null)}
            >
              <span onClick={() => toggle("blog")}>
                Blog <FiPlus className="chev" />
              </span>

              <div className="dropdown">
                <div className="drop-plus">
                  <NavLink to="Blog/bloglayout" onClick={closeAll}>
                    Blog Layout
                  </NavLink>
                  <FiPlus />
                </div>
                <div className="drop-plus">
                  <NavLink to="Blog/singlebloglayout" onClick={closeAll}>
                    Single Blog Layout
                  </NavLink>
                  <FiPlus />
                </div>
              </div>
            </div>

            <NavLink to="/contact" className="nav-link" onClick={closeAll}>
              Contact
            </NavLink>

            
          </nav>

          <div className="nav-right">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
              aria-label={theme === "light" ? "Enable dark mode" : "Enable light mode"}
              title={theme === "light" ? "Dark mode" : "Light mode"}
            >
              {theme === "light" ? <FiMoon /> : <FiSun />}
            </button>
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              aria-expanded={searchOpen}
            >
              <FiSearch className="search-icon" />
            </button>
            <Link to="/contact" className="contact-btn">
              Contact Us
            </Link>
            <Link to="/admin" className="contact-btn">
              Admin Panel
            </Link>
            <div className="mobile-toggle" onClick={() => setMobile(!mobile)}>
              {mobile ? <FiX /> : <FiMenu />}
            </div>
          </div>

        </div>
      </header>

      <div className={`search-panel ${searchOpen ? "open" : ""}`}>
        <div className="search-panel-inner">
          <form className="search-form" role="search" onSubmit={(e) => e.preventDefault()}>
            <input
              type="search"
              className="search-input"
              placeholder="Search here...."
              aria-label="Search"
            />
            <button type="submit" className="search-submit" aria-label="Submit search">
              <FiSearch />
            </button>
          </form>
          <button
            type="button"
            className="search-close-btn"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            <FiX />
          </button>
        </div>
      </div>

      {/* ================= ROUTES ================= */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/service-details" element={<ServiceDetails />} />
        <Route path="Pages/aboutus" element={<AboutUs />} />
        <Route path="Pages/companyhistory" element={<CompanyHistory />} />
        <Route path="Pages/team" element={<Team/>} />
        <Route path="Pages/pricingplan" element={<PricingPlan />} />
        <Route path="Pages/testimonials" element={<Testimonials />} />
        <Route path="Pages/faq" element={<Faq />} />
        <Route path="Pages/privacypolicy" element={<Privacypolicy />} />
        <Route path="Pages/termsconditions" element={<Termsconditions />} />
        <Route path="Pages/error" element={<Error/>} />
        <Route path="Portfolio/allportfolio" element={<Allportfolio />} />
        <Route path="Portfolio/portfoliodetails" element={<Portfoliodetails />} />
        <Route path="Blog/bloglayout" element={<Bloglayout />} />
        <Route path="Blog/singlebloglayout" element={<Singlebloglayout />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="*" element={<Error />} />
      </Routes>

      <Footer settings={settings} />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/*" element={<PublicApp />} />
      </Routes>
    </Router>
  );
}

export default App;
