import React from "react";
import "./About.scss";
import discountImg from "/public/about-1.png.png"; 

const About = () => {
  const services = [
    "Tech Solutions",
    "IT Consulting",
    "Web Solutions",
    "Business Growth",
    "Product Design",
  ];

  return (
    <section className="business-section">
        <div className="business-content-wrapper">
              <img src="/public/pseudo.png" style={{width:"10%"}}/>
         <h1 className="about-bg-text">WHO</h1>
      <div className="business-content">
        <h2 className="business-heading">
          <span className="highlight">We’re Awards Winning</span>
          Modern Business Solutions Agency
        </h2>
        <p className="business-description">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab
          illo inventore veritatis architecto beatae.
        </p>

        <div className="services">
          {services.map((service, i) => (
            <div key={i} className="service-item">
              <img src="/public/check.png" style={{height:"20px", width:"20px"}}/>
              <div className="service-name"> {service}</div>
            </div>
          ))}
        </div>
      </div>
</div>
      <div className="business-image">
        <img src={discountImg} alt="Discount Graphic" />
      </div>
    </section>
  );
};

export default About;
