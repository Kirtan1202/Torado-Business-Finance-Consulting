import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./companyhistory.css";
import history1 from "../img/history-1.jpeg";
import history2 from "../img/history-2.jpeg";
import history3 from "../img/history-3.jpeg";
import history4 from "../img/history-4.jpeg";
import history5 from "../img/history-5.jpeg";
import history6 from "../img/history-6.jpeg";
import { getCompanyHistory } from "../Services/companyHistory";

const imageMap = {
    history1,
    history2,
    history3,
    history4,
    history5,
    history6,
};

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const Companyhistory = () => {
    const [historyData, setHistoryData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHistoryData = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/companyhistory`);
                const payload = await response.json();

                if (!response.ok || !payload.success) {
                    throw new Error(payload.message || "Failed to fetch company history content");
                }

                setHistoryData(payload.data);
            } catch (fetchError) {
                setError(fetchError.message);
            } finally {
                setLoading(false);
            }
        };

        fetchHistoryData();
    }, []);

    if (loading) {
        return <div style={{ padding: "40px" }}>Loading company history content...</div>;
    }

    if (error || !historyData) {
        return <div style={{ padding: "40px" }}>Unable to load company history content: {error}</div>;
    }

    return (
        <>
            {/* ================= Company-History HERO ================= */}
            <section className="history-hero">
                <div className="history-hero-images" aria-hidden="true"></div>

                <div className="history-hero-bubbles" aria-hidden="true">
                    <span className="bubble bubble-lg"></span>
                    <span className="bubble bubble-md"></span>
                    <span className="bubble bubble-sm"></span>
                </div>

                <div className="history-hero-content">
                    <div className="history-hero-breadcrumb">
                        <Link to="/">{historyData.hero.breadcrumb[0]}</Link>
                        <span>|</span>
                        <span>{historyData.hero.breadcrumb[1]}</span>
                    </div>
                </div>
            </section>

            {/*Company History Timeline*/}
            <section className="history-timeline-section">
                <div className="history-timeline-wrap">
                    {historyData.timeline.map((item, index) => {
                        const isImageLeft = index % 2 === 0;
                        return (
                            <div className="history-timeline-row" key={item.year}>
                                <div className="history-timeline-col history-timeline-col--left">
                                    {isImageLeft ? (
                                        <div className="history-timeline-image">
                                            <img src={imageMap[item.imageKey]} alt={item.title} />
                                        </div>
                                    ) : (
                                        <div className="history-timeline-text">
                                            <h3>{item.year}</h3>
                                            <h4>{item.title}</h4>
                                            <p>{item.description}</p>
                                            <p>{item.description2}</p>
                                        </div>
                                    )}
                                </div>

                                <div className="history-timeline-center" aria-hidden="true">
                                    <span className="history-timeline-dot"></span>
                                </div>

                                <div className="history-timeline-col history-timeline-col--right">
                                    {isImageLeft ? (
                                        <div className="history-timeline-text">
                                            <h3>{item.year}</h3>
                                            <h4>{item.title}</h4>
                                            <p>{item.description}</p>
                                            <p>{item.description2}</p>
                                        </div>
                                    ) : (
                                        <div className="history-timeline-image">
                                            <img src={imageMap[item.imageKey]} alt={item.title} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                
            </section>
        </>
    );
};

export default Companyhistory;

