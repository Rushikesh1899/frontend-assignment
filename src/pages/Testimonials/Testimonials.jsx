

import React from 'react';
import TestimonialCard from '../../components/TestimonialCard/TestimonialCard';
import './Testimonials.scss';



const testimonialData = [
  {
    id: 1,
    quote: "Sed ut perspiciatis unde natus error sitwa voluptatem accusantium laudant totames aperiam eaque abillo beatae vitae",
    name: "Richard S. Brooks",
    title: "CEO & Founder"
  },
  {
    id: 2,
    quote: "Sed ut perspiciatis unde natus error sitwa voluptatem accusantium laudant totames aperiam eaque abillo beatae vitae",
    name: "Gars G. Bernhardt",
    title: "CEO & Founder"
  }
];

const TestimonialSection = () => {
  return (
    <section className="testimonial-section-container">
       <span className="hollow-bg-text">Say’s</span>
      <h1 className="section-title">
        People's Say About Our <br />
        <span className="wavy-underline">Support & Services</span>
      </h1>
<div className="testimonial-card-flex">
  <img className="bg-pattern left" src="/public/Testimonials/bg-pattern-8.png" alt="pattern-left" />

  <div className="cards-grid">
    {testimonialData.map(testimonial => (
      <TestimonialCard
        key={testimonial.id}
        quote={testimonial.quote}
        name={testimonial.name}
        title={testimonial.title}
      />
    ))}
  </div>

  <img className="bg-pattern right" src="/public/Testimonials/bg-pattern-8 (1).png" alt="pattern-right" />
</div>

      {/* --- Pagination Dots --- */}
      <div className="pagination-dots">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>

    


    </section>
  );
};

export default TestimonialSection;