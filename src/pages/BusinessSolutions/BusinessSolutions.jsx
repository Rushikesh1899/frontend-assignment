import React from "react";
import "./BusinessSolutions.scss"; 
import manImage from "/public/image-1.png.png"; 
import iconsImage from "/public/bg-icon-one.png"; 

const features = [
  {
    title: "Business Growth",
    description: "Sed perspiciatis unde omnis natus error voluptatem",
    icon: "/public/feature-1.png.png",
  },
  {
    title: "User Research",
    description: "Sed perspiciatis unde omnis natus error voluptatem",
    icon: "/public/feature-2.png.png",
  },
  {
    title: "Big Data Solution",
    description: "Sed perspiciatis unde omnis natus error voluptatem",
    icon: "/public/feature-3.png.png",
  },
  {
    title: "Product Design",
    description: "Sed perspiciatis unde omnis natus error voluptatem",
    icon: "/public/feature-4.png.png",
  },
];

const BusinessSolutions = () => {
  return (
    <div className="business-solutions">
      <div className="left-image">
        <img src={iconsImage} alt="Icon" className="iconsImage"/>
        <img src={manImage} alt="Man" />
      </div>

      <div className="right-content">
         <h1 className="features-bg-text">FEATURES</h1>
       <div className="title-img">
  <img src="/pseudo.png" alt="Pseudo" className="pseudo-img" />
  <h2 className="title">
    Explore Our Professional <br /> Business Solutions
  </h2>
</div>

        <div className="features">
          {features.map((feature, index) => (
            <div className="feature" key={index}>
              <img src={feature.icon} alt={feature.title} />
              <div>
                <div className="feature-title">{feature.title}</div>
                <div className="feature-description">{feature.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BusinessSolutions;
