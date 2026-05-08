import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./pricingplan.css";
import aboutImgBottom from "../img/about-img-2.jpeg";
import ctaImgLeft from "../img/cta-3.png";
import ctaImgRight from "../img/cta-4.png";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const imageMap = {
  aboutImgBottom,
  ctaImgLeft,
  ctaImgRight,
};

const renderLines = (lines = []) =>
  lines.map((line, index) => (
    <React.Fragment key={`${line}-${index}`}>
      {line}
      {index !== lines.length - 1 ? <br /> : null}
    </React.Fragment>
  ));

const PricingPlan = () => {
  const [pricingPlanData, setPricingPlanData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPricingPlans = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/pricingplan`);
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "Failed to fetch pricing plans");
        }

        setPricingPlanData(payload.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPricingPlans();
  }, []);

  if (loading) return <div style={{ padding: "40px" }}>Loading pricing content...</div>;
  if (error || !pricingPlanData) {
    return <div style={{ padding: "40px" }}>Unable to load pricing content: {error}</div>;
  }

  const { hero, plans, solution, cta } = pricingPlanData;

  return (
    <>
      {/* ================= Pricng-Plan HERO ================= */}
      <section className="pricing-hero">
        <div className="pricing-hero-images" aria-hidden="true"></div>

        <div className="pricing-hero-bubbles" aria-hidden="true">
          <span className="bubble bubble-lg"></span>
          <span className="bubble bubble-md"></span>
          <span className="bubble bubble-sm"></span>
        </div>

        <div className="pricing-hero-content">
          <div className="pricing-hero-breadcrumb">
            <Link to="/">{hero.breadcrumb[0]}</Link>
            <span>|</span>
            <span>{hero.breadcrumb[1]}</span>
          </div>
        </div>
      </section>
{/*Pricing Plan Cards Section*/}
      <section className="pricing-plan-cards-section">
        <div className="pricing-plan-cards-grid">
          {plans.map((plan) => (
            <article className="pricing-plan-card" key={plan.name}>
              <div className="pricing-plan-card-head">
                <h3>{plan.name}</h3>
                <div className="pricing-plan-price-row">
                  <strong>{plan.price}</strong>
                  <span>{plan.pricePeriod}</span>
                </div>
                <p>{plan.subtitle}</p>
              </div>

              <div className="pricing-plan-mini">{plan.subtitle}</div>

              <ul className="pricing-plan-features">
                {plan.features.map((feature) => (
                  <li key={feature.text} className={feature.ok ? "ok" : "no"}>
                    <span className="plan-icon" aria-hidden="true" />
                    {feature.text}
                  </li>
                ))}
              </ul>

              <button className="pricing-plan-buy-btn">{plan.purchaseButtonLabel}</button>
            </article>
          ))}
        </div>
      </section>
{/*Next Level Business Consulting*/}
      <section className="pricing-solution-section">
        <div className="pricing-solution-wrap">
          <div className="pricing-solution-left">
            <p className="pricing-solution-topline">{solution.topline}</p>
            <h2>{renderLines(solution.titleLines)}</h2>
            <p className="pricing-solution-intro">{solution.intro}</p>

            <div className="pricing-solution-feature-grid">
              {solution.features.map((feature) => (
                <article key={feature.title}>
                  <span className="icon-box" />
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{renderLines(feature.descriptionLines)}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="pricing-solution-stats">
              {solution.stats.map((stat) => (
                <article key={stat.label}>
                  <h4>{stat.value}</h4>
                  <p>{stat.label}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="pricing-solution-right">
            <img src={imageMap[solution.imageKey]} alt={solution.imageAlt} />
          </div>

          
        </div>
      </section>

      <section className="pricing-bottom-cta-section">
        <img src={imageMap[cta.leftImageKey]} alt={cta.leftImageAlt} className="pricing-bottom-left-image" />
        <img src={imageMap[cta.rightImageKey]} alt={cta.rightImageAlt} className="pricing-bottom-right-image" />

        <div className="pricing-bottom-cta-content">
          <h2>{renderLines(cta.titleLines)}</h2>
          <button>{cta.buttonLabel}</button>
        </div>
      </section>
    </>
  );
};

export default PricingPlan;
