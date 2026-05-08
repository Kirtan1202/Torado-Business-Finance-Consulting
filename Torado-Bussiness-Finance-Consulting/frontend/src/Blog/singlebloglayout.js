import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiCheck, FiSearch } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import "./singlebloglayout.css";
import heroImage from "../img/portfolio-13.jpeg";
import inlineImageOne from "../img/history-6.jpeg";
import inlineImageTwo from "../img/history-1.jpeg";
import writerImage from "../img/client-1.jpeg";
import postThumbTwo from "../img/blog-3.jpeg";
import postThumbThree from "../img/blog-6.jpeg";
import commentOne from "../img/team-2.jpeg";
import commentTwo from "../img/team-3.jpeg";
import commentThree from "../img/team-4.jpeg";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const imageMap = {
    portfolio13: heroImage,
    history6: inlineImageOne,
    history1: inlineImageTwo,
    client1: writerImage,
    blog3: postThumbTwo,
    blog6: postThumbThree,
    team2: commentOne,
    team3: commentTwo,
    team4: commentThree
};

const shareIconMap = {
    facebook: <FaFacebookF />,
    twitter: <FaTwitter />,
    linkedin: <FaLinkedinIn />,
    instagram: <FaInstagram />
};

const Singlebloglayout = () => {
    const [singleBlogData, setSingleBlogData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSingleBlogData = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/singlebloglayout`);
                const payload = await response.json();

                if (!response.ok || !payload.success) {
                    throw new Error(payload.message || "Failed to fetch single blog layout content");
                }

                setSingleBlogData(payload.data);
            } catch (fetchError) {
                setError(fetchError.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSingleBlogData();
    }, []);

    if (loading) {
        return <div style={{ padding: "40px" }}>Loading single blog layout content...</div>;
    }

    if (error || !singleBlogData) {
        return <div style={{ padding: "40px" }}>Unable to load single blog layout content: {error}</div>;
    }

    return (
        <>
            <section className="singleblog-hero">
                <div className="singleblog-hero-images" aria-hidden="true"></div>

                <div className="singleblog-hero-bubbles" aria-hidden="true">
                    <span className="bubble bubble-lg"></span>
                    <span className="bubble bubble-md"></span>
                    <span className="bubble bubble-sm"></span>
                </div>

                <div className="singleblog-hero-content">
                    <div className="singleblog-hero-breadcrumb">
                        <Link to="/">{singleBlogData.hero.breadcrumb[0]}</Link>
                        <span>|</span>
                        <Link to="/Blog/bloglayout">{singleBlogData.hero.breadcrumb[1]}</Link>
                        <span>|</span>
                        <span>{singleBlogData.hero.breadcrumb[2]}</span>
                    </div>
                </div>
            </section>

            <section className="singleblog-section">
                <div className="singleblog-wrap">
                    <aside className="singleblog-sidebar">
                        <div className="singleblog-widget singleblog-search-widget">
                            <div className="singleblog-search-box">
                                <input type="text" placeholder={singleBlogData.sidebar.searchPlaceholder} />
                                <button type="button" aria-label="Search">
                                    <FiSearch />
                                </button>
                            </div>
                        </div>

                        <div className="singleblog-widget">
                            <h3>{singleBlogData.sidebar.categoriesTitle}</h3>
                            <ul className="singleblog-list">
                                {singleBlogData.sidebar.categories.map((category, index) => (
                                    <li key={`${category}-${index}`}>{category}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="singleblog-widget">
                            <h3>{singleBlogData.sidebar.popularPostsTitle}</h3>
                            {singleBlogData.sidebar.popularPosts.map((post, index) => (
                                <div className="singleblog-popular-post" key={`${post.title}-${index}`}>
                                    <img src={imageMap[post.imageKey]} alt={post.title} />
                                    <div>
                                        <span>By - {post.author}</span>
                                        <p>{post.title}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="singleblog-widget">
                            <h3>{singleBlogData.sidebar.tagsTitle}</h3>
                            <div className="singleblog-tags">
                                {singleBlogData.sidebar.tags.map((tag) => (
                                    <button type="button" key={tag}>
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>

                    <div className="singleblog-content">
                        <article className="singleblog-article">
                            <h1>{singleBlogData.article.title}</h1>

                            <div className="singleblog-author">
                                <img src={imageMap[singleBlogData.article.author.imageKey]} alt={singleBlogData.article.author.name} />
                                <span>
                                    {singleBlogData.article.author.prefix} {singleBlogData.article.author.name}
                                </span>
                            </div>

                            <div className="singleblog-main-image">
                                <img src={imageMap[singleBlogData.article.mainImage.imageKey]} alt={singleBlogData.article.mainImage.alt} />
                            </div>

                            <p>{singleBlogData.article.introParagraph}</p>

                            <blockquote>
                                <p>{singleBlogData.article.quote.text}</p>
                                <cite>{singleBlogData.article.quote.cite}</cite>
                            </blockquote>

                            <h2>{singleBlogData.article.sectionTitle}</h2>
                            <p>{singleBlogData.article.sectionParagraph}</p>

                            <ol>
                                {singleBlogData.article.orderedList.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ol>

                            <div className="singleblog-inline-images">
                                {singleBlogData.article.inlineImages.map((image) => (
                                    <img src={imageMap[image.imageKey]} alt={image.alt} key={image.imageKey} />
                                ))}
                            </div>

                            <h3>{singleBlogData.article.subTitle}</h3>
                            <p>{singleBlogData.article.subParagraph}</p>

                            <ul className="singleblog-check-list">
                                {singleBlogData.article.checklist.map((item, index) => (
                                    <li key={index}>
                                        <FiCheck /> {item}
                                    </li>
                                ))}
                            </ul>

                            <p>{singleBlogData.article.finalParagraph}</p>

                            <div className="singleblog-bottom-meta">
                                <p>
                                    <strong>{singleBlogData.article.bottomMeta.tagsLabel}</strong>{" "}
                                    {singleBlogData.article.bottomMeta.tagsValue}
                                </p>
                                <div className="singleblog-share">
                                    <strong>{singleBlogData.article.bottomMeta.shareLabel}</strong>
                                    {singleBlogData.article.bottomMeta.sharePlatforms.map((platform) => (
                                        <a href={platform.href} aria-label={platform.label} key={platform.key}>
                                            {shareIconMap[platform.key]}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </article>

                        <section className="singleblog-comments">
                            <h3>{singleBlogData.commentsSection.title}</h3>

                            {singleBlogData.commentsSection.comments.map((comment, index) => (
                                <div className="singleblog-comment" key={`${comment.name}-${index}`}>
                                    <img src={imageMap[comment.imageKey]} alt={comment.name} />
                                    <div className="singleblog-comment-body">
                                        <div className="singleblog-comment-head">
                                            <h4>{comment.name}</h4>
                                            <button type="button">{singleBlogData.commentsSection.replyButtonLabel}</button>
                                        </div>
                                        <span>{comment.dateTime}</span>
                                        <p>{comment.text}</p>
                                    </div>
                                </div>
                            ))}
                        </section>

                        <section className="singleblog-reply">
                            <h3>{singleBlogData.replySection.title}</h3>
                            <p>{singleBlogData.replySection.description}</p>
                            <form>
                                <div className="singleblog-form-row">
                                    <input type="text" placeholder={singleBlogData.replySection.fields.namePlaceholder} />
                                    <input type="email" placeholder={singleBlogData.replySection.fields.emailPlaceholder} />
                                </div>
                                <textarea placeholder={singleBlogData.replySection.fields.commentPlaceholder} rows="6"></textarea>
                                <label className="singleblog-checkbox">
                                    <input type="checkbox" />
                                    <span>{singleBlogData.replySection.fields.checkboxLabel}</span>
                                </label>
                                <button type="submit">{singleBlogData.replySection.fields.submitButtonLabel}</button>
                            </form>
                        </section>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Singlebloglayout;
