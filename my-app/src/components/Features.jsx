import React from 'react';

const features = [
  { icon: 'https://i.pinimg.com/736x/67/70/ab/6770ab94e1a0d3f5377dcacfbd90988f.jpg', title: 'Hygienic Food', text: 'Lorem Ipsum is simply dummy printing and typesetting.' },
  { icon: 'https://i.pinimg.com/736x/67/70/ab/6770ab94e1a0d3f5377dcacfbd90988f.jpg', title: 'Fresh Environment', text: 'Lorem Ipsum is simply dummy printing and typesetting.' },
  { icon: 'https://i.pinimg.com/736x/67/70/ab/6770ab94e1a0d3f5377dcacfbd90988f.jpg', title: 'Skilled Chefs', text: 'Lorem Ipsum is simply dummy printing and typesetting.' },
  { icon: 'https://i.pinimg.com/736x/67/70/ab/6770ab94e1a0d3f5377dcacfbd90988f.jpg', title: 'Event & Party', text: 'Lorem Ipsum is simply dummy printing and typesetting.' }
];

export default function Features() {
  return (
    <section className="text-center section features" aria-label="features">
      <div className="container">
        <p 
          className="section-subtitle label-2"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Why Choose Us
        </p>
        <h2 
          className="headline-1 section-title"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Our Strength
        </h2>
        <ul className="grid-list">
          {features.map((f, i) => (
            <li className="feature-item" key={i}>
              <div 
                className="feature-card"
                data-aos="fade-up"
                data-aos-delay={300 + (i * 100)}
              >
                <div className="card-icon">
                  <img src={f.icon} alt={f.title} loading="lazy" width="100" height="80" />
                </div>
                <h3 className="title-2 card-title">{f.title}</h3>
                <p className="label-1 card-text">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <img 
          src="./assets/images/shape-7.png" 
          alt="" 
          className="shape shape-1" 
          data-aos="fade-right"
          data-aos-delay="700"
        />
        <img 
          src="./assets/images/shape-8.png" 
          alt="" 
          className="shape shape-2" 
          data-aos="fade-left"
          data-aos-delay="800"
        />
      </div>
    </section>
  );
}