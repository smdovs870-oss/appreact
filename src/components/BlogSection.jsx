import React from "react";
import "../App.css";

function BlogSection() {
  return (
    <>
      <section className="hero-7">
        <div className="testimonial-container">
          <div className="testimonial-header"><h1>TESTIMONIAL</h1></div>
          <div className="testimonial-content">
            <p className="quote">"Far far away, behind the word mountains..."</p>
            <div className="author-info">
              <div className="author-image-wrapper">
                <img src="/images/person_2.jpg.webp" alt="Mike Richardson" className="author-image" />
              </div>
              <div className="author-details">
                <div className="author-name">Mike Richardson</div>
                <div className="author-title">CEO, XYZ Company</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-8">
        <div className="blog-container">
          <div className="blog-header">
            <div className="header-line"></div>
            <h1>BLOG</h1>
          </div>
          {[...Array(2)].map((_, i) => (
            <div className="blog-post-card" key={i}>
              <div className="post-image-wrapper">
                <img src="/images/Caesar-Salad-Fifteen-Spatulas-3-640x427.jpg" alt="Blog Post" className="post-main-image" />
              </div>
              <div className="post-content">
                <h2 className="post-title">How To Cook Pasta?</h2>
                <div className="post-meta"><i className="far fa-calendar-alt"></i> April 22, 2018</div>
                <p className="post-excerpt">Far far away, behind the word mountains...</p>
                <a href="#" className="read-more-button">READ MORE</a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default BlogSection;
