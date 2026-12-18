import { useEffect, useState } from 'react';
import './Hero.css';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { withBasePath } from '../../utils/basePath.js';

const slides = [
  {
    image: '/assets/images/aeroplane.png',
    className: 'hero__slide-image hero__slide-image--plane',
  },
  {
    image: '/assets/images/container1.png',
    className: 'hero__slide-image hero__slide-image--container',
  },
];

const featuredProducts = [
  { name: 'Red Chilli', image: 'red-chilli.jpg' },
  { name: 'Turmeric', image: 'turmeric.jpg' },
  { name: 'Coconut', image: 'coconut.jpg' },
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">

      <div className="hero__slides">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`hero__slide ${
              index === currentSlide ? 'hero__slide--active' : ''
            }`}
          >
            <img
              src={slide.image}
              alt=""
              className={slide.className}
            />
          </div>
        ))}
      </div>

      <div className="hero__overlay" />

      <div className="hero__container">

        <div className="hero__left">

          <div className="hero__welcome">
            <span className="hero__truck">✦</span>
            <span>Welcome to World Natural Trade</span>
          </div>

          <h1>
            Explore <span>Our Products</span>
            <br />
            Browse Our Range
          </h1>

          <p className="hero__description">
            Explore the products listed on this website and contact us with
            your enquiries.
          </p>

          <div className="hero__bottom">

            <a href={withBasePath('/contact-us/')} className="hero__contact-button">
              <span>Contact Us</span>
              <span>↗</span>
            </a>

            <a href="tel:+918268629162" className="hero__phone">
              <span className="hero__phone-icon">☎</span>

              <span className="hero__phone-text">
                <span>Call us any time</span>
                <strong>8268629162</strong>
              </span>
            </a>

          </div>
        </div>

        <section className="hero__showcase" aria-labelledby="hero-showcase-title">
          <p className="hero__showcase-eyebrow">World Natural Trade</p>
          <h2 id="hero-showcase-title">
            Our Products, <span>Across the World.</span>
          </h2>
          <p className="hero__showcase-description">
            Quality products. Reliable trade. Global opportunities.
          </p>

          <div className="hero__showcase-products">
            {featuredProducts.map(({ name, image }) => (
              <figure className="hero__product" key={name}>
                <img
                  src={withBasePath(`/assets/images/hero-products/${image}`)}
                  alt=""
                  decoding="async"
                />
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>

          <Link to="/our-products/" className="hero__showcase-link">
            Explore Products <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </div>

      <a
        href="https://wa.me/918268629162"
        className="hero__whatsapp"
        aria-label="Chat on WhatsApp"
        target="_blank"
        rel="noreferrer"
      >
        <FaWhatsapp />
      </a>

      <div className="hero__decoration" />

    </section>
  );
}

export default Hero;







