import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./testimonials.css";
import { FaStar } from "react-icons/fa";
import testimonial from "../img/testimonial-bg.jpeg";
import client1 from "../img/client-1.jpeg";
import client2 from "../img/client-2.jpeg";
import client3 from "../img/client-3.jpeg";
import client4 from "../img/client-4.jpeg";
import client3Alt from "../img/default (1).jpeg";
import client4Alt from "../img/default (2).jpeg";
import partner1 from "../img/partner-1.jpeg";
import partner2 from "../img/partner-2.jpeg";
import partner3 from "../img/partner-3.jpeg";
import partner4 from "../img/partner-4.jpeg";
import partner5 from "../img/partner-5.jpeg";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const imageMap = {
    testimonialBg: testimonial,
    client1,
    client2,
    client3,
    client4,
    client3Alt,
    client4Alt,
    partner1,
    partner2,
    partner3,
    partner4,
    partner5,
};

const Testimonials = () => {
  const [testimonialData, setTestimonialData] = useState(null);
  const [managedTestimonials, setManagedTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const [pageResponse, cmsResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/api/testimonials`),
          fetch(`${API_BASE_URL}/api/cms/testimonials`),
        ]);
        const [pagePayload, cmsPayload] = await Promise.all([
          pageResponse.json(),
          cmsResponse.json(),
        ]);

        if (!pageResponse.ok || !pagePayload.success) {
          throw new Error(pagePayload.message || "Failed to fetch testimonials");
        }

        setTestimonialData(pagePayload.data);
        if (cmsResponse.ok && cmsPayload.success) {
          setManagedTestimonials(cmsPayload.data || []);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  if (loading) return <div style={{ padding: "40px" }}>Loading testimonial content...</div>;
  if (error || !testimonialData) {
    return <div style={{ padding: "40px" }}>Unable to load testimonial content: {error}</div>;
  }

  const { hero, cards: testimonialCards, cardText, review, partners } = testimonialData;
  const visibleTestimonials = [
    ...testimonialCards.map((card) => ({
      ...card,
      uniqueKey: `seeded-${card.name}`,
    })),
    ...managedTestimonials.map((card) => ({
      ...card,
      uniqueKey: card._id || `admin-${card.clientName}`,
    })),
  ];
  const resolveTestimonialImage = (card) =>
    card.image ? `${API_BASE_URL}${card.image}` : imageMap[card.imageKey];
    return (
        <>
            {/* ================= testimonials HERO ================= */}
            <section className="testimonials-hero">
                <div className="testimonials-hero-images" aria-hidden="true" />

                <div className="testimonials-hero-bubbles" aria-hidden="true">
                    <span className="bubble bubble-lg" />
                    <span className="bubble bubble-md" />
                    <span className="bubble bubble-sm" />
                </div>

                <div className="testimonials-hero-content">
                    <div className="testimonials-hero-breadcrumb">
                        <Link to="/">{hero.breadcrumb[0]}</Link>
                        <span>|</span>
                        <span>{hero.breadcrumb[1]}</span>
                    </div>
                </div>
            </section>

            {/* Testimonials Card Grid */}
            <section className="testimonials-grid-section">
                <div className="testimonials-grid-container">
                    {visibleTestimonials.map((card) => (
                        <article className="testimonial-card" key={card.uniqueKey}>
                            <div className="testimonial-card-top">
                                <div className="testimonial-user">
                                    <img src={resolveTestimonialImage(card)} alt={card.name || card.clientName} />
                                    <div className="testimonial-user-meta">
                                        <h3>{card.name || card.clientName}</h3>
                                        <p>{card.role || "Client"}</p>
                                    </div>
                                </div>

                                <div className="testimonial-rating-wrap">
                                    <span className="testimonial-quote">"</span>
                                    <div className="testimonial-rating" aria-label="5 star rating">
                                        {Array.from({ length: card.rating || review.stars }).map((_, starIndex) => (
                                            <FaStar key={starIndex} />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <p className="testimonial-card-text">{card.reviewText || cardText}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/*Review Section*/}
            <section className="about-testimonial-section">
                <div className="about-testimonial-wrap">
                    <div className="about-testimonial-visual">
                        <img src={imageMap[review.imageKey]} alt={review.imageAlt} />
                    </div>

                    <div className="about-testimonial-content">
                        <p>"{review.quote}"</p>
                        <div className="about-testimonial-stars" aria-label="5 star rating">
                            {Array.from({ length: review.stars }).map((_, index) => (
                                <FaStar key={index} />
                            ))}
                        </div>
                        <h3>{review.name}</h3>
                        <span>{review.role}</span>
                    </div>
                </div>
            </section>

            {/*Loved By Team Around The World*/}
            <section className="services-partner-section">
                <div className="services-partner-container">
                    <h2>{partners.heading}</h2>
                    <div className="services-partner-logos">
                        {partners.logos.map((logo, index) => (
                            <div className="services-partner-logo-item" key={index}>
                                <img src={imageMap[logo.imageKey]} alt={logo.alt} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Testimonials;
