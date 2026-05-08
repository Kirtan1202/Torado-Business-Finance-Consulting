import React from "react";
import EntityManagerPage from "../components/EntityManagerPage";
import { apiRequest, uploadEntity } from "../api";
import { useAuth } from "../auth/AuthContext";
import RichTextEditor from "../components/RichTextEditor";

const BlogPage = () => {
  const { token, user } = useAuth();

  return (
    <EntityManagerPage
      title="Blog"
      description="Publish articles, manage featured images, and control visibility."
      canDelete={user?.role === "super-admin"}
      columns={[
        { key: "title", label: "Title" },
        { key: "category", label: "Category" },
        { key: "author", label: "Author" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "title", label: "Title" },
        { name: "author", label: "Author" },
        { name: "category", label: "Category" },
        { name: "tags", label: "Tags" },
        { name: "excerpt", label: "Excerpt", type: "textarea", fullWidth: true },
        {
          name: "content",
          label: "Content",
          fullWidth: true,
          render: (formValues, handleChange) => (
            <RichTextEditor value={formValues.content || ""} onChange={(html) => handleChange("content", html)} />
          ),
        },
        {
          name: "status",
          label: "Publishing status",
          type: "select",
          options: [
            { label: "Draft", value: "draft" },
            { label: "Published", value: "published" },
          ],
        },
        { name: "metaTitle", label: "SEO meta title" },
        { name: "metaDescription", label: "SEO meta description", type: "textarea", fullWidth: true },
        { name: "seoKeywords", label: "SEO keywords" },
        { name: "featuredImage", label: "Featured image", type: "file" },
      ]}
      initialValues={{
        title: "",
        author: "Admin",
        category: "",
        tags: "",
        excerpt: "",
        content: "<p>Start writing here...</p>",
        status: "draft",
        metaTitle: "",
        metaDescription: "",
        seoKeywords: "",
        featuredImage: null,
      }}
      toFormValues={(item) => ({
        ...item,
        tags: (item.tags || []).join(", "),
        metaTitle: item.seo?.metaTitle || "",
        metaDescription: item.seo?.metaDescription || "",
        seoKeywords: (item.seo?.keywords || []).join(", "),
      })}
      fetchItems={() => apiRequest("/api/admin/blogs", { token })}
      createItem={(values) => uploadEntity("/api/admin/blogs", values, "featuredImage", token)}
      updateItem={(id, values) =>
        uploadEntity(`/api/admin/blogs/${id}`, values, "featuredImage", token, "PUT")
      }
      deleteItem={(id) => apiRequest(`/api/admin/blogs/${id}`, { method: "DELETE", token })}
    />
  );
};

export default BlogPage;
