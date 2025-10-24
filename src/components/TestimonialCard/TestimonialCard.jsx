

import React from 'react';
import './TestimonialCard.scss';

const TestimonialCard = ({ quote, name, title }) => {
  return (
    <div className="testimonial-card">
      <div className="quote-icon"><img src='/public/Testimonials/span.icon.png'/></div>
      <p className="quote-text">{quote}</p>
      <hr/>
      <div className="author-info">
        <h4 className="author-name">{name}</h4>
        <p className="author-title">{title}</p>
      </div>

      <div className="chat-icon-group">
       <img src='/public/Testimonials/icon-chat.png'/>
      </div>
    </div>
  );
};

export default TestimonialCard;