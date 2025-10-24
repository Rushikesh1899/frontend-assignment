import React from "react";
import "./Facts.scss";

const CompanyAchievements = () => {
    const statsData = [
  {
    icon: "/public/cardIcon.png",
    count: "150+",
    title: "Project Completed",
  },
  {
    icon: "/public/cardIcon1.png",
    count: "250+",
    title: "Satisfied Clients",
  },
  {
    icon: "/public/cardIcon2.png",
    count: "50+",
    title: "Expert Teams",
  },
];

    return (
        <section className="achievement-section">

            <div className="achievement-title-block">
                <div className="achievement-header">
                    
                <h1 className="fact-bg-text">FACT</h1>
                <div className="pusedo-img-fact">
                 <img src="/public/pseudo.png" className="pseudo-img"/>
                    <h2 className="achievement-title">
                        Let’s See Our Company <br /> Achievement
                    </h2>
                    </div>
                    <div className="achievement-video">
                        <div className="video-play-btn">
                            <span>▶</span>
                        </div>
                    </div>
                </div>
                <p className="achievement-text">
                    Sed ut perspiciatis unde omnis iste natus error sit ways voluptatem
                    accusantium doloremque laudantium totam rem aperiam eaque ipsa quae
                    ab illo inventore.
                </p>
            </div>
            <div className="stats-container">
                {statsData.map((item, index) => (
                <div key={index} className="stats-card">
                    <img src={item.icon} alt={item.title} className="stats-icon" />
                    <h2 className="stats-count">{item.count}</h2>
                    <p className="stats-title">{item.title}</p>
                </div>
                ))}
            </div>
        </section>
    );
};

export default CompanyAchievements;
