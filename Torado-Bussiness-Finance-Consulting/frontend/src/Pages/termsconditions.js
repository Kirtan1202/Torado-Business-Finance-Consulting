import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./termsconditions.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const Termsconditions = () => {
  const [termsConditionsData, setTermsConditionsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTermsConditions = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/termsconditions`);
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "Failed to fetch terms and conditions content");
        }

        setTermsConditionsData(payload.data);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTermsConditions();
  }, []);

  if (loading) {
    return <div style={{ padding: "40px" }}>Loading terms and conditions content...</div>;
  }

  if (error || !termsConditionsData) {
    return <div style={{ padding: "40px" }}>Unable to load terms and conditions content: {error}</div>;
  }


  return (
    <>
      <section className="termsconditions-hero">
        <div className="termsconditions-hero-images" aria-hidden="true"></div>

        <div className="termsconditions-hero-bubbles" aria-hidden="true">
          <span className="bubble bubble-lg"></span>
          <span className="bubble bubble-md"></span>
          <span className="bubble bubble-sm"></span>
        </div>

        <div className="termsconditions-hero-content">
          <div className="termsconditions-hero-breadcrumb">
            <Link to="/">{termsConditionsData.hero.breadcrumb[0]}</Link>
            <span>|</span>
            <span>{termsConditionsData.hero.breadcrumb[1]}</span>
          </div>
        </div>
      </section>

      <div className="page-wrapper">
        <div className="content-container">
          {termsConditionsData.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.title}-${index}`}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
};

export default Termsconditions;
