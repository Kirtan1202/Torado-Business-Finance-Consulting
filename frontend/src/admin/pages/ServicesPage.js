import React from "react";
import EntityManagerPage from "../components/EntityManagerPage";
import { apiRequest, uploadEntity } from "../api";
import { useAuth } from "../auth/AuthContext";

const ServicesPage = () => {
  const { token, user } = useAuth();

  return (
    <EntityManagerPage
      title="Services"
      description="Create, edit, and manage consulting service cards for the site."
      canDelete={user?.role === "super-admin"}
      columns={[
        { key: "title", label: "Title" },
        { key: "slug", label: "Slug" },
        { key: "status", label: "Status" },
        {
          key: "image",
          label: "Image",
          render: (value) => (value ? <img className="table-thumb" src={value} alt="Service" /> : "No image"),
        },
      ]}
      fields={[
        { name: "title", label: "Title" },
        { name: "shortDescription", label: "Short description", type: "textarea", fullWidth: true },
        { name: "description", label: "Description", type: "textarea", fullWidth: true },
        { name: "content", label: "Detailed content", type: "textarea", fullWidth: true },
        { name: "icon", label: "Icon class or name" },
        { name: "features", label: "Features", type: "textarea", fullWidth: true },
        { name: "benefits", label: "Benefits", type: "textarea", fullWidth: true },
        { name: "faqs", label: "Service FAQs", type: "textarea", fullWidth: true },
        { name: "metaTitle", label: "SEO meta title" },
        { name: "metaDescription", label: "SEO meta description", type: "textarea", fullWidth: true },
        { name: "seoKeywords", label: "SEO keywords" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: [
            { label: "Active", value: "active" },
            { label: "Inactive", value: "inactive" },
          ],
        },
        { name: "image", label: "Image/Icon", type: "file" },
      ]}
      initialValues={{
        title: "",
        shortDescription: "",
        description: "",
        content: "",
        icon: "",
        features: "",
        benefits: "",
        faqs: "",
        metaTitle: "",
        metaDescription: "",
        seoKeywords: "",
        status: "active",
        image: null,
      }}
      toFormValues={(item) => ({
        ...item,
        features: (item.features || []).join(", "),
        benefits: (item.benefits || []).join(", "),
        faqs: (item.faqs || []).map((faq) => `${faq.question} | ${faq.answer}`).join("\n"),
        metaTitle: item.seo?.metaTitle || "",
        metaDescription: item.seo?.metaDescription || "",
        seoKeywords: (item.seo?.keywords || []).join(", "),
      })}
      fetchItems={() => apiRequest("/api/admin/services", { token })}
      createItem={(values) => uploadEntity("/api/admin/services", values, "image", token)}
      updateItem={(id, values) => uploadEntity(`/api/admin/services/${id}`, values, "image", token, "PUT")}
      deleteItem={(id) => apiRequest(`/api/admin/services/${id}`, { method: "DELETE", token })}
    />
  );
};

export default ServicesPage;
