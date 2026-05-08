import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api";
import { useAuth } from "../auth/AuthContext";
import { pageContentOptions } from "../pageContentConfig";

const PagesCrudOverviewPage = () => {
  const { token } = useAuth();
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadPages = useCallback(async () => {
    setLoading(true);
    try {
      const payload = await apiRequest("/api/admin/page-content", { token });
      setPages(payload.data || []);
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadPages();
  }, [loadPages]);

  const handleDelete = async (pageKey, label) => {
    if (!window.confirm(`Delete ${label}?`)) {
      return;
    }

    try {
      const payload = await apiRequest(`/api/admin/page-content/${pageKey}`, {
        method: "DELETE",
        token,
      });
      setMessage(payload.message || `${label} deleted successfully.`);
      await loadPages();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const handleReset = async (pageKey, label) => {
    if (!window.confirm(`Reset ${label} to its default content?`)) {
      return;
    }

    try {
      const payload = await apiRequest(`/api/admin/page-content/${pageKey}/reset`, {
        method: "POST",
        token,
      });
      setMessage(payload.message || `${label} reset successfully.`);
      await loadPages();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const rows = pageContentOptions.map((option) => {
    const existing = pages.find((page) => page.key === option.key);
    return {
      ...option,
      exists: Boolean(existing?.exists),
      updatedAt: existing?.updatedAt || null,
    };
  });

  return (
    <section className="admin-panel">
      <div className="admin-panel-heading">
        <div>
          <p className="admin-panel-kicker">All Pages</p>
          <h3>CRUD manager for every dynamic singleton page</h3>
        </div>
      </div>

      {message ? <p className="admin-success">{message}</p> : null}
      {error ? <p className="admin-error">{error}</p> : null}

      {loading ? (
        <p className="admin-empty-state">Loading pages...</p>
      ) : (
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Page</th>
                <th>Group</th>
                <th>Status</th>
                <th>Last Updated</th>
                <th>CRUD Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((page) => (
                <tr key={page.key}>
                  <td>{page.label}</td>
                  <td>{page.category}</td>
                  <td>
                    <span className={`status-pill ${page.exists ? "" : "muted"}`}>
                      {page.exists ? "Created" : "Not created"}
                    </span>
                  </td>
                  <td>{page.updatedAt ? new Date(page.updatedAt).toLocaleString("en-IN") : "Never"}</td>
                  <td className="table-actions">
                    <Link className="inline-btn" to={`/admin/pages/${page.key}`}>
                      {page.exists ? "Read / Update" : "Create"}
                    </Link>
                    <button
                      type="button"
                      className="inline-btn"
                      onClick={() => handleReset(page.key, page.label)}
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      className="inline-btn danger"
                      onClick={() => handleDelete(page.key, page.label)}
                      disabled={!page.exists}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default PagesCrudOverviewPage;
