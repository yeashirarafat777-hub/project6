import React from 'react';

const items = [
  {
    img: 'https://i.pinimg.com/736x/91/77/f6/9177f6a40a725c55a37ae84def79c242.jpg',
    title: 'Breakfast'
  },
  {
    img: 'https://i.pinimg.com/736x/df/7e/a3/df7ea33d0826dd7d8b344b792d510026.jpg',
    title: 'Appetizers'
  },
  {
    img: 'https://i.pinimg.com/1200x/d0/84/70/d08470d2dbe2e226ea5c1cbca5347a5c.jpg',
    title: 'Drinks'
  }
];

export default function Service() {
  return (
    <section className="text-center section service bg-black-10" aria-label="service">
      <div className="container">
        <p 
          className="section-subtitle label-2"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Flavors For Royalty
        </p>
        <h2 
          className="headline-1 section-title"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          We Offer Top Notch
        </h2>
        <p 
          className="section-text"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Lorem Ipsum is simply dummy text of the printing and typesetting industry lorem Ipsum has been the industry's
          standard dummy text ever.
        </p>
        <ul className="grid-list">
          {items.map((it, i) => (
            <li key={i}>
              <div 
                className="service-card"
                data-aos="fade-up"
                data-aos-delay={400 + (i * 100)}
              >
                <a href="#" className="has-before hover:shine">
                  <figure className="card-banner img-holder" style={{ '--width': 285, '--height': 336 }}>
                    <img src={it.img} alt={it.title} className="img-cover" loading="lazy" />
                  </figure>
                </a>
                <div className="card-content">
                  <h3 className="title-4 card-title">
                    <a href="#">{it.title}</a>
                  </h3>
                  <a href="#" className="btn-text hover-underline label-2">
                    View Menu
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}