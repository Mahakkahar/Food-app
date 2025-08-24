import React from 'react';
import '../styles/About.css';
import { FaUserTie, FaCode, FaPalette } from 'react-icons/fa';
import Header from "../components/Layouts/Header.js";

const AboutPage = () => {
    return (
        <div>
            <Header />

            {/* Introduction Section */}
            <section className="intro-section">
                <div className="content">
                    <h1>About Us</h1>
                    <p>
                        Welcome to our world of <strong>innovation</strong> and <strong>passion</strong>! 
                        Our journey began with a dream to bring quality, creativity, and a touch of magic into the lives of our customers.  
                        At <span className="highlight">Your Company</span>, we strive to exceed expectations and redefine the standards of excellence.
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission-section">
                <div className="content">
                    <h2>✨ Our Mission</h2>
                    <p>
                        To deliver top-notch services and products that enhance lives, empower communities, and inspire change.  
                        We are committed to <strong>innovation</strong>, <strong>sustainability</strong>, and <strong>excellence</strong>.
                    </p>
                </div>
            </section>

            {/* Vision Section */}
            <section className="vision-section">
                <div className="content">
                    <h2>🚀 Our Vision</h2>
                    <p>
                        We envision a future where our solutions lead the way in making a positive impact on the world, paving the way for a brighter tomorrow for generations to come.
                    </p>
                </div>
            </section>

            {/* Team Section */}
            <section className="team-section">
                <div className="content">
                    <h2>👨‍💻 Meet Our Team</h2>
                    <div className="team-members">
                        <div className="team-member">
                            <FaUserTie size={60} className="team-icon" />
                            <h3>Jane Doe</h3>
                            <p>CEO & Founder</p>
                        </div>
                        <div className="team-member">
                            <FaCode size={60} className="team-icon" />
                            <h3>John Smith</h3>
                            <p>CTO</p>
                        </div>
                        <div className="team-member">
                            <FaPalette size={60} className="team-icon" />
                            <h3>Susan Lee</h3>
                            <p>Head of Design</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="contact-section">
                <div className="content">
                    <h2>📩 Contact Us</h2>
                    <p>We'd love to hear from you! Reach out to us for any inquiries or feedback.</p>
                    <a href="/contact" className="contact-btn">Get in Touch</a>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
