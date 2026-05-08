import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiMessageSquare,
  FiTrendingUp,
  FiAlertTriangle,
  FiDollarSign,
  FiFileText,
  FiBriefcase,
  FiSearch,
  FiMonitor,
} from "react-icons/fi";
import "./services.css";
import simpleImg3 from "../img/simple-img-3.jpeg";
import partner1 from "../img/partner-1.jpeg";
import partner2 from "../img/partner-2.jpeg";
import partner3 from "../img/partner-3.jpeg";
import partner4 from "../img/partner-4.jpeg";
import partner5 from "../img/partner-5.jpeg";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const iconMap = {
  FiMessageSquare,
  FiTrendingUp,
  FiAlertTriangle,
  FiDollarSign,
  FiFileText,
  FiBriefcase,
  FiSearch,
  FiMonitor,
};

const imageMap = {
  simpleImg3,
  partner1,
  partner2,
  partner3,
  partner4,
  partner5,
};

const Services = () => {
  const [servicesData, setServicesData] = useState(null);
  const [managedServices, setManagedServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServicesData = async () => {
      try {
        const [pageResponse, cmsResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/api/services`),
          fetch(`${API_BASE_URL}/api/cms/services`),
        ]);
        const [pagePayload, cmsPayload] = await Promise.all([
          pageResponse.json(),
          cmsResponse.json(),
        ]);

        if (!pageResponse.ok || !pagePayload.success) {
          throw new Error(pagePayload.message || "Failed to fetch services page content");
        }

        setServicesData(pagePayload.data);
        if (cmsResponse.ok && cmsPayload.success) {
          setManagedServices(cmsPayload.data || []);
        }
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServicesData();
  }, []);

  if (loading) {
    return <div style={{ padding: "40px" }}>Loading services content...</div>;
  }

  if (error || !servicesData) {
    return <div style={{ padding: "40px" }}>Unable to load services content: {error}</div>;
  }

  const fallbackServices = servicesData.serviceCards.map((card) => ({
    ...card,
    sourceType: "seeded",
    uniqueKey: `seeded-${card.title}`,
  }));
  const adminServices = managedServices.map((card) => ({
    ...card,
    sourceType: "admin",
    uniqueKey: card._id || `admin-${card.title}`,
  }));
  const visibleServices = [...fallbackServices, ...adminServices];

  const resolveServiceImage = (imagePath) =>
    imagePath ? `${API_BASE_URL}${imagePath}` : "";

  return (
    <>
      <section className="services-hero">
        <div className="services-hero-images" aria-hidden="true"></div>

        <div className="services-hero-bubbles" aria-hidden="true">
          <span className="bubble bubble-lg"></span>
          <span className="bubble bubble-md"></span>
          <span className="bubble bubble-sm"></span>
        </div>

        <div className="services-hero-content">
          <h1>{servicesData.hero.title}</h1>
          <div className="services-hero-breadcrumb">
            <Link to="/">{servicesData.hero.breadcrumb[0]}</Link>
            <span>|</span>
            <span>{servicesData.hero.breadcrumb[1]}</span>
          </div>
        </div>
      </section>

      <section className="services-cards-section">
        <div className="services-cards-container">
          {visibleServices.map((card, index) => {
            const Icon =
              iconMap[card.iconKey] ||
              Object.values(iconMap)[index % Object.values(iconMap).length];
            const imageSrc = resolveServiceImage(card.image);
            return (
              <article className="service-card" key={card.uniqueKey}>
                <div className="service-card-icon-wrap">
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={card.title}
                      className="service-card-icon"
                      style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "12px" }}
                    />
                  ) : Icon ? (
                    <Icon className="service-card-icon" />
                  ) : null}
                </div>
                <h3>{card.title}</h3>
                <p>{card.description || servicesData.serviceCardDescription}</p>
                <Link to={servicesData.serviceCardCtaLink}>{servicesData.serviceCardCtaLabel}</Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="services-skill-section">
        <div className="services-skill-media">
          <img
            src={imageMap[servicesData.skills.imageKey]}
            alt={servicesData.skills.imageAlt}
          />
          <div className="services-skill-badge" aria-hidden="true">
            {servicesData.skills.badgeLetters.map((letter, index) => (
              <span key={`${letter}-${index}`}>{letter}</span>
            ))}
          </div>
        </div>

        <div className="services-skill-content">
          <p className="services-skill-kicker">{servicesData.skills.kicker}</p>
          <h2>{servicesData.skills.title}</h2>
          <p className="services-skill-text">{servicesData.skills.text}</p>

          <div className="services-progress-list">
            {servicesData.skills.bars.map((item) => (
              <div className="services-progress-item" key={item.label}>
                <div className="services-progress-head">
                  <h3>{item.label}</h3>
                  <span>{item.value}%</span>
                </div>
                <div className="services-progress-track">
                  <span style={{ width: `${item.value}%` }}></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-partner-section">
        <div className="services-partner-container">
          <h2>{servicesData.partners.heading}</h2>
          <div className="services-partner-logos">
            {servicesData.partners.logos.map((logo, index) => (
              <div className="services-partner-logo-item" key={`${logo.imageKey}-${index}`}>
                <img src={imageMap[logo.imageKey]} alt={logo.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
