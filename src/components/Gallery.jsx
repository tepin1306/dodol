import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Gallery.css';

const galleryItems = [
    {
        image: '/images/dodol-durian.png',
        title: 'DODOL DURIAN',
        subtitle: 'Unggulan',
        link: '/varian/durian',
    },
    {
        image: '/images/dodol-pandan.png',
        title: 'DODOL PANDAN',
        subtitle: 'Segar Alami',
        link: '/varian/pandan',
    },
    {
        image: '/images/dodol-original.png',
        title: 'DODOL ORIGINAL',
        subtitle: 'Klasik Asli',
        link: '/varian/original',
    },
];

function Gallery() {
    const cardsRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.2 }
        );

        cardsRef.current.forEach((card) => {
            if (card) observer.observe(card);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className="gallery" id="gallery">
            <div className="gallery__container container">
                <h2 className="gallery__title section-title">VARIAN DODOL KAMI</h2>
                <p className="gallery__subtitle">Tiga varian rasa pilihan dengan harga terjangkau</p>
                <div className="gallery__grid">
                    {galleryItems.map((item, index) => (
                        <div
                            key={index}
                            className="gallery__card fade-in"
                            ref={(el) => (cardsRef.current[index] = el)}
                            style={{ transitionDelay: `${index * 0.15}s` }}
                        >
                            <div className="gallery__card-image">
                                <img src={item.image} alt={item.title} loading="lazy" />
                                <div className="gallery__card-overlay"></div>
                            </div>
                            <div className="gallery__card-info">
                                <span className="gallery__card-subtitle">{item.subtitle}</span>
                                <h3>{item.title}</h3>
                            </div>
                            <Link to={item.link} className="gallery__card-btn">
                                LIHAT DETAIL
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Gallery;
