import React, { useEffect, useState, useRef } from 'react';

const slides = [
  {
    img: 'https://i.pinimg.com/736x/d6/19/ba/d619badece565f44d3058b199b8995bb.jpg',
    subtitle: 'Tradational & Hygine',
    title:    ['For the love of', <br key="br1" />, 'delicious food'],
    text:     'Come with family & feel the joy of mouthwatering food'
  },
  {
    img: 'https://i.pinimg.com/1200x/b7/e0/03/b7e0038f65e919e4ba6883e7bba72902.jpg',
    subtitle: 'delightful experience',
    title:    ['Flavors Inspired by', <br key="br2" />, 'the Seasons'],
    text:     'Come with family & feel the joy of mouthwatering food'
  },
  {
    img: 'https://i.pinimg.com/1200x/34/1d/87/341d87983b3a1e9d7650494aa9e3b460.jpg',
    subtitle: 'amazing & delicious',
    title:    ['Where every flavor', <br key="br3" />, 'tells a story'],
    text:     'Come with family & feel the joy of mouthwatering food'
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const autoRef = useRef();

  // auto-slide
  useEffect(() => {
    autoRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % slides.length);
    }, 7000);
    return () => clearInterval(autoRef.current);
  }, []);

  const next = () => {
    clearInterval(autoRef.current);
    setCurrent(c => (c + 1) % slides.length);
  };
  const prev = () => {
    clearInterval(autoRef.current);
    setCurrent(c => (c - 1 + slides.length) % slides.length);
  };

  // parallax items
  const parallaxItems = useRef([]);
  useEffect(() => {
    const onMove = e => {
      const x0 = (e.clientX / window.innerWidth * 10) - 5;
      const y0 = (e.clientY / window.innerHeight * 10) - 5;
      parallaxItems.current.forEach(el => {
        const speed = parseFloat(el.dataset.parallaxSpeed);
        el.style.transform = `translate3d(${-x0 * speed}px, ${-y0 * speed}px, 0)`;
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section 
      className="text-center hero" 
      aria-label="home" 
      id="home"
      style={{ height: '70vh', minHeight: '500px' }} // Height reduced
    >
      {slides.map((s, i) => (
        <div
          key={i}
          className={`slider-item${i === current ? ' active' : ''}`}
          data-hero-slider-item
        >
          <div className="slider-bg">
            <img src={s.img} alt="" className="img-cover" />
          </div>
          <div className="slider-content" style={{ padding: '1rem' }}> {/* Added padding container */}
            <p className="label-2 section-subtitle slider-reveal">{s.subtitle}</p>
            <h1 className="display-1 hero-title slider-reveal" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>{s.title}</h1>
            <p className="body-2 hero-text slider-reveal">{s.text}</p>
            <a href="#" className="btn btn-primary slider-reveal">
              <span className="text text-1">GET IN TOUCH</span>
              <span className="text text-2" aria-hidden="true">
                GET IN TOUCH
              </span>
            </a>
          </div>
        </div>
      ))}

      <button className="slider-btn prev" onClick={prev} data-prev-btn>
        <ion-icon name="chevron-back" />
      </button>
      <button className="slider-btn next" onClick={next} data-next-btn>
        <ion-icon name="chevron-forward" />
      </button>

      <a
        href="#"
        className="hero-btn has-after"
        ref={el => (parallaxItems.current[0] = el)}
        data-parallax-item
        data-parallax-speed="1"
      >
        <img
          src="https://png.pngtree.com/png-clipart/20240306/original/pngtree-fried-chicken-png-png-image_14516402.png"
          width="48"
          height="48"
          alt="booking icon"
        />
        <span className="text-center label-2 span">Book A Table</span>
      </a>
    </section>
  );
}