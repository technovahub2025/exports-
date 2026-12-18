import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { routerPath as withBasePath } from '../../utils/basePath.js';
import './Footer.css';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const products = [
  ['Onion', '/onion/'],
  ['Onion Powder', '/onion-powder/'],
  ['Red Chilli', '/red-chilli/'],
  ['Red Chilli Powder', '/red-chilli-powder/'],
  ['Turmeric', '/turmeric/'],
  ['Turmeric Powder', '/turmeric-powder/'],
  ['Turmeric Finger', '/turmeric-finger/'],
  ['Coconut', '/coconut/'],
  ['Coco Coir', '/coco-coir/'],
  ['Coco Peat Blocks', '/coco-peat-blocks/'],
  ['Handicrafts', '/handicrafts/'],
];

function Footer() {
  useEffect(() => {
    const footerItems = document.querySelectorAll(
      '.zaza-footer__company, .zaza-footer__column'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('zaza-footer__item--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    footerItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <footer className="zaza-footer">

      <div className="zaza-footer__container">

        <div className="zaza-footer__grid">

          {/* Company */}
          <div
            className="zaza-footer__company"
            style={{ '--footer-delay': '0s' }}
          >
            <div className="world-natural-trade-logo-wrap zaza-footer__logo-wrap">
              <img
                src="/assets/images/world-natural-trade-logo-transparent.png"
                alt="World Natural Trade"
                className="zaza-footer__logo"
              />
            </div>

            <p>
              Explore the products on this website and contact us for product
              information.
            </p>

            <div className="zaza-footer__social">
              <a
                href="https://www.facebook.com/share/1FdxGJvRUo/"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.instagram.com/world_natural_trade"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/918268629162"
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>


          {/* Products */}
          <div
            className="zaza-footer__column"
            style={{ '--footer-delay': '0.06s' }}
          >
            <h3>Our Products</h3>

            <ul>
              {products.map(([name, path]) => (
                <li key={path}>
                  <Link to={withBasePath(path)}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>


          {/* Quick Links */}
          <div
            className="zaza-footer__column"
            style={{ '--footer-delay': '0.18s' }}
          >
            <h3>Quick Links</h3>

            <ul>
              <li><Link to={withBasePath('/')}>Home</Link></li>
              <li><Link to={withBasePath('/#about-company')}>About Us</Link></li>
              <li><Link to={withBasePath('/our-products/')}>Our Products</Link></li>
              <li><Link to={withBasePath('/certificates/')}>Certificates</Link></li>
              <li><Link to={withBasePath('/payment-terms/')}>Payment Terms</Link></li>
              <li><Link to={withBasePath('/faq/')}>FAQ</Link></li>
              <li><Link to={withBasePath('/contact-us/')}>Contact Us</Link></li>
            </ul>
          </div>


          {/* Contact */}
          <div
            className="zaza-footer__column zaza-footer__contact"
            style={{ '--footer-delay': '0.18s' }}
          >
            <h3>Contact Us</h3>

            <p>
              No. 26, Mariyamman Kovil Street, Moorthikuppam, Pondicherry – 607402, India
            </p>

            <a href="tel:+918268629162">
              8268629162
            </a>

            <a href="mailto:worldnaturaltrade@gmail.com">
              worldnaturaltrade@gmail.com
            </a>

            <a href="https://www.worldnaturaltrade.com/" target="_blank" rel="noreferrer">
              worldnaturaltrade.com
            </a>
          </div>

        </div>

      </div>


      <div className="zaza-footer__bottom">
        <div className="zaza-footer__bottom-container">
          <p>
            © World Natural Trade. All Rights Reserved.
          </p>

          <p>
  Powered by{" "}
  <a
    href="http://technovahub.in/"
    target="_blank"
    rel="noopener noreferrer"
  >
    TechnovaHub
  </a>
</p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;








