import React from 'react';

export default function SpecialDish() {
  return (
    <section className="text-center special-dish" aria-labelledby="dish-label">
      <div 
        className="special-dish-banner"
        data-aos="fade-right"
        data-aos-delay="100"
      >
        <img
          src="https://i.pinimg.com/1200x/49/8a/74/498a749dfbab1dc58fa76c7f1eeb3af5.jpg"
          alt="special dish"
          className="img-cover"
          loading="lazy"
        />
      </div>
      <div className="special-dish-content bg-black-10">
        <div className="container">
          <h2 
            className="headline-1 section-title"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Lobster Tortellini
          </h2>
          <p 
            className="section-text"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Lorem Ipsum is simply dummy text of the printingand typesetting industry lorem Ipsum has been the industry’s
            standard dummy text ever since the when an unknown printer took a galley of type.
          </p>
          <div 
            className="wrapper"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <del className="del body-3">$40.00</del>
            <span className="span body-1">$20.00</span>
          </div>
          <a 
            href="#" 
            className="btn btn-primary"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <span className="text text-1">View All Menu</span>
            <span className="text text-2" aria-hidden="true">
              View All Menu
            </span>
          </a>
        </div>
      </div>
      <img
        src="https://i.pinimg.com/736x/69/08/15/6908151f855d12fb47069f5e4c6c5444.jpg"
        alt=""
        className="shape shape-1"
        loading="lazy"
        data-aos="fade-left"
        data-aos-delay="600"
      />
      <img
        src="https://i.pinimg.com/736x/69/08/15/6908151f855d12fb47069f5e4c6c5444.jpg"
        alt=""
        className="shape shape-2"
        loading="lazy"
        data-aos="fade-right"
        data-aos-delay="700"
      />
    </section>
  );
}