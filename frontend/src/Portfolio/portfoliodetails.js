import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./allportfolio.css";
import "./portfoliodetails.css";
import detailHeroImage from "../img/team-4.jpeg";
import detailBottomLeftImage from "../img/portfolio-13.jpeg";
import detailBottomRightImage from "../img/portfolio-11.jpeg";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const imageMap = {
  team4: detailHeroImage,
  portfolio13: detailBottomLeftImage,
  portfolio11: detailBottomRightImage,
};

const Portfoliodetails = () => {
  const [portfolioDetailsData, setPortfolioDetailsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPortfolioDetailsData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/portfoliodetails`);
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "Failed to fetch portfolio details content");
        }

        setPortfolioDetailsData(payload.data);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioDetailsData();
  }, []);

  if (loading) {
    return <div style={{ padding: "40px" }}>Loading portfolio details content...</div>;
  }

  if (error || !portfolioDetailsData) {
    return <div style={{ padding: "40px" }}>Unable to load portfolio details content: {error}</div>;
  }

  return (
    <>
      <section className="allportfolio-hero">
        <div className="allportfolio-hero-images" aria-hidden="true"></div>

        <div className="allportfolio-hero-bubbles" aria-hidden="true">
          <span className="bubble bubble-lg"></span>
          <span className="bubble bubble-md"></span>
          <span className="bubble bubble-sm"></span>
        </div>

        <div className="allportfolio-hero-content">
          <div className="allportfolio-hero-breadcrumb">
            <Link to="/">{portfolioDetailsData.hero.breadcrumb[0]}</Link>
            <span>|</span>
            <Link to="/Portfolio/allportfolio">{portfolioDetailsData.hero.breadcrumb[1]}</Link>
            <span>|</span>
            <span>{portfolioDetailsData.hero.breadcrumb[2]}</span>
          </div>
        </div>
      </section>

      <section className="portfoliodetails-content-section">
        <div className="portfoliodetails-container">
          <div className="portfoliodetails-top-row">
            <div className="portfoliodetails-top-image-wrap">
              <img
                src={imageMap[portfolioDetailsData.topSection.image.key]}
                alt={portfolioDetailsData.topSection.image.alt}
                className="portfoliodetails-top-image"
              />
            </div>

            <aside className="portfoliodetails-info-card">
              <h3>{portfolioDetailsData.topSection.infoCard.title}</h3>
              <div className="portfoliodetails-info-list">
                {portfolioDetailsData.topSection.infoCard.items.map((item, index) => (
                  <div className="portfoliodetails-info-item" key={`${item.label}-${index}`}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>

              <div className="portfoliodetails-share">
                <h4>{portfolioDetailsData.topSection.infoCard.share.title}</h4>
                <div className="portfoliodetails-share-icons">
                  {portfolioDetailsData.topSection.infoCard.share.icons.map((icon) => (
                    <a href={icon.href} aria-label={icon.label} key={icon.label}>
                      {icon.text}
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <h2 className="portfoliodetails-title">{portfolioDetailsData.content.title}</h2>
          <p className="portfoliodetails-text">{portfolioDetailsData.content.intro}</p>

          <h3 className="portfoliodetails-subtitle">{portfolioDetailsData.content.sectionOne.subtitle}</h3>
          <div className="portfoliodetails-image-row">
            {portfolioDetailsData.content.sectionOne.images.map((image) => (
              <img src={imageMap[image.key]} alt={image.alt} key={image.key} />
            ))}
          </div>

          {portfolioDetailsData.content.sectionOne.paragraphs.map((paragraph, index) => (
            <p className="portfoliodetails-text" key={index}>
              {paragraph}
            </p>
          ))}

          <h3 className="portfoliodetails-subtitle">{portfolioDetailsData.content.sectionTwo.subtitle}</h3>
          <p className="portfoliodetails-text">{portfolioDetailsData.content.sectionTwo.paragraph}</p>
        </div>
      </section>
    </>
  );
};

export default Portfoliodetails;
