import React, { useCallback, useEffect, useState } from "react";

const emptyFileValue = null;

const EntityManagerPage = ({
  title,
  description,
  columns,
  fields,
  initialValues,
  fetchItems,
  createItem,
  updateItem,
  deleteItem,
  canDelete,
  toFormValues,
}) => {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [formValues, setFormValues] = useState(initialValues);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      const payload = await fetchItems();
      setItems(payload.data || []);
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [fetchItems]);

  useEffect(() => {
    loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resetForm = () => {
    setEditingItem(null);
    setFormValues(initialValues);
    setMessage("");
  };

  const handleChange = (key, value) => {
    setFormValues((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    const mappedItem = toFormValues ? toFormValues(item) : item;
    setFormValues({
      ...initialValues,
      ...mappedItem,
      image: emptyFileValue,
      featuredImage: emptyFileValue,
      logo: emptyFileValue,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      if (editingItem) {
        await updateItem(editingItem._id, formValues);
        setMessage("Entry updated successfully.");
      } else {
        await createItem(formValues);
        setMessage("Entry created successfully.");
      }

      resetForm();
      await loadItems();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) {
      return;
    }

    try {
      await deleteItem(id);
      setMessage("Entry deleted successfully.");
      await loadItems();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <div className="admin-page-grid">
      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <p className="admin-panel-kicker">{title}</p>
            <h3>{description}</h3>
          </div>
          <button type="button" className="secondary-btn" onClick={resetForm}>
            {editingItem ? "Cancel edit" : "Reset form"}
          </button>
        </div>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            {fields.map((field) => (
              <label key={field.name} className={field.fullWidth ? "full-width" : ""}>
                <span>{field.label}</span>
                {field.type === "textarea" ? (
                  <textarea
                    rows="4"
                    value={formValues[field.name] || ""}
                    onChange={(event) => handleChange(field.name, event.target.value)}
                  />
                ) : field.type === "checkbox" ? (
                  <input
                    type="checkbox"
                    checked={Boolean(formValues[field.name])}
                    onChange={(event) => handleChange(field.name, event.target.checked)}
                  />
                ) : field.type === "select" ? (
                  <select
                    value={formValues[field.name] || ""}
                    onChange={(event) => handleChange(field.name, event.target.value)}
                  >
                    {field.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : field.type === "file" ? (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) => handleChange(field.name, event.target.files?.[0] || emptyFileValue)}
                  />
                ) : field.render ? (
                  field.render(formValues, handleChange)
                ) : (
                  <input
                    type={field.type || "text"}
                    value={formValues[field.name] || ""}
                    onChange={(event) => handleChange(field.name, event.target.value)}
                  />
                )}
              </label>
            ))}
          </div>

          <button type="submit" className="primary-btn" disabled={saving}>
            {saving ? "Saving..." : editingItem ? "Update entry" : "Create entry"}
          </button>
        </form>

        {message ? <p className="admin-success">{message}</p> : null}
        {error ? <p className="admin-error">{error}</p> : null}
      </section>

      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <p className="admin-panel-kicker">Existing records</p>
            <h3>{title} list</h3>
          </div>
        </div>

        {loading ? (
          <p className="admin-empty-state">Loading records...</p>
        ) : items.length === 0 ? (
          <p className="admin-empty-state">No records yet.</p>
        ) : (
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column.key}>{column.label}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    {columns.map((column) => (
                      <td key={column.key}>
                        {column.render ? column.render(item[column.key], item) : item[column.key]}
                      </td>
                    ))}
                    <td className="table-actions">
                      <button type="button" className="inline-btn" onClick={() => handleEdit(item)}>
                        Edit
                      </button>
                      {canDelete ? (
                        <button type="button" className="inline-btn danger" onClick={() => handleDelete(item._id)}>
                          Delete
                        </button>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default EntityManagerPage;
