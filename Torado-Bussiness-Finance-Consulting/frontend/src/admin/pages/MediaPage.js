import React from "react";
import EntityManagerPage from "../components/EntityManagerPage";
import { apiRequest, uploadEntity } from "../api";
import { useAuth } from "../auth/AuthContext";

const MediaPage = () => {
  const { token, user } = useAuth();

  return (
    <EntityManagerPage
      title="Media Manager"
      description="Upload reusable images, keep alt text organized, and clean up old assets."
      canDelete={user?.role === "super-admin"}
      columns={[
        {
          key: "filePath",
          label: "Preview",
          render: (value) => (value ? <img className="table-thumb" src={value} alt="Media asset" /> : "No image"),
        },
        { key: "title", label: "Title" },
        { key: "altText", label: "Alt text" },
      ]}
      fields={[
        { name: "title", label: "Title" },
        { name: "altText", label: "Alt text", type: "textarea", fullWidth: true },
        { name: "file", label: "Image file", type: "file" },
      ]}
      initialValues={{ title: "", altText: "", file: null }}
      fetchItems={() => apiRequest("/api/admin/media", { token })}
      createItem={(values) => uploadEntity("/api/admin/media", values, "file", token)}
      updateItem={(id, values) => apiRequest(`/api/admin/media/${id}`, { method: "PUT", token, body: values })}
      deleteItem={(id) => apiRequest(`/api/admin/media/${id}`, { method: "DELETE", token })}
    />
  );
};

export default MediaPage;
