import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import notFoundImage from "../img/404.jpeg";
import "./error.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const Error = () => {
  const [errorPageData, setErrorPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchErrorPageContent = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/errorpage`);
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "Failed to fetch error page content");
        }

        setErrorPageData(payload.data);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchErrorPageContent();
  }, []);

  if (loading) {
    return <div style={{ padding: "40px" }}>Loading error page content...</div>;
  }

  if (error || !errorPageData) {
    return <div style={{ padding: "40px" }}>Unable to load error page content: {error}</div>;
  }

  return (
    <section className="error-page-section">
      <div className="error-page-container">
        <img src={notFoundImage} alt={errorPageData.image.alt} className="error-page-image" />
        <h1 className="error-page-title">{errorPageData.title}</h1>
        <p className="error-page-text">
          {errorPageData.description}
        </p>
        <Link to={errorPageData.cta.href} className="error-page-home-btn">
          {errorPageData.cta.label}
        </Link>
      </div>
    </section>
  );
};

export default Error;
