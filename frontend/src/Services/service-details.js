import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronDown, FiPlus, FiSearch } from "react-icons/fi";
import "./service-details.css";
import aboutImg3 from "../img/about-img-3.jpeg";
import portfolio11 from "../img/portfolio-11.jpeg";
import portfolio13 from "../img/portfolio-13.jpeg";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const imageMap = {
  aboutImg3,
  portfolio11,
  portfolio13,
};

const ServiceDetails = () => {
  const [serviceDetailsData, setServiceDetailsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServiceDetailsData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/service-details`);
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "Failed to fetch service details content");
        }

        setServiceDetailsData(payload.data);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServiceDetailsData();
  }, []);

  if (loading) {
    return <div style={{ padding: "40px" }}>Loading service details content...</div>;
  }

  if (error || !serviceDetailsData) {
    return <div style={{ padding: "40px" }}>Unable to load service details content: {error}</div>;
  }

  return (
    <>
      {/* ================= SERVICE DETAILS HERO ================= */}
      <section className="service-details-hero">
        <div className="service-details-hero-content">
          <h1>{serviceDetailsData.hero.title}</h1>
          <div className="service-details-breadcrumb">
            <Link to="/">{serviceDetailsData.hero.breadcrumb[0]}</Link>
            <span>|</span>
            <Link to="/services">{serviceDetailsData.hero.breadcrumb[1]}</Link>
            <span>|</span>
            <span>{serviceDetailsData.hero.breadcrumb[2]}</span>
          </div>
        </div>
      </section>

      <section className="service-details-section">
        <div className="service-details-container">
          <aside className="service-details-sidebar">
            <div className="sd-card sd-search-card">
              <input type="text" placeholder="Search" />
              <button aria-label="Search">
                <FiSearch />
              </button>
            </div>

            <div className="sd-card sd-services-card">
              <h3>All Services</h3>
              <ul>
                {serviceDetailsData.servicesList.map((item, index) => (
                  <li key={`${item}-${index}`}>
                    <span className="sd-dot"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sd-hours-card">
              <h3>Opening Hours</h3>
              <div className="sd-hours-row">
                <span>Mon- Fri</span>
                <span>{serviceDetailsData.hours.mondayFriday}</span>
              </div>
              <div className="sd-hours-row">
                <span>Saturday</span>
                <span>{serviceDetailsData.hours.saturday}</span>
              </div>
              <div className="sd-hours-row">
                <span>Sunday</span>
                <span>{serviceDetailsData.hours.sunday}</span>
              </div>
            </div>

            <div className="sd-card sd-appointment-card">
              <h3>{serviceDetailsData.appointment.title}</h3>
              <form>
                <input type="text" placeholder={serviceDetailsData.appointment.namePlaceholder} />
                <input type="email" placeholder={serviceDetailsData.appointment.emailPlaceholder} />
                <div className="sd-select-wrap">
                  <select defaultValue="">
                    <option value="" disabled>
                      {serviceDetailsData.appointment.serviceSelectLabel}
                    </option>
                    {serviceDetailsData.appointment.services.map((service, index) => (
                      <option key={index}>{service}</option>
                    ))}
                  </select>
                  <FiChevronDown />
                </div>
                <textarea placeholder={serviceDetailsData.appointment.messagePlaceholder} rows="4"></textarea>
                <button type="button">{serviceDetailsData.appointment.buttonLabel}</button>
              </form>
            </div>
          </aside>

          <main className="service-details-main">
            {/* ================= SERVICE DETAILS MAIN CONTENT ================= */}
            <div className="sd-main-hero-stack">
              <img
                src={imageMap[serviceDetailsData.mainContent.topImageKey]}
                alt={serviceDetailsData.mainContent.topImageAlt}
                className="sd-main-hero-image sd-main-hero-image--top"
              />
              <div className="sd-main-hero-title-card">
                <h2>{serviceDetailsData.mainContent.mainTitle}</h2>
              </div>
            </div>
            <p>
              {serviceDetailsData.mainContent.description}
            </p>

            <ul className="sd-check-list">
              {serviceDetailsData.mainContent.checkList.map((item, index) => (
                <li key={index}>
                  <FiPlus />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="sd-quote-box">
              <p>
                "{serviceDetailsData.mainContent.quote.text}"
              </p>
              <div className="sd-quote-author">{serviceDetailsData.mainContent.quote.author}</div>
              <span className="sd-quote-mark">"</span>
            </div>

            <h3>{serviceDetailsData.mainContent.subtitle}</h3>
            <p className="sd-subtext">
              {serviceDetailsData.mainContent.subtext}
            </p>

            <div className="sd-progress-grid">
              {serviceDetailsData.mainContent.progressData.map((item) => (
                <div className="sd-progress-item" key={item.label}>
                  <div
                    className="sd-progress-circle"
                    style={{ "--value": `${item.value}%` }}
                  >
                    <span>{item.value}%</span>
                  </div>
                  <h4>{item.label}</h4>
                </div>
              ))}
            </div>

            <div className="sd-bottom-images">
              {serviceDetailsData.mainContent.bottomImages.map((img, index) => (
                <img key={index} src={imageMap[img.imageKey]} alt={img.alt} />
              ))}
            </div>

            <h3 className="sd-last-title">{serviceDetailsData.mainContent.lastTitle}</h3>
            <p className="sd-last-text">
              {serviceDetailsData.mainContent.lastText}
            </p>
          </main>
        </div>
      </section>
    </>
  );
};

export default ServiceDetails;

