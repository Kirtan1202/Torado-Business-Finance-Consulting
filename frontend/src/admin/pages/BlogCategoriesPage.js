import React from "react";
import EntityManagerPage from "../components/EntityManagerPage";
import { apiRequest } from "../api";
import { useAuth } from "../auth/AuthContext";

const BlogCategoriesPage = () => {
  const { token, user } = useAuth();

  return (
    <EntityManagerPage
      title="Blog Categories"
      description="Create and organize the taxonomies used across the blog."
      canDelete={user?.role === "super-admin"}
      columns={[
        { key: "name", label: "Name" },
        { key: "slug", label: "Slug" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "name", label: "Category name" },
        { name: "description", label: "Description", type: "textarea", fullWidth: true },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: [
            { label: "Active", value: "active" },
            { label: "Inactive", value: "inactive" },
          ],
        },
      ]}
      initialValues={{ name: "", description: "", status: "active" }}
      fetchItems={() => apiRequest("/api/admin/blog-categories", { token })}
      createItem={(values) => apiRequest("/api/admin/blog-categories", { method: "POST", token, body: values })}
      updateItem={(id, values) =>
        apiRequest(`/api/admin/blog-categories/${id}`, { method: "PUT", token, body: values })
      }
      deleteItem={(id) => apiRequest(`/api/admin/blog-categories/${id}`, { method: "DELETE", token })}
    />
  );
};

export default BlogCategoriesPage;
