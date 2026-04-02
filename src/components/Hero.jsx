import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
    const heroRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (heroRef.current) {
                const scrolled = window.scrollY;
                heroRef.current.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (contentRef.current) {
            contentRef.current.classList.add('hero--loaded');
        }
    }, []);

    return (
        <section className="hero" id="hero">
            <div className="hero__bg" ref={heroRef}>
                <img src="/images/hero-bg.png" alt="Dodol Pasar Bengkel - Oleh-oleh Khas Sumatera Utara" />
            </div>
            <div className="hero__overlay"></div>
            <div className="hero__content" ref={contentRef}>
                <div className="hero__badges">
                    <span className="hero__badge hero__badge--halal">✓ Bersertifikat Halal</span>
                    <span className="hero__badge hero__badge--pom">✓ Izin POM</span>
                </div>
                <p className="hero__subtitle">OLEH-OLEH KHAS SUMATERA UTARA • SEJAK 1980</p>
                <h1 className="hero__title">
                    DODOL HIAS<br />
                    <span className="hero__title-accent">PASAR BENGKEL</span>
                </h1>
                <p className="hero__brand">Toko Dodol Anugerah</p>
                <p className="hero__description">
                    Cita rasa tradisional warisan generasi ke-4. Diaduk manual dengan resep turun-temurun, 
                    menghadirkan kelezatan otentik dari Perbaungan, Sumatera Utara ke seluruh Indonesia.
                </p>
                <div className="hero__actions">
                    <Link to="/produk" className="hero__cta hero__cta--primary" id="hero-cta">
                        LIHAT PRODUK & HARGA
                    </Link>
                    <a 
                        href="https://wa.me/6282361119915?text=Halo%20Toko%20Dodol%20Anugerah,%20saya%20ingin%20bertanya%20tentang%20produk%20dodol." 
                        className="hero__cta hero__cta--wa" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        id="hero-wa"
                    >
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                        PESAN VIA WHATSAPP
                    </a>
                </div>
                <div className="hero__trust">
                    <span>🚚 Kirim ke Seluruh Indonesia</span>
                    <span>•</span>
                    <span>⭐ Resep Generasi ke-4</span>
                    <span>•</span>
                    <span>🔥 Proses Tradisional</span>
                </div>
            </div>
            <div className="hero__scroll-indicator">
                <span>Scroll</span>
                <div className="hero__scroll-line"></div>
            </div>
        </section>
    );
}

export default Hero;
