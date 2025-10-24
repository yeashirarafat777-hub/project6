import React from 'react';

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="about-grid">
        {/* Left: Text Content */}
        <div className="about-text">
          <p 
            className="about-subtitle"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            OUR STORY
          </p>
          <h2 
            className="about-title"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Every Fla<br />
            vor Tells a<br />
            Story
          </h2>
          <p 
            className="about-desc"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Lorem Ipsum is simply dummy text of the printingand typesetting industry lorem Ipsum has been the industrys standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book It has survived not only five centuries, but also the leap into.
          </p>
          <div 
            className="about-contact"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <span className="about-contact-label">Book Through Call</span>
            <span className="about-contact-number">+80 (400) 123 4567</span>
          </div>
          <a 
            href="#" 
            className="about-btn"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            READ MORE
          </a>
        </div>
        {/* Right: Images */}
        <div className="about-images">
          <div 
            className="about-img-main"
            data-aos="fade-left"
            data-aos-delay="600"
          >
            <img
              src="https://i.pinimg.com/736x/d5/7a/53/d57a53b111c999625c1ab7a4510423b4.jpg"
              alt="Main"
            />
            <img
              src="https://i.pinimg.com/736x/2a/8a/ad/2a8aad480c7b8842e60adb182da0f750.jpg"
              alt="Top Small"
              className="about-img-top"
            />
            <img
              src="https://i.pinimg.com/1200x/c7/26/ed/c726ed00db2004762551631c9b4a6b03.jpg"
              alt="Bottom Small"
              className="about-img-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}