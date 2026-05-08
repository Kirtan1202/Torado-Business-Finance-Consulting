import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./faq.css";
import {
    FaCheck,
    FaRegFileAlt,
    FaLaptopCode,
    FaProjectDiagram,
} from "react-icons/fa";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const iconMap = {
    FaRegFileAlt,
    FaLaptopCode,
    FaProjectDiagram,
};

const Faq = () => {
    const [faqData, setFaqData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeFaqIndex, setActiveFaqIndex] = useState(4);

    useEffect(() => {
        const fetchFaqContent = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/faq`);
                const payload = await response.json();

                if (!response.ok || !payload.success) {
                    throw new Error(payload.message || "Failed to fetch FAQ content");
                }

                setFaqData(payload.data);
                setActiveFaqIndex(payload.data.items.length > 4 ? 4 : 0);
            } catch (fetchError) {
                setError(fetchError.message);
            } finally {
                setLoading(false);
            }
        };

        fetchFaqContent();
    }, []);

    if (loading) {
        return <div style={{ padding: "40px" }}>Loading FAQ content...</div>;
    }

    if (error || !faqData) {
        return <div style={{ padding: "40px" }}>Unable to load FAQ content: {error}</div>;
    }

    const activeFaqItem = faqData.items[activeFaqIndex] || faqData.items[0];
    const { hero, moreQuestions, features } = faqData;

    return (
        <>
            <section className="faq-hero">
                <div className="faq-hero-images" aria-hidden="true" />

                <div className="faq-hero-bubbles" aria-hidden="true">
                    <span className="bubble bubble-lg" />
                    <span className="bubble bubble-md" />
                    <span className="bubble bubble-sm" />
                </div>

                <div className="faq-hero-content">
                    <div className="faq-hero-breadcrumb">
                        <Link to="/">{hero.breadcrumb[0]}</Link>
                        <span>|</span>
                        <span>{hero.breadcrumb[1]}</span>
                    </div>
                </div>
            </section>

            <section className="faq-content-section">
                <div className="faq-content-wrap">
                    <h2>{faqData.sectionTitle}</h2>

                    <div className="faq-content-grid">
                        <div className="faq-menu-panel">
                            {faqData.items.map((item, index) => (
                                <button
                                    type="button"
                                    className={`faq-menu-item ${index === activeFaqIndex ? "active" : ""}`}
                                    key={item.question}
                                    onClick={() => setActiveFaqIndex(index)}
                                >
                                    {item.question}
                                </button>
                            ))}
                        </div>

                        <div className="faq-answer-panel">
                            {activeFaqItem.introParagraphs.map((paragraph, index) => (
                                <p key={`intro-${index}`}>{paragraph}</p>
                            ))}

                            <ul className="faq-check-list">
                                {activeFaqItem.checklist.map((item, index) => (
                                    <li key={`check-${index}`}>
                                        <FaCheck />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {activeFaqItem.closingParagraphs.map((paragraph, index) => (
                                <p key={`closing-${index}`}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="faq-contact-section">
                <div className="faq-contact-wrap">
                    <h2>{moreQuestions.title}</h2>

                    <form className="faq-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="faq-form-row">
                            {moreQuestions.form.fields.slice(0, 2).map((field) => (
                                <input
                                    key={field.name}
                                    type={field.type}
                                    placeholder={field.placeholder}
                                />
                            ))}
                        </div>

                        <div className="faq-form-row">
                            {moreQuestions.form.fields.slice(2, 4).map((field) => (
                                <input
                                    key={field.name}
                                    type={field.type}
                                    placeholder={field.placeholder}
                                />
                            ))}
                        </div>

                        <textarea rows="6" placeholder={moreQuestions.form.messagePlaceholder} />

                        <label className="faq-consent">
                            <input type="checkbox" />
                            <span>
                                {moreQuestions.form.consentLabelPrefix}{" "}
                                <a href={moreQuestions.form.consentLinks[0].href}>
                                    {moreQuestions.form.consentLinks[0].label}
                                </a>{" "}
                                and{" "}
                                <a href={moreQuestions.form.consentLinks[1].href}>
                                    {moreQuestions.form.consentLinks[1].label}
                                </a>
                            </span>
                        </label>

                        <button type="submit" className="faq-submit-btn">
                            {moreQuestions.form.submitLabel}
                        </button>
                    </form>
                </div>
            </section>

            <section className="faq-features-section">
                <div className="faq-features-wrap">
                    <div className="faq-features-intro">
                        <h3>{features.title}</h3>
                        <p>{features.description}</p>
                    </div>

                    <div className="faq-features-cards">
                        {features.cards.map((card) => {
                            const Icon = iconMap[card.iconKey];

                            return (
                                <article className={`faq-feature-card ${card.active ? "active" : ""}`} key={card.title}>
                                    <div className="faq-feature-icon">
                                        {Icon ? <Icon aria-hidden="true" /> : null}
                                    </div>
                                    <h4>{card.title}</h4>
                                    <p>{card.text}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Faq;
