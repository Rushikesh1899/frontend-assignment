
import React from 'react';
import './ContactSection.scss';

const ContactSection = () => {
    return (
        <div className="container">
            <div className="illustration-section">
                <img src="/public/Home5-12-7.png.png" alt="Person working on laptop" className="illustration-image"/>
            </div>
            <div className="form-section">
                <h1 className="call-to-action">CALL</h1>
                 <img src="/public/pseudo.png"/>
                <h2 className="form-title">Ready to Work Together<br/>In News Projects ?</h2>
                <form>
                    <input type="text" placeholder="Your Name*" className="form-input" required />
                    <input type="email" placeholder="Your Email*" className="form-input" required/>
                    <textarea placeholder="Your Message*" className="form-textarea" required></textarea>
                    <button type="submit" className="submit-button">Send Message</button>
                </form>
            </div>
        </div>
    );
};

export default ContactSection;