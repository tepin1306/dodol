import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Featured.css';

function Featured() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.querySelectorAll('.fade-in-left, .fade-in-right').forEach(el => {
                            el.classList.add('visible');
                        });
                    }
                });
            },
            { threshold: 0.15 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="featured" id="featured" ref={sectionRef}>
            <div className="featured__container">
                <div className="featured__content fade-in-left">
                    <span className="featured__label">PROSES TRADISIONAL</span>
                    <h2 className="featured__title section-title">
                        DIADUK MANUAL<br />DENGAN CINTA
                    </h2>
                    <p className="featured__text">
                        Kami memulai usaha ini dari kuali kecil di dapur keluarga pada tahun 1980-an. 
                        Seiring berjalannya waktu, dedikasi kami terhadap kualitas dan rasa autentik membawa 
                        Dodol Pasar Bengkel dikenal luas. Hingga kini, setiap batch dodol masih diaduk secara manual 
                        menggunakan kuali besar di atas api kayu bakar — cara yang sama seperti yang diajarkan buyut kami.
                    </p>
                    <div className="featured__stats">
                        <div className="featured__stat">
                            <span className="featured__stat-number">6-8</span>
                            <span className="featured__stat-label">Jam Pengadukan</span>
                        </div>
                        <div className="featured__stat">
                            <span className="featured__stat-number">100%</span>
                            <span className="featured__stat-label">Diaduk Manual</span>
                        </div>
                        <div className="featured__stat">
                            <span className="featured__stat-number">40+</span>
                            <span className="featured__stat-label">Tahun Resep</span>
                        </div>
                    </div>
                    <Link to="/tentang-kami" className="featured__cta">CERITA KAMI</Link>
                </div>
                <div className="featured__image fade-in-right">
                    <img src="/images/production-process.png" alt="Proses pembuatan dodol secara tradisional" loading="lazy" />
                </div>
            </div>
        </section>
    );
}

export default Featured;
