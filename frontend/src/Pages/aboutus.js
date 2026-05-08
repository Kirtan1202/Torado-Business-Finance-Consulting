import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import "./aboutus.css";
import {
    FiBarChart2,
    FiMonitor,
    FiUsers,
} from "react-icons/fi";
import { FaPlay, FaStar } from "react-icons/fa";

import aboutImgBottom from "../img/about-img-2.jpeg";
import aboutImgTop from "../img/about-img-3.jpeg";
import testimonial from "../img/testimonial-bg.jpeg";
import simpleImg3 from "../img/simple-img-3.jpeg";
import partner1 from "../img/partner-1.jpeg";
import partner2 from "../img/partner-2.jpeg";
import partner3 from "../img/partner-3.jpeg";
import partner4 from "../img/partner-4.jpeg";
import partner5 from "../img/partner-5.jpeg";
import team1 from "../img/team-1.jpeg";
import team2 from "../img/team-2.jpeg";
import team3 from "../img/team-3.jpeg";
import team4 from "../img/team-4.jpeg";
import team5 from "../img/team-5.jpeg";
import team6 from "../img/team-6.jpeg";
import team7 from "../img/team-7.jpeg";
import team8 from "../img/team-8.jpeg";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const iconMap = {
    FiBarChart2,
    FiMonitor,
    FiUsers,
};

const imageMap = {
    aboutImgTop,
    aboutImgBottom,
    testimonialBg: testimonial,
    simpleImg3,
    partner1,
    partner2,
    partner3,
    partner4,
    partner5,
    team1,
    team2,
    team3,
    team4,
    team5,
    team6,
    team7,
    team8,
};

const renderLines = (lines = []) =>
  lines.map((line, index) => (
    <React.Fragment key={`${line}-${index}`}>
      {line}
      {index !== lines.length - 1 ? <br /> : null}
    </React.Fragment>
  ));

const Aboutus = () => {
    const [aboutUsData, setAboutUsData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [teamPage, setTeamPage] = useState(0);

    useEffect(() => {
        const fetchAboutUsData = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/aboutus`);
                const payload = await response.json();

                if (!response.ok || !payload.success) {
                    throw new Error(payload.message || "Failed to fetch about us content");
                }

                setAboutUsData(payload.data);
            } catch (fetchError) {
                setError(fetchError.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAboutUsData();
    }, []);

    const teamCardsPerPage = 4;
    const teamPages = useMemo(() => {
        if (!aboutUsData) return [];
        const pages = [];
        for (let index = 0; index < aboutUsData.team.members.length; index += teamCardsPerPage) {
            pages.push(aboutUsData.team.members.slice(index, index + teamCardsPerPage));
        }
        return pages;
    }, [aboutUsData]);

    const totalTeamPages = teamPages.length;
    const teamCardSet = teamPages[teamPage] || [];

    if (loading) {
        return <div style={{ padding: "40px" }}>Loading about us content...</div>;
    }

    if (error || !aboutUsData) {
        return <div style={{ padding: "40px" }}>Unable to load about us content: {error}</div>;
    }

    return (
        <>
            {/* ================= ABout-Us HERO ================= */}
            <section className="about-hero">
                <div className="about-hero-images" aria-hidden="true"></div>

                <div className="about-hero-bubbles" aria-hidden="true">
                    <span className="bubble bubble-lg"></span>
                    <span className="bubble bubble-md"></span>
                    <span className="bubble bubble-sm"></span>
                </div>

                <div className="about-hero-content">
                    <div className="about-hero-breadcrumb">
                        <Link to="/">{aboutUsData.hero.breadcrumb[0]}</Link>
                        <span>|</span>
                        <span>{aboutUsData.hero.breadcrumb[1]}</span>
                    </div>
                </div>
            </section>

            {/*About Us Section*/}
            <section className="about-highlight-section">
                <div className="about-highlight-wrap">
                    <div className="about-highlight-left">
                        <div className="about-highlight-top-image">
                            <img src={imageMap[aboutUsData.aboutHighlight.topImageKey]} alt={aboutUsData.aboutHighlight.topImageAlt} />
                            <button className="about-highlight-play" aria-label="Play Video">
                                <span className="about-highlight-play-ring">{aboutUsData.aboutHighlight.playRingLabel}</span>
                                <span className="about-highlight-play-core">
                                    <FaPlay />
                                </span>
                            </button>
                        </div>

                        <div className="about-highlight-stats">
                            {aboutUsData.aboutHighlight.stats.map((item) => (
                                <article key={item.label}>
                                    <h3>{item.value}</h3>
                                    <p>{item.label}</p>
                                </article>
                            ))}
                        </div>

                        <button className="about-highlight-btn">{aboutUsData.aboutHighlight.moreButtonLabel}</button>
                    </div>

                    <div className="about-highlight-right">
                        <div className="about-highlight-tag">{aboutUsData.aboutHighlight.tag}</div>
                        <h2>{renderLines(aboutUsData.aboutHighlight.titleLines)}</h2>
                        <p>{aboutUsData.aboutHighlight.description}</p>

                        <div className="about-highlight-bottom-image">
                            <img src={imageMap[aboutUsData.aboutHighlight.bottomImageKey]} alt={aboutUsData.aboutHighlight.bottomImageAlt} />
                        </div>
                    </div>
                </div>
            </section>

            {/*Feature Of The Working Here Section*/}
            <section className="features-section">
                <div className="features-inner">
                    <div className="features-intro">
                        <h2>{renderLines(aboutUsData.features.titleLines)}</h2>
                        <p>{renderLines(aboutUsData.features.descriptionLines)}</p>
                    </div>

                    <div className="features-grid">
                        {aboutUsData.features.cards.map((card) => {
                            const Icon = iconMap[card.iconKey];
                            return (
                                <article className={`feature-card ${card.active ? "feature-card--active" : ""}`} key={card.title}>
                                    <div className={`feature-icon ${card.active ? "feature-icon--active" : ""}`}>
                                        {Icon ? <Icon /> : null}
                                    </div>
                                    <h3>{card.title}</h3>
                                    <p>{renderLines(card.descriptionLines)}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/*Review Section*/}
            <section className="about-testimonial-section">
                <div className="about-testimonial-wrap">
                    <div className="about-testimonial-visual">
                        <img src={imageMap[aboutUsData.testimonial.imageKey]} alt={aboutUsData.testimonial.imageAlt} />
                    </div>

                    <div className="about-testimonial-content">
                        <p>"{aboutUsData.testimonial.quote}"</p>
                        <div className="about-testimonial-stars" aria-label="5 star rating">
                            {Array.from({ length: aboutUsData.testimonial.stars }).map((_, index) => (
                                <FaStar key={index} />
                            ))}
                        </div>
                        <h3>{aboutUsData.testimonial.name}</h3>
                        <span>{aboutUsData.testimonial.role}</span>
                    </div>
                </div>
            </section>

            {/*Business Consulting Skills*/}
            <section className="services-skill-section">
                <div className="services-skill-media">
                    <img src={imageMap[aboutUsData.skills.imageKey]} alt={aboutUsData.skills.imageAlt} />
                    <div className="services-skill-badge" aria-hidden="true">
                        {aboutUsData.skills.badgeLetters.map((letter, index) => (
                            <span key={`${letter}-${index}`}>{letter}</span>
                        ))}
                    </div>
                </div>

                <div className="services-skill-content">
                    <p className="services-skill-kicker">{aboutUsData.skills.kicker}</p>
                    <h2>{aboutUsData.skills.title}</h2>
                    <p className="services-skill-text">{aboutUsData.skills.text}</p>

                    <div className="services-progress-list">
                        {aboutUsData.skills.bars.map((item) => (
                            <div className="services-progress-item" key={item.label}>
                                <div className="services-progress-head">
                                    <h3>{item.label}</h3>
                                    <span>{item.value}%</span>
                                </div>
                                <div className="services-progress-track">
                                    <span style={{ width: `${item.value}%` }}></span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/*Professional Consultant Team*/}
            <section className="about-team-section">
                <div className="about-team-container">
                    <div aria-hidden="true"></div>
                    <h2 className="about-team-title">
                        {renderLines(aboutUsData.team.titleLines)}
                    </h2>

                    <button
                        type="button"
                        className="about-team-nav about-team-nav--left"
                        aria-label="Previous team members"
                        onClick={() =>
                            setTeamPage((prevPage) =>
                                prevPage === 0 ? totalTeamPages - 1 : prevPage - 1
                            )
                        }
                    >
                        &#8592;
                    </button>

                    <button
                        type="button"
                        className="about-team-nav about-team-nav--right"
                        aria-label="Next team members"
                        onClick={() =>
                            setTeamPage((prevPage) => (prevPage + 1) % totalTeamPages)
                        }
                    >
                        &#8594;
                    </button>

                    <div className="about-team-grid">
                        {teamCardSet.map((member) => (
                            <article className="about-team-card" key={`${member.name}-${teamPage}`}>
                                <img src={imageMap[member.imageKey]} alt={member.name} />
                                <div className="about-team-card-content">
                                    <h3 className="about-team-name">{member.name}</h3>
                                    <p className="about-team-role">{member.role}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/*Loved By Team Around The World*/}
            <section className="services-partner-section">
                <div className="services-partner-container">
                    <h2>{aboutUsData.partners.heading}</h2>
                    <div className="services-partner-logos">
                        {aboutUsData.partners.logos.map((logo, index) => (
                            <div className="services-partner-logo-item" key={`${logo.imageKey}-${index}`}>
                                <img src={imageMap[logo.imageKey]} alt={logo.alt} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Aboutus;

