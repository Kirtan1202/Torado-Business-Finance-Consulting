import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./allportfolio.css";
import team1 from "../img/team-1.jpeg";
import team2 from "../img/team-2.jpeg";
import team3 from "../img/team-3.jpeg";
import team4 from "../img/team-4.jpeg";
import team5 from "../img/team-5.jpeg";
import team6 from "../img/team-6.jpeg";
import team7 from "../img/team-7.jpeg";
import team8 from "../img/team-8.jpeg";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const imageMap = {
  team1,
  team2,
  team3,
  team4,
  team5,
  team6,
  team7,
  team8,
};

const Allportfolio = () => {
  const [allPortfolioData, setAllPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAllPortfolioData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/allportfolio`);
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "Failed to fetch all portfolio content");
        }

        setAllPortfolioData(payload.data);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllPortfolioData();
  }, []);

  if (loading) {
    return <div style={{ padding: "40px" }}>Loading all portfolio content...</div>;
  }

  if (error || !allPortfolioData) {
    return <div style={{ padding: "40px" }}>Unable to load all portfolio content: {error}</div>;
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
            <Link to="/">{allPortfolioData.hero.breadcrumb[0]}</Link>
            <span>|</span>
            <span>{allPortfolioData.hero.breadcrumb[1]}</span>
          </div>
        </div>
      </section>

      <section className="allportfolio-grid-section">
        <div className="allportfolio-grid-wrap">
          <div className="allportfolio-grid">
            {allPortfolioData.items.map((item, index) => (
              <article className="allportfolio-card" key={`${item.title}-${index}`}>
                <div className="allportfolio-card-media">
                  <img src={imageMap[item.imageKey]} alt={item.title} className="allportfolio-card-image" />
                </div>
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>

          <div className="allportfolio-pagination" aria-label="Portfolio pages">
            <button
              className="allportfolio-page-btn allportfolio-arrow"
              type="button"
              aria-label={allPortfolioData.pagination.previousLabel}
            >
              &#8592;
            </button>
            {allPortfolioData.pagination.pages.map((page, index) => (
              <button
                className={`allportfolio-page-btn ${
                  index + 1 === allPortfolioData.pagination.activePage ? "allportfolio-page-btn--active" : ""
                }`}
                type="button"
                aria-label={`Page ${page}`}
                key={page}
              >
                {page}
              </button>
            ))}
            <button
              className="allportfolio-page-btn allportfolio-arrow"
              type="button"
              aria-label={allPortfolioData.pagination.nextLabel}
            >
              &#8594;
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Allportfolio;
