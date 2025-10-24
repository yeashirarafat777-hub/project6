import React from 'react';

const events = [
  {
    img: 'https://i.pinimg.com/1200x/c9/da/88/c9da88719ffba4dde424742a3b46a935.jpg',
    date: '15/09/2022',
    subtitle: 'Food, Flavour',
    title: 'Flavour so good you’ll try to eat with your eyes.'
  },
  {
    img: 'https://i.pinimg.com/1200x/43/4f/78/434f78f9c2c883e68a1401bbf12f0c4d.jpg',
    date: '08/09/2022',
    subtitle: 'Healthy Food',
    title: 'Flavour so good you’ll try to eat with your eyes.'
  },
  {
    img: 'https://i.pinimg.com/736x/ed/a6/f9/eda6f9cf4372ff750e142759c42d150b.jpg',
    date: '03/09/2022',
    subtitle: 'Recipe',
    title: 'Flavour so good you’ll try to eat with your eyes.'
  }
];

export default function Event() {
  return (
    <section className="section event bg-black-10" aria-label="event">
      <div className="container">
        <p 
          className="text-center section-subtitle label-2"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Recent Updates
        </p>
        <h2 
          className="text-center headline-1 section-title"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Upcoming Event
        </h2>
        <ul className="grid-list">
          {events.map((e, i) => (
            <li key={i}>
              <div 
                className="event-card has-before hover:shine"
                data-aos="fade-up"
                data-aos-delay={300 + (i * 100)}
              >
                <div className="card-banner img-holder" style={{ '--width': 350, '--height': 450 }}>
                  <img src={e.img} alt={e.title} className="img-cover" loading="lazy" />
                  <time className="publish-date label-2" dateTime={e.date.split('/').reverse().join('-')}>
                    {e.date}
                  </time>
                </div>
                <div className="card-content">
                  <p className="text-center card-subtitle label-2">{e.subtitle}</p>
                  <h3 className="text-center card-title title-2">{e.title}</h3>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <a 
          href="#" 
          className="btn btn-primary"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          <span className="text text-1">View Our Blog</span>
          <span className="text text-2" aria-hidden="true">
            View Our Blog
          </span>
        </a>
      </div>
    </section>
  );
}