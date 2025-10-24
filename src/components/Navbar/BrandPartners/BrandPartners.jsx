import React, { useState, useEffect } from "react";
import "./BrandPartners.scss";

const BrandPartners = () => {
  const partners = [
    { name: "MÖVENPICK", logo: "/public/Brands/clients-ksa-20-300x300-1.png.png" },
    { name: "Raz Amwal", logo: "/public/Brands/6-300x300-1.png.png" },
    { name: "ROSEGAL", logo: "/public/Brands/clients-ksa-25-300x300-1.png.png" },
    { name: "EYAB", logo: "/public/Brands/2-300x300-1.png.png" },
    { name: "HEALTH_INSURANCE", logo: "/public/Brands/5-300x300-1.png.png" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [logosToShow, setLogosToShow] = useState(5);

  // Update number of logos visible based on window width
  const updateLogosToShow = () => {
    const width = window.innerWidth;
    if (width < 480) setLogosToShow(1);
    else if (width < 768) setLogosToShow(2);
    else if (width < 1024) setLogosToShow(3);
    else setLogosToShow(3); // large screen shows 3 at a time
  };

  useEffect(() => {
    updateLogosToShow();
    window.addEventListener("resize", updateLogosToShow);
    return () => window.removeEventListener("resize", updateLogosToShow);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? partners.length - logosToShow : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev >= partners.length - logosToShow ? 0 : prev + 1
    );
  };

  const visiblePartners = partners.slice(
    currentIndex,
    currentIndex + logosToShow
  );

  return (
    <section className="brand-section">
      <h1 className="brand-bg-text">BRAND</h1>

      <div className="brand-header">
        <div className="brand-title">
          <img src="/public/pseudo.png" style={{ width: "20%" }} />
          <h2>
            We’ve More Than <span>254+</span>
          </h2>
          <h2>Global Partners</h2>
        </div>

        <p className="brand-desc">
          Sed ut perspiciatis unde omnis natus error voluptatem santium doloremque laudantium,
          totam rem aperiam, eaque ipsa quae ab illo inventore veritatis quasi architecto beatae vitae
        </p>
      </div>

      <hr className="brand-divider" />

      <div className="brand-logos">
       <button className="brand-nav-btn" onClick={handlePrev}>
    <img src="/public/Brands/Button.png" alt="Previous" />
  </button>

        {visiblePartners.map((partner, index) => (
          <div key={index} className="brand-logo active">
            <img src={partner.logo} alt={partner.name} />
          </div>
        ))}

        <button className="brand-nav-btn" onClick={handleNext}>
    <img src="/public/Brands/Button (1).png" alt="Next" />
  </button>
      </div>
    </section>
  );
};

export default BrandPartners;
