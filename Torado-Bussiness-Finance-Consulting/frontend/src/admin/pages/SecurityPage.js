import React, { useState } from "react";
import { apiRequest } from "../api";
import { useAuth } from "../auth/AuthContext";

const SecurityPage = () => {
  const { token, user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const payload = await apiRequest("/api/admin/auth/change-password", {
        method: "POST",
        token,
        body: { currentPassword, newPassword },
      });
      setCurrentPassword("");
      setNewPassword("");
      setMessage(payload.message);
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <section className="admin-panel">
      <div className="admin-panel-heading">
        <div>
          <p className="admin-panel-kicker">Security</p>
          <h3>Change password and review current role</h3>
        </div>
      </div>
      <div className="analytics-grid">
        <article className="analytics-tile">
          <span>Signed in as</span>
          <strong>{user?.name}</strong>
        </article>
        <article className="analytics-tile">
          <span>Role</span>
          <strong>{user?.role}</strong>
        </article>
      </div>
      <form className="admin-form" onSubmit={handleSubmit}>
        <label>
          <span>Current password</span>
          <input type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} />
        </label>
        <label>
          <span>New password</span>
          <input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
        </label>
        {message ? <p className="admin-success">{message}</p> : null}
        {error ? <p className="admin-error">{error}</p> : null}
        <button type="submit" className="primary-btn">
          Update password
        </button>
      </form>
    </section>
  );
};

export default SecurityPage;
