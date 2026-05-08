import React from "react";
import EntityManagerPage from "../components/EntityManagerPage";
import { apiRequest, uploadEntity } from "../api";
import { useAuth } from "../auth/AuthContext";

const TeamPage = () => {
  const { token, user } = useAuth();

  return (
    <EntityManagerPage
      title="Team"
      description="Manage leadership and consultant profiles displayed on the website."
      canDelete={user?.role === "super-admin"}
      columns={[
        { key: "name", label: "Name" },
        { key: "designation", label: "Designation" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "name", label: "Name" },
        { name: "designation", label: "Des5ignation" },
        { name: "shortBio", label: "Short bio", type: "textarea", fullWidth: true },
        { name: "bio", label: "Bio", type: "textarea", fullWidth: true },
        { name: "expertise", label: "Expertise areas", type: "textarea", fullWidth: true },
        { name: "experienceYears", label: "Experience years", type: "number" },
        { name: "email", label: "Email" },
        { name: "phone", label: "Phone" },
        { name: "linkedin", label: "LinkedIn URL" },
        { name: "twitter", label: "Twitter URL" },
        { name: "facebook", label: "Facebook URL" },
        { name: "instagram", label: "Instagram URL" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: [
            { label: "Active", value: "active" },
            { label: "Inactive", value: "inactive" },
          ],
        },
        { name: "image", label: "Photo", type: "file" },
      ]}
      initialValues={{
        name: "",
        designation: "",
        shortBio: "",
        bio: "",
        expertise: "",
        experienceYears: 0,
        email: "",
        phone: "",
        linkedin: "",
        twitter: "",
        facebook: "",
        instagram: "",
        status: "active",
        image: null,
      }}
      toFormValues={(item) => ({
        ...item,
        shortBio: item.shortBio || "",
        expertise: (item.expertise || []).join(", "),
        experienceYears: item.experienceYears || 0,
        email: item.email || "",
        phone: item.phone || "",
        linkedin: item.socialLinks?.linkedin || "",
        twitter: item.socialLinks?.twitter || "",
        facebook: item.socialLinks?.facebook || "",
        instagram: item.socialLinks?.instagram || "",
      })}
      fetchItems={() => apiRequest("/api/admin/team", { token })}
      createItem={(values) => uploadEntity("/api/admin/team", values, "image", token)}
      updateItem={(id, values) => uploadEntity(`/api/admin/team/${id}`, values, "image", token, "PUT")}
      deleteItem={(id) => apiRequest(`/api/admin/team/${id}`, { method: "DELETE", token })}
    />
  );
};

export default TeamPage;
