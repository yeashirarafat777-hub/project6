import React from 'react';

export default function Footer() {
  return (
    <footer
      className="text-center footer section has-bg-image"
      style={{ backgroundImage: "url('./assets/images/footer-bg.jpg')" }}
    >
      <div className="container">
        <div className="footer-top grid-list">
          <div 
            className="footer-brand has-before has-after"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <a href="#" className="logo">
              <img
                src="https://i.pinimg.com/1200x/01/59/93/015993a976eea70e13241652376cf00e.jpg"
                alt="grilli home"
                width="160"
                height="50"
                loading="lazy"
              />
            </a>
            <address className="body-4">Restaurant St, Delicious City, London 9578, UK</address>
            <a href="mailto:webzone999@gmail.com" className="body-4 contact-link">
              webzone999@gmail.com
            </a>
            <a href="tel:+88123123456" className="body-4 contact-link">
              Booking Request : +88-123-123456
            </a>
            <p className="body-4">Open : 09:00 am - 01:00 pm</p>
            <div className="wrapper">
              <div className="separator" />
              <div className="separator" />
              <div className="separator" />
            </div>
            <p className="title-1">Get News &amp; Offers</p>
            <p className="label-1">
              Subscribe us &amp; Get <span className="span">25% Off.</span>
            </p>
            <form action="" className="input-wrapper">
              <div className="icon-wrapper">
                <ion-icon name="mail-outline" />
                <input
                  type="email"
                  name="email_address"
                  placeholder="Your email"
                  autoComplete="off"
                  className="input-field"
                />
              </div>
              <button type="submit" className="btn btn-secondary">
                <span className="text text-1">Subscribe</span>
                <span className="text text-2" aria-hidden="true">
                  Subscribe
                </span>
              </button>
            </form>
          </div>

          <ul 
            className="footer-list"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {['Home', 'Menus', 'About Us', 'Our Chefs', 'Contact'].map((t, i) => (
              <li key={i}>
                <a href="#" className="label-2 footer-link hover-underline">
                  {t}
                </a>
              </li>
            ))}
          </ul>

          <ul 
            className="footer-list"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            {['Facebook', 'Instagram', 'Twitter', 'Youtube', 'Google Map'].map((t, i) => (
              <li key={i}>
                <a href="#" className="label-2 footer-link hover-underline">
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div 
          className="footer-bottom"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <p className="copyright">
            &copy; web zone{' '}
            <a href="#" target="_blank" rel="noreferrer" className="link">
              codewithsadee
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}