import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api";
import { useAuth } from "../auth/AuthContext";
import { pageContentOptions } from "../pageContentConfig";

const fallbackKey = pageContentOptions[0].key;

const PageContentPage = () => {
  const { token } = useAuth();
  const { pageKey } = useParams();
  const navigate = useNavigate();
  const activeKey = pageKey || fallbackKey;
  const [pageList, setPageList] = useState([]);
  const [editorValue, setEditorValue] = useState("");
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const activePage = useMemo(
    () => pageContentOptions.find((item) => item.key === activeKey) || pageContentOptions[0],
    [activeKey]
  );
  const groupedPageOptions = useMemo(() => {
    return pageContentOptions.reduce((groups, item) => {
      const groupKey = item.category || "Other";
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(item);
      return groups;
    }, {});
  }, []);

  useEffect(() => {
    const loadPageList = async () => {
      try {
        const payload = await apiRequest("/api/admin/page-content", { token });
        setPageList(payload.data || []);
      } catch (_error) {
        setPageList([]);
      }
    };

    loadPageList();
  }, [token]);

  const refreshPageList = async () => {
    try {
      const payload = await apiRequest("/api/admin/page-content", { token });
      setPageList(payload.data || []);
    } catch (_error) {
      setPageList([]);
    }
  };

  useEffect(() => {
    const loadPageContent = async () => {
      setLoading(true);
      setMessage("");
      setError("");

      try {
        const payload = await apiRequest(`/api/admin/page-content/${activeKey}`, { token });
        setMeta(payload.data);
        setEditorValue(JSON.stringify(payload.data.content || payload.data.defaultContent || {}, null, 2));
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    };

    loadPageContent();
  }, [activeKey, token]);

  const parseEditorValue = () => JSON.parse(editorValue);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const parsed = parseEditorValue();
      const payload = await apiRequest(`/api/admin/page-content/${activeKey}`, {
        method: meta?.exists ? "PUT" : "POST",
        token,
        body: { content: parsed },
      });
      setMeta(payload.data);
      setEditorValue(JSON.stringify(payload.data.content, null, 2));
      setMessage(payload.message);
      await refreshPageList();
    } catch (requestError) {
      setError(
        requestError instanceof SyntaxError
          ? "The JSON format is invalid. Fix the syntax and try again."
          : requestError.message
      );
    } finally {
      setSaving(false);
    }
  };

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(editorValue);
      setEditorValue(JSON.stringify(parsed, null, 2));
      setError("");
    } catch (_error) {
      setError("The JSON format is invalid. Fix the syntax before formatting.");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${activePage.label}?`)) {
      return;
    }

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const payload = await apiRequest(`/api/admin/page-content/${activeKey}`, {
        method: "DELETE",
        token,
      });
      setMeta((current) => ({
        ...(current || {}),
        exists: false,
        updatedAt: null,
        content: null,
      }));
      setEditorValue(JSON.stringify(meta?.defaultContent || {}, null, 2));
      setMessage(payload.message);
      await refreshPageList();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm(`Reset ${activePage.label} to default content?`)) {
      return;
    }

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const payload = await apiRequest(`/api/admin/page-content/${activeKey}/reset`, {
        method: "POST",
        token,
      });
      setMeta(payload.data);
      setEditorValue(JSON.stringify(payload.data.content, null, 2));
      setMessage(payload.message);
      await refreshPageList();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-page-grid">
      <section className="admin-panel page-content-sidebar">
        <div className="admin-panel-heading">
          <div>
            <p className="admin-panel-kicker">Page content</p>
            <h3>Manage all website page documents</h3>
          </div>
        </div>
        {Object.entries(groupedPageOptions).map(([groupLabel, items]) => (
          <div className="page-content-group" key={groupLabel}>
            <p className="page-content-group-title">{groupLabel}</p>
            <div className="page-content-links">
              {items.map((item) => {
                const pageMeta = pageList.find((entry) => entry.key === item.key);
                return (
                  <button
                    type="button"
                    key={item.key}
                    className={`page-content-link ${item.key === activePage.key ? "active" : ""}`}
                    onClick={() => navigate(`/admin/pages/${item.key}`)}
                  >
                    <strong>{item.label}</strong>
                    <span>
                      {pageMeta?.exists
                        ? pageMeta?.updatedAt
                          ? `Updated ${new Date(pageMeta.updatedAt).toLocaleDateString("en-IN")}`
                          : "Created"
                        : "Not created yet"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <p className="admin-panel-kicker">{activePage.label}</p>
            <h3>Connected JSON page editor</h3>
          </div>
          <div className="table-actions">
            {meta?.exists ? (
              <button type="button" className="inline-btn danger" onClick={handleDelete} disabled={saving || loading}>
                Delete page
              </button>
            ) : null}
            <button type="button" className="secondary-btn" onClick={handleReset} disabled={saving || loading}>
              Restore default
            </button>
            <button type="button" className="secondary-btn" onClick={handleFormat}>
              Format JSON
            </button>
            <button type="button" className="primary-btn" onClick={handleSave} disabled={saving || loading}>
              {saving ? "Saving..." : meta?.exists ? "Update page content" : "Create page content"}
            </button>
          </div>
        </div>

        {meta?.exists && meta?.updatedAt ? (
          <p className="admin-empty-state">
            Last updated: {new Date(meta.updatedAt).toLocaleString("en-IN")}
          </p>
        ) : (
          <p className="admin-empty-state">
            This page document does not exist right now. You can create it from the current JSON or restore the default version.
          </p>
        )}

        {message ? <p className="admin-success">{message}</p> : null}
        {error ? <p className="admin-error">{error}</p> : null}

        {loading ? (
          <p className="admin-empty-state">Loading page content...</p>
        ) : (
          <textarea
            className="page-content-editor"
            value={editorValue}
            onChange={(event) => setEditorValue(event.target.value)}
            spellCheck="false"
          />
        )}
      </section>
    </div>
  );
};

export default PageContentPage;
