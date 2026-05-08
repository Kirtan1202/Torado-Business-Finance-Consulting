import React from "react";
import EntityManagerPage from "../components/EntityManagerPage";
import { apiRequest, uploadEntity } from "../api";
import { useAuth } from "../auth/AuthContext";

const ProjectsPage = () => {
  const { token, user } = useAuth();

  return (
    <EntityManagerPage
      title="Projects"
      description="Manage case studies, categories, imagery, and featured success stories."
      canDelete={user?.role === "super-admin"}
      columns={[
        { key: "title", label: "Title" },
        { key: "category", label: "Category" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "title", label: "Title" },
        { name: "clientName", label: "Client" },
        { name: "category", label: "Category" },
        { name: "summary", label: "Summary", type: "textarea", fullWidth: true },
        { name: "content", label: "Detailed content", type: "textarea", fullWidth: true },
        { name: "results", label: "Results", type: "textarea", fullWidth: true },
        { name: "gallery", label: "Gallery image URLs", type: "textarea", fullWidth: true },
        { name: "featured", label: "Feature on site", type: "checkbox" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: [
            { label: "Active", value: "active" },
            { label: "Inactive", value: "inactive" },
          ],
        },
        { name: "metaTitle", label: "SEO meta title" },
        { name: "metaDescription", label: "SEO meta description", type: "textarea", fullWidth: true },
        { name: "seoKeywords", label: "SEO keywords" },
        { name: "coverImage", label: "Cover image", type: "file" },
      ]}
      initialValues={{
        title: "",
        clientName: "",
        category: "",
        summary: "",
        content: "",
        results: "",
        gallery: "",
        featured: false,
        status: "active",
        metaTitle: "",
        metaDescription: "",
        seoKeywords: "",
        coverImage: null,
      }}
      toFormValues={(item) => ({
        ...item,
        featured: Boolean(item.featured),
        results: (item.results || []).join(", "),
        gallery: (item.gallery || []).join(", "),
        metaTitle: item.seo?.metaTitle || "",
        metaDescription: item.seo?.metaDescription || "",
        seoKeywords: (item.seo?.keywords || []).join(", "),
      })}
      fetchItems={() => apiRequest("/api/admin/projects", { token })}
      createItem={(values) => uploadEntity("/api/admin/projects", values, "coverImage", token)}
      updateItem={(id, values) => uploadEntity(`/api/admin/projects/${id}`, values, "coverImage", token, "PUT")}
      deleteItem={(id) => apiRequest(`/api/admin/projects/${id}`, { method: "DELETE", token })}
    />
  );
};

export default ProjectsPage;
