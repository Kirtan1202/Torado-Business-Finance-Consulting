import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./team.css";
import team1 from "../img/team-1.jpeg";
import team2 from "../img/team-2.jpeg";
import team3 from "../img/team-3.jpeg";
import team4 from "../img/team-4.jpeg";
import team5 from "../img/team-5.jpeg";
import team6 from "../img/team-6.jpeg";
import team7 from "../img/team-7.jpeg";
import team8 from "../img/team-8.jpeg";
import ctaImgOne from "../img/cta-2.jpeg";
import ctaImgTwo from "../img/cta-1.jpeg";
import partner1 from "../img/partner-1.jpeg";
import partner2 from "../img/partner-2.jpeg";
import partner3 from "../img/partner-3.jpeg";
import partner4 from "../img/partner-4.jpeg";
import partner5 from "../img/partner-5.jpeg";

const imageMap = {
    team1,
    team2,
    team3,
    team4,
    team5,
    team6,
    team7,
    team8,
    ctaImgOne,
    ctaImgTwo,
    partner1,
    partner2,
    partner3,
    partner4,
    partner5,
};

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const Team = () => {
    const [teamData, setTeamData] = useState(null);
    const [managedMembers, setManagedMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTeamData = async () => {
            try {
                const [pageResponse, cmsResponse] = await Promise.all([
                    fetch(`${API_BASE_URL}/api/team`),
                    fetch(`${API_BASE_URL}/api/cms/team`),
                ]);
                const [pagePayload, cmsPayload] = await Promise.all([
                    pageResponse.json(),
                    cmsResponse.json(),
                ]);

                if (!pageResponse.ok || !pagePayload.success) {
                    throw new Error(pagePayload.message || "Failed to fetch team content");
                }

                setTeamData(pagePayload.data);
                if (cmsResponse.ok && cmsPayload.success) {
                    setManagedMembers(cmsPayload.data || []);
                }
            } catch (fetchError) {
                setError(fetchError.message);
            } finally {
                setLoading(false);
            }
        };

        fetchTeamData();
    }, []);

    if (loading) {
        return <div style={{ padding: "40px" }}>Loading team content...</div>;
    }

    if (error || !teamData) {
        return <div style={{ padding: "40px" }}>Unable to load team content: {error}</div>;
    }

    const members = [
        ...teamData.members.map((member) => ({
            ...member,
            uniqueKey: `seeded-${member.name}`,
        })),
        ...managedMembers.map((member) => ({
            ...member,
            uniqueKey: member._id || `admin-${member.name}`,
        })),
    ];
    const resolveMemberImage = (member) =>
        member.image ? `${API_BASE_URL}${member.image}` : imageMap[member.imageKey];

    return (
        <>
            {/* ================= team HERO ================= */}
            <section className="team-hero">
                <div className="team-hero-images" aria-hidden="true" />

                <div className="team-hero-bubbles" aria-hidden="true">
                    <span className="bubble bubble-lg" />
                    <span className="bubble bubble-md" />
                    <span className="bubble bubble-sm" />
                </div>

                <div className="team-hero-content">
                    <div className="team-hero-breadcrumb">
                        <Link to="/">{teamData.hero.breadcrumb[0]}</Link>
                        <span>|</span>
                        <span>{teamData.hero.breadcrumb[1]}</span>
                    </div>
                </div>
            </section>

            {/* Team Members Section */}
            <section className="team-grid-section">
                <div className="team-grid-container">
                    {members.map((member) => (
                        <article className="team-grid-card" key={member.uniqueKey}>
                            <div className="team-grid-media">
                                <img src={resolveMemberImage(member)} alt={member.name} className="team-grid-photo" />
                            </div>

                            <h3>{member.name}</h3>
                            <p>{member.designation || member.role}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/*We Make A Difference Section*/}
            <section className="consulting-cta-section">

                <div className="consulting-cta-content">
                    <div className="consulting-cta-tag">{teamData.cta.tag}</div>
                    <h2>
                        {teamData.cta.titleLines[0]}
                        <br />
                        {teamData.cta.titleLines[1]}
                    </h2>
                    <button className="consulting-cta-btn">{teamData.cta.buttonLabel}</button>
                </div>

                <img src={imageMap[teamData.cta.leftImageKey]} alt="Team working" className="consulting-cta-left-image" />
                <img src={imageMap[teamData.cta.rightImageKey]} alt="Business planning" className="consulting-cta-right-image" />
            </section>
<br/>
{/*Loved By Team Around The World*/}
      <section className="services-partner-section">
        <div className="services-partner-container">
          <h2>{teamData.partners.heading}</h2>
          <div className="services-partner-logos">
            {teamData.partners.logos.map((logo, index) => (
              <div className="services-partner-logo-item" key={index}>
                <img src={imageMap[logo.imageKey]} alt={logo.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>

        </>
    );
};

export default Team;
