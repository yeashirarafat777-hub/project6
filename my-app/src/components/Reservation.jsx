import React, { useState, useEffect } from 'react';

export default function Reservation() {
  const [showFormAlert, setShowFormAlert] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    person: '1-person',
    date: '',
    time: '08:00am',
    message: ''
  });

  // AOS animation initialization
  useEffect(() => {
    const initAOS = async () => {
      try {
        const AOS = await import('aos');
        AOS.init({
          duration: 800,
          easing: 'ease-in-out',
          once: false, // 🔥 Change to false so animation works every time
          mirror: true,
          offset: 100
        });
        
        // Refresh AOS when component mounts
        AOS.refresh();
      } catch (error) {
        console.log('AOS not available');
      }
    };

    initAOS();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if required fields are filled
    if (!formData.name || !formData.phone || !formData.date) {
      setShowFormAlert(true);
      // Hide alert after 3 seconds
      setTimeout(() => setShowFormAlert(false), 3000);
      return;
    }

    // If all required fields are filled, proceed with form submission
    alert('Table booked successfully! We will contact you soon.');
    // Reset form
    setFormData({
      name: '',
      phone: '',
      person: '1-person',
      date: '',
      time: '08:00am',
      message: ''
    });
  };

  const isFormValid = formData.name && formData.phone && formData.date;

  return (
    <section className="reservation">
      <div className="container">
        <div className="form reservation-form bg-black-10">
          <form action="" className="form-left" onSubmit={handleSubmit}>
            <h2 className="text-center headline-1" data-aos="fade-down" data-aos-duration="800">
              Online Reservation
            </h2>
            <p className="text-center form-text" data-aos="fade-up" data-aos-duration="800" data-aos-delay="100">
              Booking request <a href="tel:+88123123456" className="link">+88-123-123456</a> or fill out the order form
            </p>

            {/* Alert Message */}
            {showFormAlert && (
              <div style={{
                backgroundColor: '#fff3cd',
                border: '1px solid #ffeaa7',
                color: '#856404',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '20px',
                textAlign: 'center',
                fontSize: '14px',
                fontWeight: 'bold'
              }} data-aos="zoom-in" data-aos-duration="500">
                ⚠️ Please fill in all required fields (Name, Phone, and Date) before booking!
              </div>
            )}

            <div className="input-wrapper" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
              <input 
                type="text" 
                name="name" 
                placeholder="Your Name *" 
                autoComplete="off" 
                className="input-field" 
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <input 
                type="tel" 
                name="phone" 
                placeholder="Phone Number *" 
                autoComplete="off" 
                className="input-field" 
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="input-wrapper" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
              <div className="icon-wrapper">
                <ion-icon name="person-outline"></ion-icon>
                <select 
                  name="person" 
                  className="input-field"
                  value={formData.person}
                  onChange={handleInputChange}
                >
                  {Array.from({ length: 7 }, (_, i) => (
                    <option key={i} value={`${i + 1}-person`}>{i + 1} Person{i > 0 ? 's' : ''}</option>
                  ))}
                </select>
                <ion-icon name="chevron-down"></ion-icon>
              </div>

              <div className="icon-wrapper">
                <ion-icon name="calendar-clear-outline"></ion-icon>
                <input 
                  type="date" 
                  name="date" 
                  className="input-field" 
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
                <ion-icon name="chevron-down"></ion-icon>
              </div>

              <div className="icon-wrapper">
                <ion-icon name="time-outline"></ion-icon>
                <select 
                  name="time" 
                  className="input-field"
                  value={formData.time}
                  onChange={handleInputChange}
                >
                  {['08:00am','09:00am','10:00am','11:00am','12:00pm','01:00pm','02:00pm','03:00pm','04:00pm','05:00pm','06:00pm','07:00pm','08:00pm','09:00pm','10:00pm'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <ion-icon name="chevron-down"></ion-icon>
              </div>
            </div>

            <textarea 
              name="message" 
              placeholder="Additional Message (Optional)" 
              autoComplete="off" 
              className="input-field" 
              value={formData.message}
              onChange={handleInputChange}
              data-aos="fade-up" 
              data-aos-duration="800" 
              data-aos-delay="400"
            />

            <div style={{
              textAlign: 'center',
              marginBottom: '15px',
              fontSize: '14px',
              color: '#666'
            }} data-aos="fade-up" data-aos-duration="800" data-aos-delay="500">
              <p>📝 Please fill in all required fields (*) before booking</p>
            </div>

            <button 
              type="submit" 
              className="btn btn-secondary"
              style={{
                opacity: isFormValid ? 1 : 0.6,
                cursor: isFormValid ? 'pointer' : 'not-allowed'
              }}
              disabled={!isFormValid}
              data-aos="zoom-in" 
              data-aos-duration="800" 
              data-aos-delay="600"
            >
              <span className="text text-1">
                {isFormValid ? 'Book A Table' : 'Fill Required Fields'}
              </span>
              <span className="text text-2" aria-hidden="true">
                {isFormValid ? 'Book A Table' : 'Fill Required Fields'}
              </span>
            </button>
          </form>

          <div className="text-center form-right" style={{ backgroundImage: "url('./assets/images/form-pattern.png')" }}>
            <h2 className="text-center headline-1" data-aos="fade-down" data-aos-duration="800">Contact Us</h2>
            <p className="contact-label" data-aos="fade-up" data-aos-duration="800" data-aos-delay="100">Booking Request</p>
            <a href="tel:+88123123456" className="body-1 contact-number hover-underline" data-aos="fade-in" data-aos-duration="800" data-aos-delay="150">+88-123-123456</a>
            <div className="separator" data-aos="zoom-in" data-aos-duration="800" data-aos-delay="200" />
            <p className="contact-label" data-aos="fade-up" data-aos-duration="800" data-aos-delay="250">Location</p>
            <address className="body-4" data-aos="fade-in" data-aos-duration="800" data-aos-delay="300">
              Restaurant St, Delicious City, <br />
              London 9578, UK
            </address>
            <p className="contact-label" data-aos="fade-up" data-aos-duration="800" data-aos-delay="350">Lunch Time</p>
            <p className="body-4" data-aos="fade-in" data-aos-duration="800" data-aos-delay="400">
              Monday to Sunday <br />
              11.00 am - 2.30pm
            </p>
            <p className="contact-label" data-aos="fade-up" data-aos-duration="800" data-aos-delay="450">Dinner Time</p>
            <p className="body-4" data-aos="fade-in" data-aos-duration="800" data-aos-delay="500">
              Monday to Sunday <br />
              05.00 pm - 10.00pm
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}