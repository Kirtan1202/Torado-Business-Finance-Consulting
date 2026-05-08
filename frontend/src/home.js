import React, { useEffect, useState } from "react";
import "./home.css";

import heroImg from "./img/hero-img-4.jpeg";
import pinkImg from "./img/hero-img-5.jpeg";
import purpleImg from "./img/hero-img-6.jpeg";
import growthImg from "./img/simple-img-3.jpeg";
import aboutImgTop from "./img/about-img-3.jpeg";
import aboutImgBottom from "./img/about-img-2.jpeg";
import testimonialWomanImg from "./img/testimonial-img-1.png";
import testimonialClientOne from "./img/client-1.jpeg";
import testimonialClientTwo from "./img/client-2.jpeg";
import portfolio13Img from "./img/portfolio-13.jpeg";
import portfolio2Img from "./img/portfolio-2.jpeg";
import portfolio3Img from "./img/portfolio-3.jpeg";
import portfolio9Img from "./img/portfolio-9.jpeg";
import ctaImgOne from "./img/cta-2.jpeg";
import ctaImgTwo from "./img/cta-1.jpeg";
import skillImgOne from "./img/skill-img-2.jpeg";
import skillImgTwo from "./img/skill-img-3.jpeg";
import blogImgOne from "./img/blog-3.jpeg";
import blogImgTwo from "./img/blog-1.jpeg";
import blogImgThree from "./img/blog-6.jpeg";

import { FaPlay, FaArrowUp } from "react-icons/fa";
import {
  FiBarChart2,
  FiMonitor,
  FiUsers,
  FiTarget,
  FiBriefcase,
  FiMessageSquare,
  FiCalendar,
  FiMessageCircle,
} from "react-icons/fi";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const iconMap = {
  FiBarChart2,
  FiMonitor,
  FiUsers,
  FiTarget,
  FiBriefcase,
  FiMessageSquare,
  FiCalendar,
  FiMessageCircle,
};

const imageMap = {
  heroImg,
  pinkImg,
  purpleImg,
  growthImg,
  aboutImgTop,
  aboutImgBottom,
  testimonialWomanImg,
  testimonialClientOne,
  testimonialClientTwo,
  portfolio13Img,
  portfolio2Img,
  portfolio3Img,
  portfolio9Img,
  ctaImgOne,
  ctaImgTwo,
  skillImgOne,
  skillImgTwo,
  blogImgOne,
  blogImgTwo,
  blogImgThree,
};

const renderLines = (lines = []) =>
  lines.map((line, index) => (
    <React.Fragment key={`${line}-${index}`}>
      {line}
      {index !== lines.length - 1 ? <br /> : null}
    </React.Fragment>
  ));

const Home = () => {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/home`);
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "Failed to fetch home page content");
        }

        setHomeData(payload.data);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) {
    return <div style={{ padding: "40px" }}>Loading home content...</div>;
  }

  if (error || !homeData) {
    return <div style={{ padding: "40px" }}>Unable to load home content: {error}</div>;
  }

  return (
    <>
      <div className="hero-container">
        <div className="hero-left">
          <div className="tag">{homeData.hero.tag}</div>

          <div className="hero-top">
            <h1 className="hero-title">{renderLines(homeData.hero.titleLines)}</h1>
            <div className="video-btn">
              <FaPlay className="play-icon" />
              <span>{homeData.hero.videoLabel}</span>
            </div>
          </div>

          <button className="services-btn">{homeData.hero.ctaButton}</button>
        </div>

        <div className="hero-right">
          <div className="hero-image-wrapper">
            <img src={imageMap[homeData.hero.imageKey]} alt={homeData.hero.imageAlt} />
          </div>

          <div className="cards">
            {homeData.hero.cards.map((card) => (
              <div className={`card ${card.type}-card`} key={card.type}>
                {card.value ? (
                  <div className="card-text">
                    <h2>{card.value}</h2>
                    <p>{card.text}</p>
                  </div>
                ) : (
                  <div className="badge">{card.badge}</div>
                )}
                <img src={imageMap[card.imageKey]} alt={card.alt} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="features-section">
        <div className="features-inner">
          <div className="features-intro">
            <h2>{renderLines(homeData.features.titleLines)}</h2>
            <p>{renderLines(homeData.features.descriptionLines)}</p>
          </div>

          <div className="features-grid">
            {homeData.features.cards.map((card) => {
              const Icon = iconMap[card.iconKey];
              return (
                <article
                  className={`feature-card ${card.active ? "feature-card--active" : ""}`}
                  key={card.title}
                >
                  <div className={`feature-icon ${card.active ? "feature-icon--active" : ""}`}>
                    {Icon ? <Icon /> : null}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{renderLines(card.descriptionLines)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-highlight-section">
        <div className="about-highlight-wrap">
          <div className="about-highlight-left">
            <div className="about-highlight-top-image">
              <img src={imageMap[homeData.about.topImageKey]} alt={homeData.about.topImageAlt} />
              <button className="about-highlight-play" aria-label="Play Video">
                <span className="about-highlight-play-ring">{homeData.about.playRingLabel}</span>
                <span className="about-highlight-play-core">
                  <FaPlay />
                </span>
              </button>
            </div>

            <div className="about-highlight-stats">
              {homeData.about.stats.map((item) => (
                <article key={item.label}>
                  <h3>{item.value}</h3>
                  <p>{item.label}</p>
                </article>
              ))}
            </div>

            <button className="about-highlight-btn">{homeData.about.moreButtonLabel}</button>
          </div>

          <div className="about-highlight-right">
            <div className="about-highlight-tag">{homeData.about.tag}</div>
            <h2>{renderLines(homeData.about.titleLines)}</h2>
            <p>{homeData.about.description}</p>

            <div className="about-highlight-bottom-image">
              <img src={imageMap[homeData.about.bottomImageKey]} alt={homeData.about.bottomImageAlt} />
            </div>
          </div>
        </div>

        <button className="about-highlight-scroll" aria-label="Scroll top">
          <FaArrowUp />
        </button>
      </section>

      <section className="providing-services-section">
        <div className="providing-services-head">
          <div className="providing-services-tag">{homeData.providingServices.tag}</div>
          <h2>{homeData.providingServices.title}</h2>
        </div>

        <div className="providing-services-grid">
          {homeData.providingServices.cards.map((card) => {
            const Icon = iconMap[card.iconKey];
            return (
              <article className="providing-services-card" key={card.title}>
                <div className="providing-services-icon">{Icon ? <Icon /> : null}</div>
                <h3>{card.title}</h3>
                <p>{renderLines(card.descriptionLines)}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="services-gallery-section">
        <div className="services-gallery-grid">
          {homeData.gallery.cards.map((card) => (
            <article className="services-gallery-card" key={card.title}>
              <div className="services-gallery-image-wrap">
                <img src={imageMap[card.imageKey]} alt={card.alt} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.category}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="growth-business-section">
        <div className="growth-business-wrap">
          <div className="growth-business-left">
            <div className="growth-business-tag">{homeData.annualProgression.tag}</div>
            <h2>{renderLines(homeData.annualProgression.titleLines)}</h2>
            <p>{renderLines(homeData.annualProgression.descriptionLines)}</p>

            {homeData.annualProgression.items.map((item) => {
              const Icon = iconMap[item.iconKey];
              return (
                <article className="growth-business-item" key={item.title}>
                  <div className="growth-business-item-icon">{Icon ? <Icon /> : null}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{renderLines(item.descriptionLines)}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="growth-business-right">
            <div className="growth-business-image-wrap">
              <img
                src={imageMap[homeData.annualProgression.imageKey]}
                alt={homeData.annualProgression.imageAlt}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="testimonial-showcase-section">
        <div className="testimonial-showcase-wrap">
          <div>
            <img
              src={imageMap[homeData.testimonials.heroImageKey]}
              alt={homeData.testimonials.heroImageAlt}
            />
          </div>

          <div className="testimonial-showcase-content">
            <div className="testimonial-showcase-tag">{homeData.testimonials.tag}</div>
            <h2>{homeData.testimonials.title}</h2>

            <div className="testimonial-showcase-cards">
              {homeData.testimonials.cards.map((card) => (
                <article className="testimonial-card" key={card.name}>
                  <p>{renderLines(card.quoteLines)}</p>
                  <div className="testimonial-card-footer">
                    <img src={imageMap[card.imageKey]} alt={card.name} />
                    <div>
                      <h3>{card.name}</h3>
                      <span>{card.role}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="consulting-cta-section">
        <div className="consulting-cta-content">
          <div className="consulting-cta-tag">{homeData.cta.tag}</div>
          <h2>{renderLines(homeData.cta.titleLines)}</h2>
          <button className="consulting-cta-btn">{homeData.cta.buttonLabel}</button>
        </div>

        <img
          src={imageMap[homeData.cta.leftImageKey]}
          alt={homeData.cta.leftImageAlt}
          className="consulting-cta-left-image"
        />
        <img
          src={imageMap[homeData.cta.rightImageKey]}
          alt={homeData.cta.rightImageAlt}
          className="consulting-cta-right-image"
        />
      </section>

      <section className="mafi-skills-section">
        <div className="mafi-skills-wrap">
          <div className="mafi-skills-images">
            <div className="mafi-skills-image-small">
              <img src={imageMap[homeData.mafiSkills.smallImageKey]} alt={homeData.mafiSkills.smallImageAlt} />
            </div>
            <div className="mafi-skills-image-large">
              <img src={imageMap[homeData.mafiSkills.largeImageKey]} alt={homeData.mafiSkills.largeImageAlt} />
            </div>
          </div>

          <div className="mafi-skills-content">
            <div className="mafi-skills-tag">{homeData.mafiSkills.tag}</div>
            <h2>{renderLines(homeData.mafiSkills.titleLines)}</h2>
            <p>{renderLines(homeData.mafiSkills.descriptionLines)}</p>

            <div className="mafi-skills-bars">
              {homeData.mafiSkills.bars.map((bar) => (
                <div className="mafi-skill-row" key={bar.label}>
                  <div className="mafi-skill-head">
                    <span>{bar.label}</span>
                    <strong>{bar.value}%</strong>
                  </div>
                  <div className="mafi-skill-track">
                    <span style={{ width: `${bar.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="latest-news-section">
        <div className="latest-news-wrap">
          <div className="latest-news-head">
            <div>
              <div className="latest-news-tag">{homeData.latestNews.tag}</div>
              <h2>{renderLines(homeData.latestNews.titleLines)}</h2>
            </div>
            <button className="latest-news-btn">{homeData.latestNews.buttonLabel}</button>
          </div>

          <div className="latest-news-grid">
            {homeData.latestNews.cards.map((card) => (
              <article className="latest-news-card" key={card.titleLines.join("-")}>
                <div className="latest-news-meta">
                  <span>
                    <FiCalendar /> {card.date}
                  </span>
                  <span>
                    <FiMessageCircle /> {card.comments}
                  </span>
                </div>
                <h3>{renderLines(card.titleLines)}</h3>
                <div className="latest-news-image">
                  <img src={imageMap[card.imageKey]} alt={card.alt} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
