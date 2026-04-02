import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './About.css';

function About() {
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
        <section className="about" id="about" ref={sectionRef}>
            <div className="about__container">
                <div className="about__image fade-in-left">
                    <img src="/images/shop-front.png" alt="Toko Dodol Anugerah di Pasar Bengkel" loading="lazy" />
                </div>
                <div className="about__content fade-in-right">
                    <span className="about__label">SEJAK 1980-AN</span>
                    <h2 className="about__title section-title">TRADISI RASA WARISAN<br />GENERASI KE-4</h2>
                    <p className="about__text">
                        Pasar Bengkel, Perbaungan, dikenal sebagai pusat oleh-oleh dodol terbaik di Sumatera Utara. 
                        Toko Dodol Anugerah hadir menjaga warisan rasa sejak nenek buyut, kini dikelola oleh Fadly 
                        sebagai generasi ke-4/5 yang membawa tradisi ke era digital.
                    </p>
                    <p className="about__text">
                        Proses pembuatan masih dilakukan secara tradisional — diaduk manual menggunakan kuali besar. 
                        Produk kami telah <strong>bersertifikat Halal</strong> dan memiliki <strong>izin POM</strong>, 
                        menjamin kualitas dan keamanan untuk Anda.
                    </p>
                    <div className="about__badges">
                        <span className="about__badge about__badge--halal">✓ Halal</span>
                        <span className="about__badge about__badge--pom">✓ Izin POM</span>
                    </div>
                    <Link to="/tentang-kami" className="about__cta">PELAJARI LEBIH LANJUT</Link>
                </div>
            </div>
        </section>
    );
}

export default About;
