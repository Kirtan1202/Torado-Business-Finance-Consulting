import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const navItems = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/pages/home", label: "Home Page" },
  { to: "/admin/pages/aboutUs", label: "About Us" },
  { to: "/admin/pages/companyHistory", label: "Company History" },
  { to: "/admin/services", label: "Services" },
  { to: "/admin/pages/serviceDetails", label: "Service Details" },
  { to: "/admin/team", label: "Team" },
  { to: "/admin/pages/pricingPlan", label: "Pricing Plan" },
  { to: "/admin/testimonials", label: "Testimonials" },
  { to: "/admin/projects", label: "Projects" },
  { to: "/admin/pages/allPortfolio", label: "All Portfolio" },
  { to: "/admin/pages/portfolioDetails", label: "Portfolio Details" },
  { to: "/admin/blogs", label: "Blogs" },
  { to: "/admin/pages/blogLayout", label: "Blog Layout" },
  { to: "/admin/pages/singleBlogLayout", label: "Blog Details" },
  { to: "/admin/blog-categories", label: "Blog Categories" },
  { to: "/admin/faqs", label: "FAQs" },
  { to: "/admin/pages/contact", label: "Contact Page" },
  { to: "/admin/pages/privacyPolicy", label: "Privacy Policy" },
  { to: "/admin/pages/termsConditions", label: "Terms & Conditions" },
  { to: "/admin/pages/errorPage", label: "404 Page" },
  { to: "/admin/media", label: "Media" },
  { to: "/admin/pages", label: "All Pages" },
  { to: "/admin/messages", label: "Messages" },
  { to: "/admin/settings", label: "Settings" },
  { to: "/admin/security", label: "Security" },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div>
          <p className="admin-sidebar-kicker">Torado CMS</p>
          <h1 className="admin-sidebar-title">Admin Panel</h1>
        </div>
        <nav className="admin-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <p>{user?.name}</p>
          <span>{user?.role}</span>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-topbar-kicker">Business consulting website content</p>
            <h2>Control center</h2>
          </div>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              logout();
              navigate("/admin/login");
            }}
          >
            Logout
          </button>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
