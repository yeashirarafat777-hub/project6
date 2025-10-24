import React, { useState, useEffect } from 'react';

export default function Header() {
  const [navActive, setNavActive] = useState(false);
  const [headerActive, setHeaderActive] = useState(false);
  const [hideHeader, setHideHeader]   = useState(false);
  const [lastScroll, setLastScroll]   = useState(0);

  const toggleNavbar = () => {
    setNavActive(v => {
      document.body.classList.toggle('nav-active', !v);
      return !v;
    });
  };

  // scroll behavior
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHeaderActive(y >= 50);
      setHideHeader(lastScroll < y);
      setLastScroll(y);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastScroll]);

  return (
    <header
      className={`header${headerActive ? ' active' : ''}${hideHeader ? ' hide' : ''}`}
      data-header
      style={{ 
        height: '60px',
        padding: '10px 0'
      }}
    >
      <div className="container" style={{ height: '100%' }}>
        
        <nav className={`navbar${navActive ? ' active' : ''}`} data-navbar style={{ height: '100%' }}>
          <button
            className="close-btn"
            aria-label="close menu"
            data-nav-toggler
            onClick={toggleNavbar}
          >
            <ion-icon name="close-outline" />
          </button>

          <a href="#" className="logo" style={{ height: '40px' }}>
            <img 
              src="./assets/images/logo.svg" 
              alt="Grilli" 
              width="120" 
              height="40" 
              style={{ height: '100%', width: 'auto' }}
            />
          </a>

          {/* Centered Navigation Menu */}
          <ul className="navbar-list" style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            width: '100%',
            margin: '0 auto',
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            height: '100%'
          }}>
            {[
              ['Home', '#home'],
              ['Menus', '#menu'],
              ['About Us', '#about'],
             
            ].map(([text, href], i) => (
              <li className="navbar-item" key={i} style={{ margin: '0 15px' }}>
                <a
                  href={href}
                  className={`navbar-link hover-underline${href === '#home' ? ' active' : ''}`}
                  onClick={toggleNavbar}
                  style={{ fontSize: '14px', padding: '5px 0' }}
                >
                  <div className="separator" />
                  <span className="span">{text}</span>
                </a>
              </li>
            ))}
          </ul>

        </nav>

        <a href="#" className="btn btn-secondary" style={{ 
          padding: '8px 16px',
          fontSize: '12px',
          height: '35px'
        }}>
          <span className="text text-1">Find A Table</span>
          <span className="text text-2" aria-hidden="true">
            Find A Table
          </span>
        </a>

        <button
          className="nav-open-btn"
          aria-label="open menu"
          data-nav-toggler
          onClick={toggleNavbar}
          style={{ 
            width: '30px',
            height: '30px'
          }}
        >
          <span className="line line-1" style={{ height: '2px' }} />
          <span className="line line-2" style={{ height: '2px' }} />
          <span className="line line-3" style={{ height: '2px' }} />
        </button>

        <div
          className={`overlay${navActive ? ' active' : ''}`}
          data-overlay
          onClick={toggleNavbar}
        />
      </div>
    </header>
  );
}