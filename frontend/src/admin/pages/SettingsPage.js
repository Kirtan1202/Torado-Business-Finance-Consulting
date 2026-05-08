import React, { useEffect, useState } from "react";
import { apiRequest, uploadEntity } from "../api";
import { useAuth } from "../auth/AuthContext";

const initialValues = {
  phone: "",
  email: "",
  address: "",
  footerContent: "",
  navigation: "",
  headerCtaButtonLabel: "",
  headerCtaButtonLink: "",
  copyrightText: "",
  footerQuickLinks: "",
  googleMapEmbedUrl: "",
  contactFormTitle: "",
  contactFormSubtitle: "",
  ctaTitle: "",
  ctaSubtitle: "",
  ctaButtonLabel: "",
  ctaButtonLink: "",
  siteTitle: "",
  metaTitle: "",
  metaDescription: "",
  seoKeywords: "",
  linkedin: "",
  twitter: "",
  facebook: "",
  instagram: "",
  youtube: "",
  logo: null,
};

const SettingsPage = () => {
  const { token, user } = useAuth();
  const [values, setValues] = useState(initialValues);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const payload = await apiRequest("/api/admin/settings", { token });
        const data = payload.data || {};
        setValues({
          phone: data.phone || "",
          email: data.email || "",
          address: data.address || "",
          footerContent: data.footerContent || "",
          navigation: (data.header?.navigation || []).map((item) => `${item.label} | ${item.path}`).join("\n"),
          headerCtaButtonLabel: data.header?.ctaButtonLabel || "",
          headerCtaButtonLink: data.header?.ctaButtonLink || "",
          copyrightText: data.footer?.copyrightText || "",
          footerQuickLinks: (data.footer?.quickLinks || []).map((item) => `${item.label} | ${item.path}`).join("\n"),
          googleMapEmbedUrl: data.contactPage?.googleMapEmbedUrl || "",
          contactFormTitle: data.contactPage?.formTitle || "",
          contactFormSubtitle: data.contactPage?.formSubtitle || "",
          ctaTitle: data.ctaBanner?.title || "",
          ctaSubtitle: data.ctaBanner?.subtitle || "",
          ctaButtonLabel: data.ctaBanner?.buttonLabel || "",
          ctaButtonLink: data.ctaBanner?.buttonLink || "",
          siteTitle: data.seo?.siteTitle || "",
          metaTitle: data.seo?.metaTitle || "",
          metaDescription: data.seo?.metaDescription || "",
          seoKeywords: (data.seo?.keywords || []).join(", "),
          linkedin: data.socialLinks?.linkedin || "",
          twitter: data.socialLinks?.twitter || "",
          facebook: data.socialLinks?.facebook || "",
          instagram: data.socialLinks?.instagram || "",
          youtube: data.socialLinks?.youtube || "",
          logo: null,
        });
      } catch (requestError) {
        setError(requestError.message);
      }
    };

    loadSettings();
  }, [token]);

  const handleChange = (key, value) => {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      await uploadEntity("/api/admin/settings", values, "logo", token, "PUT");
      setMessage("Website settings updated.");
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  if (user?.role !== "super-admin") {
    return (
      <section className="admin-panel">
        <p className="admin-empty-state">Only the super admin can update website settings.</p>
      </section>
    );
  }

  return (
    <section className="admin-panel">
      <div className="admin-panel-heading">
        <div>
          <p className="admin-panel-kicker">Website settings</p>
          <h3>Branding, contact details, and footer content</h3>
        </div>
      </div>
      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="admin-form-grid">
          <label>
            <span>Phone</span>
            <input value={values.phone} onChange={(event) => handleChange("phone", event.target.value)} />
          </label>
          <label>
            <span>Email</span>
            <input value={values.email} onChange={(event) => handleChange("email", event.target.value)} />
          </label>
          <label className="full-width">
            <span>Address</span>
            <textarea rows="3" value={values.address} onChange={(event) => handleChange("address", event.target.value)} />
          </label>
          <label className="full-width">
            <span>Footer content</span>
            <textarea
              rows="3"
              value={values.footerContent}
              onChange={(event) => handleChange("footerContent", event.target.value)}
            />
          </label>
          <label className="full-width">
            <span>Header navigation</span>
            <textarea
              rows="4"
              value={values.navigation}
              onChange={(event) => handleChange("navigation", event.target.value)}
            />
          </label>
          <label>
            <span>Header CTA label</span>
            <input
              value={values.headerCtaButtonLabel}
              onChange={(event) => handleChange("headerCtaButtonLabel", event.target.value)}
            />
          </label>
          <label>
            <span>Header CTA link</span>
            <input
              value={values.headerCtaButtonLink}
              onChange={(event) => handleChange("headerCtaButtonLink", event.target.value)}
            />
          </label>
          <label>
            <span>Site title</span>
            <input value={values.siteTitle} onChange={(event) => handleChange("siteTitle", event.target.value)} />
          </label>
          <label>
            <span>SEO meta title</span>
            <input value={values.metaTitle} onChange={(event) => handleChange("metaTitle", event.target.value)} />
          </label>
          <label className="full-width">
            <span>SEO meta description</span>
            <textarea
              rows="3"
              value={values.metaDescription}
              onChange={(event) => handleChange("metaDescription", event.target.value)}
            />
          </label>
          <label className="full-width">
            <span>SEO keywords</span>
            <input value={values.seoKeywords} onChange={(event) => handleChange("seoKeywords", event.target.value)} />
          </label>
          <label>
            <span>CTA banner title</span>
            <input value={values.ctaTitle} onChange={(event) => handleChange("ctaTitle", event.target.value)} />
          </label>
          <label>
            <span>CTA banner button label</span>
            <input
              value={values.ctaButtonLabel}
              onChange={(event) => handleChange("ctaButtonLabel", event.target.value)}
            />
          </label>
          <label className="full-width">
            <span>CTA banner subtitle</span>
            <textarea
              rows="3"
              value={values.ctaSubtitle}
              onChange={(event) => handleChange("ctaSubtitle", event.target.value)}
            />
          </label>
          <label>
            <span>CTA banner button link</span>
            <input value={values.ctaButtonLink} onChange={(event) => handleChange("ctaButtonLink", event.target.value)} />
          </label>
          <label className="full-width">
            <span>Footer quick links</span>
            <textarea
              rows="4"
              value={values.footerQuickLinks}
              onChange={(event) => handleChange("footerQuickLinks", event.target.value)}
            />
          </label>
          <label>
            <span>Footer copyright</span>
            <input
              value={values.copyrightText}
              onChange={(event) => handleChange("copyrightText", event.target.value)}
            />
          </label>
          <label>
            <span>Contact form title</span>
            <input
              value={values.contactFormTitle}
              onChange={(event) => handleChange("contactFormTitle", event.target.value)}
            />
          </label>
          <label className="full-width">
            <span>Contact form subtitle</span>
            <textarea
              rows="3"
              value={values.contactFormSubtitle}
              onChange={(event) => handleChange("contactFormSubtitle", event.target.value)}
            />
          </label>
          <label className="full-width">
            <span>Google Map embed URL</span>
            <textarea
              rows="3"
              value={values.googleMapEmbedUrl}
              onChange={(event) => handleChange("googleMapEmbedUrl", event.target.value)}
            />
          </label>
          <label>
            <span>LinkedIn</span>
            <input value={values.linkedin} onChange={(event) => handleChange("linkedin", event.target.value)} />
          </label>
          <label>
            <span>Twitter</span>
            <input value={values.twitter} onChange={(event) => handleChange("twitter", event.target.value)} />
          </label>
          <label>
            <span>Facebook</span>
            <input value={values.facebook} onChange={(event) => handleChange("facebook", event.target.value)} />
          </label>
          <label>
            <span>Instagram</span>
            <input value={values.instagram} onChange={(event) => handleChange("instagram", event.target.value)} />
          </label>
          <label>
            <span>YouTube</span>
            <input value={values.youtube} onChange={(event) => handleChange("youtube", event.target.value)} />
          </label>
          <label>
            <span>Logo</span>
            <input type="file" accept="image/*" onChange={(event) => handleChange("logo", event.target.files?.[0] || null)} />
          </label>
        </div>
        {message ? <p className="admin-success">{message}</p> : null}
        {error ? <p className="admin-error">{error}</p> : null}
        <button type="submit" className="primary-btn">
          Save settings
        </button>
      </form>
    </section>
  );
};

export default SettingsPage;
