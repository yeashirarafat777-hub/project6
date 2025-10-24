import React, { useState, useEffect } from 'react';

// Import AOS and Lenis
import AOS from 'aos';
import 'aos/dist/aos.css';

const items = [
  {
    img: 'https://i.pinimg.com/1200x/4d/a7/3f/4da73f313deef52c2373795a970b4082.jpg',
    title: 'Greek Salad',
    price: '$25.50',
    text: 'Tomatoes, green bell pepper, sliced cucumber onion, olives, and feta cheese.',
    description: 'A refreshing and healthy Greek salad made with the freshest ingredients. Crisp cucumbers, juicy tomatoes, crunchy bell peppers, and tangy Kalamata olives are tossed together with our homemade Greek dressing and topped with creamy feta cheese. Perfect as a light lunch or side dish.',
    reviews: [
      { name: 'John D.', rating: 5, comment: 'Absolutely delicious! The feta cheese was amazing.' },
      { name: 'Sarah M.', rating: 4, comment: 'Fresh and tasty, will order again!' },
      { name: 'Mike R.', rating: 5, comment: 'Best Greek salad I have ever had!' }
    ]
  },
  {
    img: 'https://i.pinimg.com/1200x/4d/a7/3f/4da73f313deef52c2373795a970b4082.jpg',
    title: 'Lasagne',
    price: '$40.00',
    text: 'Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices.',
    description: 'Our signature lasagne features layers of fresh pasta, rich meat sauce made with premium ground beef and Italian sausage, creamy béchamel sauce, and a blend of three Italian cheeses. Baked to perfection with a golden brown cheese crust. Served with garlic bread.',
    reviews: [
      { name: 'Maria L.', rating: 5, comment: 'Authentic Italian taste, loved every bite!' },
      { name: 'David K.', rating: 4, comment: 'Hearty and flavorful, perfect portion size.' }
    ]
  },
  {
    img: 'https://i.pinimg.com/1200x/4d/a7/3f/4da73f313deef52c2373795a970b4082.jpg',
    title: 'Butternut Pumpkin',
    price: '$10.00',
    text: 'Typesetting industry lorem Lorem Ipsum is simply dummy text of the priand.',
    description: 'Creamy butternut pumpkin soup made with roasted butternut squash, sweet carrots, and aromatic herbs. Slow-cooked to develop deep flavors and finished with a touch of cream. Garnished with pumpkin seeds and a drizzle of olive oil. Perfect comfort food for cold days.',
    reviews: [
      { name: 'Emma W.', rating: 5, comment: 'So creamy and flavorful! The perfect soup.' },
      { name: 'Tom B.', rating: 4, comment: 'Great texture and taste, very satisfying.' }
    ]
  },
  {
    img: 'https://i.pinimg.com/1200x/4d/a7/3f/4da73f313deef52c2373795a970b4082.jpg',
    title: 'Tokusen Wagyu',
    price: '$39.00',
    badge: 'New',
    text: 'Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices.',
    description: 'Premium Japanese A5 Wagyu beef, known for its exceptional marbling and buttery texture. Expertly grilled to your preferred temperature and served with roasted seasonal vegetables, truffle mashed potatoes, and our special red wine reduction sauce. A truly luxurious dining experience.',
    reviews: [
      { name: 'James P.', rating: 5, comment: 'Worth every penny! Melt-in-your-mouth perfection.' },
      { name: 'Lisa G.', rating: 5, comment: 'The best steak I have ever tasted in my life!' }
    ]
  },
  {
    img: 'https://i.pinimg.com/1200x/4d/a7/3f/4da73f313deef52c2373795a970b4082.jpg',
    title: 'Olivas Rellenas',
    price: '$25.00',
    text: 'Avocados with crab meat, red onion, crab salad stuffed red bell pepper and green bell pepper.',
    description: 'Spanish-style stuffed olives filled with a delicate mixture of crab meat, cream cheese, and fresh herbs. Served with avocado slices, cherry tomatoes, and our special citrus dressing. A perfect appetizer that combines Mediterranean flavors with fresh seafood.',
    reviews: [
      { name: 'Carlos R.', rating: 4, comment: 'Unique and delicious appetizer!' },
      { name: 'Sophia M.', rating: 5, comment: 'The crab filling was amazing with the olives.' }
    ]
  },
  {
    img: 'https://i.pinimg.com/1200x/4d/a7/3f/4da73f313deef52c2373795a970b4082.jpg',
    title: 'Opu Fish',
    price: '$49.00',
    text: 'Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices.',
    description: 'Fresh Opu fish fillet pan-seared to crispy perfection and served with lemon butter sauce. Accompanied by roasted asparagus, cherry tomatoes, and herbed quinoa. The fish is sourced daily from local fisheries to ensure maximum freshness and flavor.',
    reviews: [
      { name: 'Robert T.', rating: 5, comment: 'The fish was cooked perfectly, very fresh!' },
      { name: 'Nancy L.', rating: 4, comment: 'Light and healthy, great combination of flavors.' }
    ]
  }
];

export default function Menu() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });

    // Initialize Lenis for smooth scrolling
    const initLenis = async () => {
      const Lenis = (await import('lenis')).default;
      
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      // Cleanup function
      return () => {
        lenis.destroy();
      };
    };

    initLenis();

    // Refresh AOS when components are updated
    AOS.refresh();
  }, []);

  const openProductDetails = (product) => {
    setSelectedProduct(product);
    document.body.style.overflow = 'hidden';
  };

  const closeProductDetails = () => {
    setSelectedProduct(null);
    document.body.style.overflow = 'auto';
  };

  const handleAddToCart = () => {
    console.log(`Added ${selectedProduct.title} to cart`);
    closeProductDetails();
  };

  // Calculate average rating
  const getAverageRating = (reviews) => {
    if (!reviews.length) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  // Render star rating
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <span
        key={index}
        style={{
          color: index < rating ? '#ffc107' : '#ddd',
          fontSize: '1.2rem',
          marginRight: '2px'
        }}
      >
        ★
      </span>
    ));
  };

  return (
    <>
      <section className="section menu" aria-label="menu-label" id="menu">
        <div className="container">
          <p 
            className="text-center section-subtitle label-2"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Special Selection
          </p>
          <h2 
            className="text-center headline-1 section-title"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Delicious Menu
          </h2>
          <ul className="grid-list">
            {items.map((it, i) => (
              <li 
                key={i}
                data-aos="fade-up"
                data-aos-delay={300 + (i * 100)}
              >
                <div 
                  className="menu-card hover:card"
                  onClick={() => openProductDetails(it)}
                  style={{ cursor: 'pointer' }}
                >
                  <figure 
                    className="card-banner img-holder" 
                    style={{ 
                      width: '100px',
                      height: '100px',
                      minWidth: '100px',
                      flexShrink: 0,
                      margin: 0
                    }}
                  >
                    <img 
                      src={it.img} 
                      alt={it.title} 
                      className="img-cover" 
                      loading="lazy" 
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '8px'
                      }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/100x100/cccccc/969696?text=Image+Not+Found';
                      }}
                    />
                  </figure>
                  <div style={{ 
                    flex: 1, 
                    minWidth: 0,
                    paddingLeft: '15px'
                  }}>
                    <div className="title-wrapper" style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '8px',
                      gap: '10px'
                    }}>
                      <h3 className="title-3" style={{ 
                        margin: 0,
                        fontSize: '1.1rem',
                        fontWeight: 'bold',
                        lineHeight: '1.3'
                      }}>
                        <span className="card-title" style={{
                          color: 'inherit',
                          textDecoration: 'none'
                        }}>
                          {it.title}
                        </span>
                      </h3>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '8px',
                        flexShrink: 0
                      }}>
                        {it.badge && (
                          <span className="badge label-1" style={{
                            backgroundColor: '#e67e22',
                            color: 'white',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '0.7rem',
                            fontWeight: 'bold',
                            whiteSpace: 'nowrap'
                          }}>
                            {it.badge}
                          </span>
                        )}
                        <span className="span title-2" style={{
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          color: '#e67e22',
                          whiteSpace: 'nowrap'
                        }}>
                          {it.price}
                        </span>
                      </div>
                    </div>
                    <p className="card-text label-1" style={{
                      margin: 0,
                      fontSize: '0.85rem',
                      lineHeight: '1.4',
                      color: '#666',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {it.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p 
            className="text-center menu-text"
            data-aos="fade-up"
            data-aos-delay="800"
          >
            During winter daily from <span className="span">7:00 pm</span> to <span className="span">9:00 pm</span>
          </p>
          <a 
            href="#" 
            className="btn btn-primary"
            data-aos="fade-up"
            data-aos-delay="900"
          >
            <span className="text text-1">View All Menu</span>
            <span className="text text-2" aria-hidden="true">
              View All Menu
            </span>
          </a>
        </div>
      </section>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div 
          className="product-modal-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            padding: '20px'
          }}
          onClick={closeProductDetails}
        >
          <div 
            className="product-details"
            style={{
              backgroundColor: 'white',
              borderRadius: '20px',
              padding: '30px',
              maxWidth: '900px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '25px',
              position: 'relative',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}
            onClick={(e) => e.stopPropagation()}
            data-aos="zoom-in"
          >
            <button
              onClick={closeProductDetails}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                color: '#333',
                zIndex: 10,
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(0,0,0,0.1)'
              }}
            >
              ✕
            </button>

            {/* Product Header */}
            <div style={{
              display: 'flex',
              gap: '30px',
              alignItems: 'flex-start'
            }}>
              <div style={{
                flex: '1',
                minWidth: '300px'
              }}
              data-aos="fade-right"
              data-aos-delay="200"
              >
                <img
                  src={selectedProduct.img}
                  alt={selectedProduct.title}
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '15px'
                  }}
                />
              </div>

              <div style={{
                flex: '1',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px'
              }}
              data-aos="fade-left"
              data-aos-delay="300"
              >
                <div>
                  <h2 style={{
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    marginBottom: '10px',
                    color: '#333',
                    lineHeight: '1.2'
                  }}>
                    {selectedProduct.title}
                  </h2>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    marginBottom: '15px',
                    flexWrap: 'wrap'
                  }}>
                    <span style={{
                      fontSize: '1.8rem',
                      fontWeight: 'bold',
                      color: '#e67e22'
                    }}>
                      {selectedProduct.price}
                    </span>
                    {selectedProduct.badge && (
                      <span style={{
                        backgroundColor: '#e67e22',
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '15px',
                        fontSize: '0.9rem',
                        fontWeight: 'bold'
                      }}>
                        {selectedProduct.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Rating */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '10px'
                }}>
                  <div style={{ display: 'flex' }}>
                    {renderStars(getAverageRating(selectedProduct.reviews))}
                  </div>
                  <span style={{
                    fontSize: '1rem',
                    color: '#666',
                    fontWeight: 'bold'
                  }}>
                    {getAverageRating(selectedProduct.reviews)} ({selectedProduct.reviews.length} reviews)
                  </span>
                </div>

                <button
                  onClick={handleAddToCart}
                  style={{
                    backgroundColor: '#e67e22',
                    color: 'white',
                    border: 'none',
                    padding: '15px 30px',
                    borderRadius: '25px',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    marginTop: '10px',
                    width: '100%'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#d35400'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#e67e22'}
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Description Section */}
            <div style={{
              borderTop: '2px solid #f0f0f0',
              paddingTop: '20px'
            }}
            data-aos="fade-up"
            data-aos-delay="500"
            >
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                marginBottom: '15px',
                color: '#333'
              }}>
                Description
              </h3>
              <p style={{
                lineHeight: '1.7',
                color: '#666',
                fontSize: '1rem',
                margin: 0
              }}>
                {selectedProduct.description}
              </p>
            </div>

            {/* Reviews Section */}
            <div style={{
              borderTop: '2px solid #f0f0f0',
              paddingTop: '20px'
            }}
            data-aos="fade-up"
            data-aos-delay="600"
            >
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                marginBottom: '20px',
                color: '#333'
              }}>
                Customer Reviews ({selectedProduct.reviews.length})
              </h3>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                maxHeight: '300px',
                overflowY: 'auto',
                paddingRight: '10px'
              }}>
                {selectedProduct.reviews.map((review, index) => (
                  <div
                    key={index}
                    style={{
                      padding: '15px',
                      backgroundColor: '#f8f9fa',
                      borderRadius: '10px',
                      border: '1px solid #e9ecef'
                    }}
                    data-aos="fade-up"
                    data-aos-delay={700 + (index * 100)}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '10px'
                    }}>
                      <div>
                        <h4 style={{
                          margin: '0 0 5px 0',
                          fontSize: '1.1rem',
                          fontWeight: 'bold',
                          color: '#333'
                        }}>
                          {review.name}
                        </h4>
                        <div style={{ display: 'flex' }}>
                          {renderStars(review.rating)}
                        </div>
                      </div>
                    </div>
                    <p style={{
                      margin: 0,
                      color: '#666',
                      lineHeight: '1.5',
                      fontSize: '0.95rem'
                    }}>
                      "{review.comment}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .grid-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 20px;
          margin: 40px 0;
        }

        .menu-card {
          display: flex;
          align-items: center;
          padding: 15px;
          border-radius: 12px;
          transition: all 0.3s ease;
          background: white;
          box-shadow: 0 3px 10px rgba(0,0,0,0.1);
          height: 120px;
          width: 100%;
          box-sizing: border-box;
        }

        .menu-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.15);
        }

        @media (max-width: 768px) {
          .grid-list {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .menu-card {
            height: 110px;
            padding: 12px;
          }

          .product-details {
            padding: 20px;
            gap: 20px;
          }

          .product-details > div:first-child {
            flex-direction: column;
          }
        }

        @media (max-width: 480px) {
          .grid-list {
            grid-template-columns: 1fr;
          }

          .menu-card {
            height: 100px;
            padding: 10px;
          }

          .product-details {
            margin: 10px;
            padding: 15px;
          }
        }
      `}</style>
    </>
  );
}