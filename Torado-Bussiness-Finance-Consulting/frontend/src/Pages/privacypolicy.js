import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./privacypolicy.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const Privacypolicy = () => {
    const [privacyPolicyData, setPrivacyPolicyData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPrivacyPolicy = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/privacypolicy`);
                const payload = await response.json();

                if (!response.ok || !payload.success) {
                    throw new Error(payload.message || "Failed to fetch privacy policy content");
                }

                setPrivacyPolicyData(payload.data);
            } catch (fetchError) {
                setError(fetchError.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPrivacyPolicy();
    }, []);

    if (loading) {
        return <div style={{ padding: "40px" }}>Loading privacy policy content...</div>;
    }

    if (error || !privacyPolicyData) {
        return <div style={{ padding: "40px" }}>Unable to load privacy policy content: {error}</div>;
    }

    return (
        <>
            <section className="privacypolicy-hero">
                <div className="privacypolicy-hero-images" aria-hidden="true"></div>

                <div className="privacypolicy-hero-bubbles" aria-hidden="true">
                    <span className="bubble bubble-lg"></span>
                    <span className="bubble bubble-md"></span>
                    <span className="bubble bubble-sm"></span>
                </div>

                <div className="privacypolicy-hero-content">
                    <div className="privacypolicy-hero-breadcrumb">
                        <Link to="/">{privacyPolicyData.hero.breadcrumb[0]}</Link>
                        <span>|</span>
                        <span>{privacyPolicyData.hero.breadcrumb[1]}</span>
                    </div>
                </div>
            </section>

            <section className="privacypolicy-content">
                <div className="privacypolicy-content-wrap">
                    {privacyPolicyData.sections.map((section) => {
                        const HeadingTag = section.level === 3 ? "h3" : "h2";

                        return (
                            <section key={section.title}>
                                <HeadingTag>{section.title}</HeadingTag>
                                {section.paragraphs.map((paragraph, index) => (
                                    <p key={`${section.title}-${index}`}>{paragraph}</p>
                                ))}
                            </section>
                        );
                    })}
                </div>
            </section>
        </>
    );
};

export default Privacypolicy;
