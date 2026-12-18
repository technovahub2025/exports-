import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare, FaGlobe, FaFileLines } from 'react-icons/fa6';
import { routerPath as withBasePath } from '../../utils/basePath.js';
import './Certificates.css';

const certificates = [
  {
    title: 'CNQPV3734D — Certificate',
    src: '/assets/documents/CNQPV3734D.pdf',
  },
  {
    title: 'GST Certificate',
    src: '/assets/documents/Vignesh%20-%20GST%20CERTIFICATE.pdf',
  },
];

function Certificates() {
  useEffect(() => {
    const elements = document.querySelectorAll('.certificate-animate');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('certificate-animate--visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="certificates-page">
      <section className="certificates-page__hero">
        <div className="certificates-page__hero-overlay" />
        <div className="certificates-page__hero-content">
          <div className="certificates-page__eyebrow">
            <FaGlobe />
            <span>World Natural Trade</span>
          </div>
          <h1>Certificates</h1>
          <div className="certificates-page__breadcrumb">
            <Link to={withBasePath('/')}>Home</Link>
            <span>/</span>
            <span>Certificates</span>
          </div>
        </div>
      </section>

      <section className="certificates-content">
        <div className="certificates-container">
          <div className="certificates-heading certificate-animate">
            <div className="certificates-heading__label">
              <FaFileLines />
              <span>Our Certificate</span>
            </div>
            <h2>Our Certificate</h2>
          </div>

          <div className="certificates-grid">
            {certificates.map(({ title, src }) => (
              <article className="certificate-card certificate-animate" key={src}>
                <div className="certificate-card__preview">
                  <iframe src={`${src}#toolbar=0`} title={`${title} preview`} />
                </div>
                <div className="certificate-card__content">
                  <h3>{title}</h3>
                  <a
                    className="certificate-card__button"
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View Certificate: ${title} (opens in a new tab)`}
                  >
                    View Certificate <FaArrowUpRightFromSquare aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Certificates;






