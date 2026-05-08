import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";
import "./contact.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const contactIconMap = {
  phone: FiPhoneCall,
  mail: FiMail,
  map: FiMapPin,
};

const initialFormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  consentAccepted: false,
};

const Contact = () => {
  const [contactData, setContactData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/contact`);
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "Failed to fetch contact content");
        }

        setContactData(payload.data);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchContactData();
  }, []);

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitStatus({ type: "", message: "" });
    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || contactData.form.failureMessage);
      }

      setSubmitStatus({
        type: "success",
        message: payload.message || contactData.form.successMessage,
      });
      setFormData(initialFormState);
    } catch (submitError) {
      setSubmitStatus({
        type: "error",
        message: submitError.message || contactData.form.failureMessage,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div style={{ padding: "40px" }}>Loading contact content...</div>;
  }

  if (error || !contactData) {
    return <div style={{ padding: "40px" }}>Unable to load contact content: {error}</div>;
  }

  return (
    <>
      <section className="contact-hero">
        <div className="contact-hero-content">
          <div className="contact-hero-breadcrumb">
            <Link to="/">{contactData.hero.breadcrumb[0]}</Link>
            <span>|</span>
            <span>{contactData.hero.breadcrumb[1]}</span>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-wrap">
          <div className="contact-info-column">
            {contactData.contactInfoCards.map((card, cardIndex) => {
              const Icon = contactIconMap[card.iconKey] || FiMail;

              return (
                <article className="contact-info-card" key={`${card.title}-${cardIndex}`}>
                  <div className="contact-info-icon">
                    <Icon aria-hidden="true" />
                  </div>
                  <div className="contact-info-body">
                    <h3>{card.title}</h3>
                    {card.items.map((item, itemIndex) =>
                      item.kind === "link" ? (
                        <a href={item.href} key={`${item.value}-${itemIndex}`}>
                          {item.value}
                        </a>
                      ) : (
                        <p key={`${item.value}-${itemIndex}`}>{item.value}</p>
                      )
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="contact-form-panel">
            <form className="contact-form-grid" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={contactData.form.fields.name}
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder={contactData.form.fields.email}
                required
              />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder={contactData.form.fields.phone}
                required
              />
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder={contactData.form.fields.subject}
                required
              />
              <textarea
                rows="7"
                name="message"
                className="contact-input-full"
                value={formData.message}
                onChange={handleInputChange}
                placeholder={contactData.form.fields.message}
                required
              ></textarea>
              <label className="contact-consent">
                <input
                  type="checkbox"
                  name="consentAccepted"
                  checked={formData.consentAccepted}
                  onChange={handleInputChange}
                  required
                />
                <span>
                  {contactData.form.consent.prefix}{" "}
                  <Link to={contactData.form.consent.termsPath}>
                    {contactData.form.consent.termsLabel}
                  </Link>{" "}
                  {contactData.form.consent.conjunction}{" "}
                  <Link to={contactData.form.consent.privacyPath}>
                    {contactData.form.consent.privacyLabel}
                  </Link>
                </span>
              </label>
              {submitStatus.message ? (
                <p
                  className={`contact-submit-message ${
                    submitStatus.type === "success" ? "is-success" : "is-error"
                  }`}
                >
                  {submitStatus.message}
                </p>
              ) : null}
              <button type="submit" className="contact-submit-btn" disabled={submitting}>
                {submitting ? "Sending..." : contactData.form.submitButtonLabel}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-map">
        <iframe
          title={contactData.map.title}
          src={contactData.map.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </>
  );
};

export default Contact;
