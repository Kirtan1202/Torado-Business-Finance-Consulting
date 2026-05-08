import React, { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../api";
import { useAuth } from "../auth/AuthContext";

const MessagesPage = () => {
  const { token, user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");

  const loadMessages = useCallback(async () => {
    try {
      const payload = await apiRequest("/api/admin/messages", { token });
      setMessages(payload.data || []);
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }, [token]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const toggleReadStatus = async (message) => {
    try {
      await apiRequest(`/api/admin/messages/${message._id}`, {
        method: "PATCH",
        token,
        body: { read: !message.read },
      });
      await loadMessages();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this message?")) {
      return;
    }

    try {
      await apiRequest(`/api/admin/messages/${id}`, {
        method: "DELETE",
        token,
      });
      await loadMessages();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <section className="admin-panel">
      <div className="admin-panel-heading">
        <div>
          <p className="admin-panel-kicker">Contact inbox</p>
          <h3>Submitted contact form messages</h3>
        </div>
      </div>
      {error ? <p className="admin-error">{error}</p> : null}
      {messages.length === 0 ? (
        <p className="admin-empty-state">No messages yet.</p>
      ) : (
        <div className="message-list">
          {messages.map((message) => (
            <article className="message-card" key={message._id}>
              <div className="message-card-head">
                <div>
                  <h4>{message.subject}</h4>
                  <p>
                    {message.name} • {message.email} • {message.phone}
                  </p>
                </div>
                <span className={`status-pill ${message.read ? "muted" : ""}`}>
                  {message.read ? "Read" : "Unread"}
                </span>
              </div>
              <p>{message.message}</p>
              <div className="table-actions">
                <button type="button" className="inline-btn" onClick={() => toggleReadStatus(message)}>
                  Mark as {message.read ? "unread" : "read"}
                </button>
                {user?.role === "super-admin" ? (
                  <button type="button" className="inline-btn danger" onClick={() => deleteMessage(message._id)}>
                    Delete
                  </button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default MessagesPage;
