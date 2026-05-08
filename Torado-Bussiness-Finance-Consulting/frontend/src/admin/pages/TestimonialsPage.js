import React from "react";
import EntityManagerPage from "../components/EntityManagerPage";
import { apiRequest, uploadEntity } from "../api";
import { useAuth } from "../auth/AuthContext";

const TestimonialsPage = () => {
  const { token, user } = useAuth();

  return (
    <EntityManagerPage
      title="Testimonials"
      description="Review, approve, and update client testimonials."
      canDelete={user?.role === "super-admin"}
      columns={[
        { key: "clientName", label: "Client" },
        { key: "company", label: "Company" },
        { key: "rating", label: "Rating" },
        {
          key: "approved",
          label: "Approval",
          render: (value) => (value ? "Approved" : "Pending"),
        },
      ]}
      fields={[
        { name: "clientName", label: "Client name" },
        { name: "company", label: "Company" },
        { name: "designation", label: "Designation" },
        { name: "reviewText", label: "Review", type: "textarea", fullWidth: true },
        { name: "rating", label: "Rating", type: "number" },
        { name: "featured", label: "Feature on homepage", type: "checkbox" },
        {
          name: "approved",
          label: "Approval",
          type: "select",
          options: [
            { label: "Approve", value: "true" },
            { label: "Unapprove", value: "false" },
          ],
        },
        { name: "image", label: "Client image", type: "file" },
      ]}
      initialValues={{
        clientName: "",
        company: "",
        designation: "",
        reviewText: "",
        rating: 5,
        featured: false,
        approved: "true",
        image: null,
      }}
      toFormValues={(item) => ({
        ...item,
        featured: Boolean(item.featured),
        approved: item.approved ? "true" : "false",
      })}
      fetchItems={() => apiRequest("/api/admin/testimonials", { token })}
      createItem={(values) => uploadEntity("/api/admin/testimonials", values, "image", token)}
      updateItem={(id, values) =>
        uploadEntity(`/api/admin/testimonials/${id}`, values, "image", token, "PUT")
      }
      deleteItem={(id) => apiRequest(`/api/admin/testimonials/${id}`, { method: "DELETE", token })}
    />
  );
};

export default TestimonialsPage;
