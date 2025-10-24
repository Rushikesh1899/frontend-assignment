import React from "react";
import mainLogo from "/public/mainLogo.png";
import facebookIcon from "/public/SocialMediaIcons/Facebook.png";
import twitterIcon from "/public/SocialMediaIcons/Twitter.png";
import linkedinIcon from "/public/SocialMediaIcons/LinkedIn.png";
import instagramIcon from "/public/SocialMediaIcons/Instgram.png";
import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col">
          <img src={mainLogo} alt="mainLogo" style={{ width: "60px", height: "25px" }} />
          <h4 className="footer-heading">Follow</h4>
          <div className="social-icons">
            <a href="#"><img src={facebookIcon} alt="Facebook" /></a>
            <a href="#"><img src={twitterIcon} alt="Twitter" /></a>
            <a href="#"><img src={linkedinIcon} alt="LinkedIn" /></a>
            <a href="#"><img src={instagramIcon} alt="Instagram" /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Services</h4>
          <ul>
            <li>Product Design</li>
            <li>Business Consulting</li>
            <li>Customer Service</li>
            <li>Brand Identity</li>
            <li>SEO Optimization</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Contact</h4>
          <p>785 Main Street, 2nd Block<br />Melbourne, Australia</p>
          <p>support@gmail.com</p>
          <p>+000 (123) 456 88</p>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Newsletter</h4>
          <p className="newsletter-text">
            Get Every Single Update to<br />Join Our Newsletter
          </p>
          <div className="newsletter-input">
            <img src="/public/SocialMediaIcons/icon.png"/>
            <input type="text" placeholder="Email Address" />
            <button>Sign Up »</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copy@ 2023 Atsu. All Rights reserved</p>
        <div className="footer-links">
          <a href="#">Setting & Privacy</a>
          <a href="#">Faqs</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
