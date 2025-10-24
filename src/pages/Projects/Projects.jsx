import React, { useState } from "react";
import "./Projects.scss";

const projects = [
    {
        id: 1,
        category: "Marketing",
        title: "Tech Website Solution",
        image: "/public/Projects/project-1.jpg.png",
    },
    {
        id: 2,
        category: "Tecnology",
        title: "App Platform Integration",
        image: "/public/Projects/project-2.jpg.png",
    },
    {
        id: 3,
        category: "Software",
        title: "Software Tools Development",
        image: "/public/Projects/project-3.jpg.png",
    },
];

const ProjectCard = ({ category, title, image }) => (
    <div className="project-card">
        <img src={image} alt={title} className="project-image" />
        <div className="category-tag">{category}</div>
        <div className="project-title">{title}</div>
    </div>
);

const ProjectsSection = () => {
    const [currentPage, setCurrentPage] = useState(1);

    return (
        <section className="projects-section">
            <h1 className="bg-text">PROJECTS</h1>
            <img src="/public/pseudo.png" className="wave" />
            <h2 className="section-title">
                Checkout our Recently <br /> Completed Projects

            </h2>
            <div className="cards-pagination">
                <div className="cards-wrapper">
                    {projects.map(({ id, category, title, image }) => (
                        <ProjectCard key={id} category={category} title={title} image={image} />
                    ))}
                </div>

                <div className="pagination">
                    {[1, 2, 3, 4].map((page) => (
                        <div
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`dot ${page === currentPage ? "active" : ""}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
