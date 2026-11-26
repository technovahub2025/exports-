import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGlobe, FaPlus, FaMinus } from 'react-icons/fa6';
import { routerPath as withBasePath } from '../../utils/basePath.js';
import './FAQ.css';

const faqs = [
  {
    question: 'What types of products does World Natural Trade deal with?',
    answer: 'Browse the product categories on our website or contact us about a specific product.'
  },
  {
    question: 'Are your products certified for international standards?',
    answer: 'Please contact us for current certification information about a specific product.'
  },
  {
    question: 'Can I request custom packaging or labeling for export?',
    answer: 'Please contact us to discuss packaging or labeling requests.'
  },
  {
    question: 'What is the minimum order quantity (MOQ) for exports?',
    answer: 'Please contact us for order details for a specific product.'
  },
  {
    question: 'Can I enquire about delivery to my location?',
    answer: 'Please contact us to discuss product availability for your destination.'
  },
  {
    question: 'How do I enquire about a product from World Natural Trade?',
    answer: 'Contact us by phone or email with your product enquiry.'
  }
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll('.faq-animate');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('faq-animate--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <main className="faq-page">
      <section className="faq-page__hero">
        <div className="faq-page__hero-overlay" />

        <div className="faq-page__hero-content">
          <div className="faq-page__eyebrow">
            <FaGlobe />
            <span>FAQ</span>
          </div>

          <h1>Frequently Asked Question</h1>

          <div className="faq-page__breadcrumb">
            <Link to={withBasePath('/')}>Home</Link>
            <span>/</span>
            <span>FAQ</span>
          </div>
        </div>
      </section>

      <section className="faq-content">
        <div className="faq-container">

          <div className="faq-heading faq-animate">
            <div className="faq-heading__label">
              <FaGlobe />
              <span>FAQ</span>
            </div>

            <h2>Frequently Asked Question</h2>

            <p>
              Find answers to common questions about our export products,
              including quality, packaging, shipping process, and international
              delivery timelines.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  className={`faq-item ${
                    isOpen ? 'faq-item--open' : ''
                  }`}
                  style={{ '--faq-delay': `${index * 0.08}s` }}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="faq-item__question"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>

                    <span className="faq-item__icon">
                      {isOpen ? <FaMinus /> : <FaPlus />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="faq-item__answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </main>
  );
}

export default FAQ;





