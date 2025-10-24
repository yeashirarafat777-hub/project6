import React from 'react';

export default function Testimonials() {
  return (
    <section
      className="text-center section testi has-bg-image"
      style={{ backgroundImage: "url('./assets/images/testimonial-bg.jpg')" }}
      aria-label="testimonials"
    >
      <div className="container">
        <div 
          className="quote"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          ”
        </div>
        <p 
          className="headline-2 testi-text"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          I wanted to thank you for inviting me down for that amazing dinner the other night. The food was
          extraordinary.
        </p>
        <div 
          className="wrapper"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="separator"></div>
          <div className="separator"></div>
          <div className="separator"></div>
        </div>
        <div 
          className="profile"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <img
            src="https://i.pinimg.com/736x/ca/6e/42/ca6e429e75f30d6042296f376931fccc.jpg"
            alt="Customer"
            className="img"
            loading="lazy"
            width="100"
            height="100"
          />
          <p className="label-2 profile-name">xxxx</p>
        </div>
      </div>
    </section>
  );
}