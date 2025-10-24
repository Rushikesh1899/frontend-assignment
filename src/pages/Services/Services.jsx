import React from "react";
import "./Services.scss";
import chartImg from "/public/Services/bg-icon-two-dark.png.png";

const Services = () => {
  const services = [
    {
      title: "Graphics Design",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
      icon: "🎨",
    },
    {
      title: "Ideation & Evaluation",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
      icon: "💡",
    },
    {
      title: "Brand Identity",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
      icon: "📊",
    },
    {
      title: "Custome Service",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
      icon: "🔧",
    },
    {
      title: "Web Strategy",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
      icon: "🌐",
    },
  ];

  return (
    <section className="services-section">
      <h1 className="services-bg-text">SERVICES</h1>
      <div className="services-img-header">
<img src="/public/pseudo.png"/>

      <div className="services-header">
        <h2>
          Great Features To Do Your Business <br />
          <span>Growth & Development</span>
        </h2>
      </div>
</div>
      <div className="services-content">
        <div className="services-image">
          <img src={chartImg} alt="Business Growth Chart" />
        </div>

         <div className="services-list">
          {services.map((service, i) => (
            <div
              key={i}
              className={`service-card stagger-${i + 1}`}
            >
              <div className="service-info">
                <span className="service-icon">{service.icon}</span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </div>
           <img src="/public/Link.png" style={{width:"65px", height:"65px"}}/>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
