import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import "./admin.css";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ServicesPage from "./pages/ServicesPage";
import TeamPage from "./pages/TeamPage";
import TestimonialsPage from "./pages/TestimonialsPage";
import BlogPage from "./pages/BlogPage";
import BlogCategoriesPage from "./pages/BlogCategoriesPage";
import ProjectsPage from "./pages/ProjectsPage";
import FaqsPage from "./pages/FaqsPage";
import MediaPage from "./pages/MediaPage";
import PagesCrudOverviewPage from "./pages/PagesCrudOverviewPage";
import PageContentPage from "./pages/PageContentPage";
import MessagesPage from "./pages/MessagesPage";
import SettingsPage from "./pages/SettingsPage";
import SecurityPage from "./pages/SecurityPage";

const AdminApp = () => (
  <AuthProvider>
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="testimonials" element={<TestimonialsPage />} />
        <Route path="blogs" element={<BlogPage />} />
        <Route path="blog-categories" element={<BlogCategoriesPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="faqs" element={<FaqsPage />} />
        <Route path="media" element={<MediaPage />} />
        <Route path="pages" element={<PagesCrudOverviewPage />} />
        <Route path="pages/:pageKey" element={<PageContentPage />} />
        <Route path="page-content" element={<PageContentPage />} />
        <Route path="page-content/:pageKey" element={<PageContentPage />} />
        <Route path="messages" element={<MessagesPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="security" element={<SecurityPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  </AuthProvider>
);

export default AdminApp;
