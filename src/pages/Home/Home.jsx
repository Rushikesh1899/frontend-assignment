import Footer from "../../components/Footer/Footer";
import BrandPartners from "../../components/Navbar/BrandPartners/BrandPartners";
import Navbar from "../../components/Navbar/Navbar"
import About from "../About/About";
import ContactSection from "../ContactSection/ContactSection";
import CompanyAchievements from "../Facts/Facts";
import ProjectsSection from "../Projects/Projects";
import SEOSection from "../SeoSection/SeoSection";
import Services from "../Services/Services";
import TestimonialSection from "../Testimonials/Testimonials";
import BusinessSolutions from "../BusinessSolutions/BusinessSolutions";
import "./Home.scss";
const Home = () => {

    return(
        <div>
          <div className="grid-img">
           <img src="/public/Grid.png" alt="gridImg" style={{width: '100%', height: '30rem'}} />
            <Navbar />
           <div className="grid-cloud">
                <img src="/public/cloudImg.png" alt="gridImg" style={{width: '80%', height: '25rem'}} />
           </div>
           <div className="main-content">
            <div className="main-text">
                <h1 className="title">
                  We Provide <span className="bulb"><img src="/public/bulbImg.png" /></span>
                </h1>
                <h1>Smart Business</h1>
                <h1>Solutions</h1>
                <h6 style={{fontSize: "12px", fontWeight: 400}}>Grow your Business With Us Best Business Solutions</h6>
            </div>
            <div>
                <img src="/public/spaceMan.png" alt="gridImg" style={{width: '400px', height: '370px'}} />
            </div>
           </div>
          <div className="home-footer">
            <img src="/public/mountain.png" alt="gridImg" style={{width: '100%', height: '28rem'}} />
          </div>
           <div className="brand-partners-wrapper">
          <BrandPartners />
        </div>
        <BusinessSolutions/>
        <About/>
        <Services/>
        <ProjectsSection/>
        <SEOSection/>
        <CompanyAchievements/>
        <TestimonialSection/>
        <ContactSection/>
        <Footer/>
          </div>
        </div>
    )
}

export default Home