import React from "react";
import EntityManagerPage from "../components/EntityManagerPage";
import { apiRequest } from "../api";
import { useAuth } from "../auth/AuthContext";

const FaqsPage = () => {
  const { token, user } = useAuth();

  return (
    <EntityManagerPage
      title="FAQs"
      description="Maintain reusable FAQ entries for the FAQ page and service detail sections."
      canDelete={user?.role === "super-admin"}
      columns={[
        { key: "question", label: "Question" },
        { key: "category", label: "Category" },
        { key: "page", label: "Page" },
      ]}
      fields={[
        { name: "question", label: "Question", fullWidth: true },
        { name: "answer", label: "Answer", type: "textarea", fullWidth: true },
        { name: "category", label: "Category" },
        { name: "page", label: "Page key" },
        { name: "order", label: "Sort order", type: "number" },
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
      initialValues={{ question: "", answer: "", category: "general", page: "faq", order: 0, status: "active" }}
      fetchItems={() => apiRequest("/api/admin/faqs", { token })}
      createItem={(values) => apiRequest("/api/admin/faqs", { method: "POST", token, body: values })}
      updateItem={(id, values) => apiRequest(`/api/admin/faqs/${id}`, { method: "PUT", token, body: values })}
      deleteItem={(id) => apiRequest(`/api/admin/faqs/${id}`, { method: "DELETE", token })}
    />
  );
};

export default FaqsPage;
