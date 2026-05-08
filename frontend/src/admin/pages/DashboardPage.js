import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api";
import { useAuth } from "../auth/AuthContext";

const DashboardPage = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const payload = await apiRequest("/api/admin/dashboard", { token });
        setStats(payload.data);
      } catch (requestError) {
        setError(requestError.message);
      }
    };

    loadStats();
  }, [token]);

  if (error) {
    return <div className="admin-panel admin-error">{error}</div>;
  }

  if (!stats) {
    return <div className="admin-panel">Loading dashboard...</div>;
  }

  const totalCards = [
    { label: "Services", value: stats.totals.servicesCount },
    { label: "Team Members", value: stats.totals.teamMembersCount },
    { label: "Blog Posts", value: stats.totals.blogPostsCount },
    { label: "Projects", value: stats.totals.projectsCount },
    { label: "Testimonials", value: stats.totals.testimonialsCount },
    { label: "FAQs", value: stats.totals.faqCount },
    { label: "Media Assets", value: stats.totals.mediaCount },
    { label: "Messages", value: stats.totals.contactMessagesCount },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-stats-grid">
        {totalCards.map((card) => (
          <article className="admin-stat-card" key={card.label}>
            <p>{card.label}</p>
            <strong>{card.value}</strong>
          </article>
        ))}
      </div>

      <div className="admin-page-grid">
        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <p className="admin-panel-kicker">Page managers</p>
              <h3>Direct access to core singleton pages</h3>
            </div>
          </div>
          <div className="quick-link-grid">
            {[
              { label: "Home", to: "/admin/pages/home" },
              { label: "About Us", to: "/admin/pages/aboutUs" },
              { label: "Company History", to: "/admin/pages/companyHistory" },
              { label: "Pricing Plan", to: "/admin/pages/pricingPlan" },
              { label: "Privacy Policy", to: "/admin/pages/privacyPolicy" },
              { label: "Terms & Conditions", to: "/admin/pages/termsConditions" },
              { label: "All Portfolio", to: "/admin/pages/allPortfolio" },
              { label: "Portfolio Details", to: "/admin/pages/portfolioDetails" },
            ].map((item) => (
              <Link className="quick-link-card" key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
        </section>

        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <p className="admin-panel-kicker">Analytics</p>
              <h3>Content mix overview</h3>
            </div>
          </div>
          <div className="chart-stack">
            {stats.analytics.contentMix.map((item) => (
              <div className="chart-row" key={item.label}>
                <div className="chart-row-head">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
                <div className="chart-bar-track">
                  <div className="chart-bar-fill" style={{ width: `${Math.max(item.value * 12, 10)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <p className="admin-panel-kicker">Traffic signals</p>
              <h3>Quick operational snapshot</h3>
            </div>
          </div>
          <div className="analytics-grid">
            {stats.analytics.activitySummary.map((item) => (
              <article className="analytics-tile" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DashboardPage;
