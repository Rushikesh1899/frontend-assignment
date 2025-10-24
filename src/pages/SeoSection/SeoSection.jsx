import React, { useState } from "react";
import "./SEOSection.scss";
import rocketImg from "/public/faq.png.png";

const SEOSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const accordionData = [
    {
      title: "Why SEO Growth Business Strategy ?",
      content:
        "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment.",
    },
    {
      title: "How We Help Your Projects ?",
      content:
        "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment blinded.",
    },
    {
      title: "Why SEO Growth Business Strategy ?",
      content:
        "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment.",
    },
  ];

  return (
    <section className="seo-section">
      <div className="seo-left">
        <div className="title-wrapper">
          <div className="seo-bg-text">SEO</div>
          <img src="/pseudo.png" className="pseudo-img" alt="Decorative" />
          <h1>
            Manage Business <br />
            <span>SEO Optimization Easily</span>
          </h1>
        </div>

        <p>
          Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse
          quam molestiae consequatur vel illum
        </p>

        <div className="accordion">
          {accordionData.map((item, index) => (
            <div key={index} className="accordion-item">
              <button
                className={`accordion-title ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => toggleAccordion(index)}
              >
                {item.title}
                <span>{activeIndex === index ? "↓" : "→"}</span>
              </button>
              {activeIndex === index && (
                <div className="accordion-content">{item.content}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="seo-right">
        <img src={rocketImg} alt="SEO Illustration" className="seo-image" />
      </div>
    </section>
  );
};

export default SEOSection;
