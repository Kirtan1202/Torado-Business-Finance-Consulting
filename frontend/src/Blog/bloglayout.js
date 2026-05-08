import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiMessageCircle } from "react-icons/fi";
import "./blog.css";
import blogImgOne from "../img/blog-1.jpeg";
import blogImgTwo from "../img/portfolio-9.jpeg";
import blogImgThree from "../img/blog-3.jpeg";
import blogImgFour from "../img/history-6.jpeg";
import blogImgFive from "../img/portfolio-13.jpeg";
import blogImgSix from "../img/blog-6.jpeg";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const imageMap = {
    blog1: blogImgOne,
    portfolio9: blogImgTwo,
    blog3: blogImgThree,
    history6: blogImgFour,
    portfolio13: blogImgFive,
    blog6: blogImgSix
};

const Bloglayout = () => {
    const [blogLayoutData, setBlogLayoutData] = useState(null);
    const [managedPosts, setManagedPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlogLayoutData = async () => {
            try {
                const [pageResponse, cmsResponse] = await Promise.all([
                    fetch(`${API_BASE_URL}/api/bloglayout`),
                    fetch(`${API_BASE_URL}/api/cms/blogs`),
                ]);
                const [pagePayload, cmsPayload] = await Promise.all([
                    pageResponse.json(),
                    cmsResponse.json(),
                ]);

                if (!pageResponse.ok || !pagePayload.success) {
                    throw new Error(pagePayload.message || "Failed to fetch blog layout content");
                }

                setBlogLayoutData(pagePayload.data);
                if (cmsResponse.ok && cmsPayload.success) {
                    setManagedPosts(cmsPayload.data || []);
                }
            } catch (fetchError) {
                setError(fetchError.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogLayoutData();
    }, []);

    if (loading) {
        return <div style={{ padding: "40px" }}>Loading blog layout content...</div>;
    }

    if (error || !blogLayoutData) {
        return <div style={{ padding: "40px" }}>Unable to load blog layout content: {error}</div>;
    }

    const visiblePosts = [
        ...blogLayoutData.posts.map((post) => ({
            ...post,
            uniqueKey: `seeded-${post.title}`,
        })),
        ...managedPosts.map((post) => ({
            ...post,
            uniqueKey: post._id || `admin-${post.title}`,
        })),
    ];
    const resolveBlogImage = (post) =>
        post.featuredImage ? `${API_BASE_URL}${post.featuredImage}` : imageMap[post.imageKey];
    const formatDate = (value) =>
        value ? new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "";

    return (
        <>
            {/* ================= All Portfolio HERO ================= */}
            <section className="blog-hero">
                <div className="blog-hero-images" aria-hidden="true"></div>

                <div className="blog-hero-bubbles" aria-hidden="true">
                    <span className="bubble bubble-lg"></span>
                    <span className="bubble bubble-md"></span>
                    <span className="bubble bubble-sm"></span>
                </div>

                <div className="blog-hero-content">
                    <div className="blog-hero-breadcrumb">
                        <Link to="/">{blogLayoutData.hero.breadcrumb[0]}</Link>
                        <span>|</span>
                        <span>{blogLayoutData.hero.breadcrumb[1]}</span>
                    </div>
                </div>
            </section>

            <section className="blog-posts-section">
                <div className="blog-posts-wrap">
                    <div className="blog-posts-grid">
                        {visiblePosts.map((post) => (
                            <Link className="blog-post-link" to="/Blog/singlebloglayout" key={post.uniqueKey}>
                                <article className="blog-post-card">
                                    <div className="blog-post-meta">
                                        <span>
                                            <FiCalendar /> {post.date || formatDate(post.publishedAt || post.createdAt)}
                                        </span>
                                        <span>
                                            <FiMessageCircle /> {post.comments || post.author || "Admin"}
                                        </span>
                                    </div>
                                    <h3>{post.title}</h3>
                                    {post.excerpt ? <p>{post.excerpt}</p> : null}
                                    <div className="blog-post-image">
                                        <img src={resolveBlogImage(post)} alt={post.title} />
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>

                    <div className="blog-post-pagination" aria-label="Blog pages">
                        <button
                            className="blog-post-page-btn blog-post-arrow"
                            type="button"
                            aria-label={blogLayoutData.pagination.previousLabel}
                        >
                            &#8592;
                        </button>
                        {blogLayoutData.pagination.pages.map((page, index) => (
                            <button
                                className={`blog-post-page-btn ${
                                    index + 1 === blogLayoutData.pagination.activePage ? "blog-post-page-btn--active" : ""
                                }`}
                                type="button"
                                aria-label={`Page ${page}`}
                                key={page}
                            >
                                {page}
                            </button>
                        ))}
                        <button
                            className="blog-post-page-btn blog-post-arrow"
                            type="button"
                            aria-label={blogLayoutData.pagination.nextLabel}
                        >
                            &#8594;
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Bloglayout;
