import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './AboutPage.css';

const values = [
    {
        icon: '🌿',
        title: 'Bahan Alami',
        description: 'Gula aren murni, santan kelapa segar, dan bahan-bahan pilihan dari petani lokal Sumatera Utara menjadi dasar cita rasa otentik kami.',
    },
    {
        icon: '🤝',
        title: 'Pelestarian Tradisi',
        description: 'Proses pembuatan masih dilakukan secara tradisional — diaduk manual menggunakan kuali besar di atas api kayu bakar, persis seperti yang dilakukan nenek buyut kami.',
    },
    {
        icon: '💎',
        title: 'Kualitas Terjamin',
        description: 'Bersertifikat Halal dan memiliki izin POM resmi. Setiap proses diawasi ketat untuk memastikan produk berkualitas tinggi sampai ke tangan Anda.',
    },
    {
        icon: '🚀',
        title: 'Inovasi Digital',
        description: 'Dipimpin oleh Fadly sebagai generasi muda yang berpengalaman sebagai narasumber edukasi pasar digital, membawa tradisi ke era modern.',
    },
];

const milestones = [
    { year: '1980-an', event: 'Usaha dodol didirikan oleh nenek buyut (buyut/ompung) di Pasar Bengkel, Perbaungan.' },
    { year: 'Generasi 2', event: 'Resep diturunkan dan produksi diperluas dengan tetap mempertahankan teknik tradisional.' },
    { year: 'Generasi 3', event: 'Toko Dodol Anugerah semakin dikenal sebagai salah satu produsen dodol terkemuka di Pasar Bengkel.' },
    { year: 'Sekarang', event: 'Fadly (Generasi ke-4/5) mengambil alih, membawa usaha ke ranah digital dan menjangkau pelanggan di seluruh Indonesia.' },
];

const shippingAreas = [
    'Medan', 'Jakarta', 'Bekasi', 'Depok', 'Kalimantan', 'Papua', 'Batam', 'Aceh', 'Dan seluruh Indonesia'
];

function AboutPage() {
    const sectionsRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
                            el.classList.add('visible');
                        });
                    }
                });
            },
            { threshold: 0.1 }
        );
        sectionsRef.current.forEach((el) => { if (el) observer.observe(el); });
        return () => observer.disconnect();
    }, []);

    return (
        <div className="about-page">
            {/* Hero */}
            <section className="about-page__hero">
                <div className="about-page__hero-overlay"></div>
                <div className="about-page__hero-content">
                    <h1 className="about-page__hero-title section-title">TENTANG KAMI</h1>
                    <p className="about-page__hero-subtitle">
                        Dodol Hias Pasar Bengkel — Toko Dodol Anugerah<br />
                        Warisan rasa sejak tahun 1980-an
                    </p>
                </div>
            </section>

            {/* Story */}
            <section className="about-page__story" ref={(el) => (sectionsRef.current[0] = el)}>
                <div className="container">
                    <div className="about-page__story-grid">
                        <div className="about-page__story-image fade-in-left">
                            <img src="/images/production-process.png" alt="Proses pembuatan dodol secara tradisional" loading="lazy" />
                        </div>
                        <div className="about-page__story-content fade-in-right">
                            <h2 className="section-title">KISAH KAMI</h2>
                            <p>
                                <strong>Dodol Hias Pasar Bengkel — Toko Dodol Anugerah</strong> berdiri sejak tahun 1980-an, 
                                didirikan oleh nenek buyut (buyut/ompung) kami di kawasan legendaris Pasar Bengkel, 
                                Perbaungan, Sumatera Utara.
                            </p>
                            <p>
                                Selama lebih dari 4 dekade, resep rahasia turun-temurun ini telah melewati beberapa generasi. 
                                Kini, usaha ini dikelola oleh <strong>Fadly</strong>, generasi ke-4/5, seorang pengusaha muda 
                                yang tidak hanya menjaga tradisi, tetapi juga membawa usaha ke era digital. Fadly juga dikenal 
                                sebagai narasumber edukasi pasar digital, membantu UMKM lain bertransformasi.
                            </p>
                            <p>
                                Yang membuat dodol kami istimewa: <em>proses pembuatannya masih dilakukan secara tradisional</em>. 
                                Setiap batch dodol diaduk secara manual menggunakan kuali besar di atas api kayu bakar, 
                                memastikan tekstur kenyal sempurna dan cita rasa yang tak tergantikan.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Profile Pengusaha */}
            <section className="about-page__profile" ref={(el) => (sectionsRef.current[1] = el)}>
                <div className="container">
                    <div className="about-page__profile-grid">
                        <div className="about-page__profile-content fade-in-left">
                            <h2 className="section-title">PROFIL PENGUSAHA</h2>
                            <div className="about-page__profile-card">
                                <div className="about-page__profile-avatar">F</div>
                                <div className="about-page__profile-info">
                                    <h3>Fadly</h3>
                                    <span className="about-page__profile-role">Pemilik — Generasi ke-4/5</span>
                                    <p>
                                        Pengusaha muda yang berpengalaman sebagai narasumber edukasi pasar digital. 
                                        Membawa tradisi dodol Pasar Bengkel ke era modern dengan memanfaatkan platform 
                                        digital untuk menjangkau pelanggan di seluruh Indonesia.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="about-page__profile-image fade-in-right">
                            <img src="/images/shop-front.png" alt="Toko Dodol Anugerah - Pasar Bengkel" loading="lazy" />
                            <span className="about-page__profile-caption">Toko Dodol Anugerah di Pasar Bengkel, Perbaungan</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="about-page__timeline" ref={(el) => (sectionsRef.current[2] = el)}>
                <div className="container">
                    <h2 className="about-page__section-title section-title">PERJALANAN KAMI</h2>
                    <div className="about-page__timeline-list">
                        {milestones.map((item, index) => (
                            <div 
                                key={index} 
                                className="about-page__timeline-item fade-in"
                                style={{ transitionDelay: `${index * 0.15}s` }}
                            >
                                <div className="about-page__timeline-dot"></div>
                                <div className="about-page__timeline-content">
                                    <span className="about-page__timeline-year">{item.year}</span>
                                    <p>{item.event}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="about-page__values" ref={(el) => (sectionsRef.current[3] = el)}>
                <div className="container">
                    <h2 className="about-page__section-title section-title">NILAI JUAL KAMI (USP)</h2>
                    <div className="about-page__values-grid">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="about-page__value-card fade-in"
                                style={{ transitionDelay: `${index * 0.15}s` }}
                            >
                                <div className="about-page__value-icon">{value.icon}</div>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="about-page__stats" ref={(el) => (sectionsRef.current[4] = el)}>
                <div className="container">
                    <div className="about-page__stats-grid">
                        <div className="about-page__stat fade-in">
                            <span className="about-page__stat-number">40+</span>
                            <span className="about-page__stat-label">Tahun Berdiri</span>
                        </div>
                        <div className="about-page__stat fade-in" style={{ transitionDelay: '0.1s' }}>
                            <span className="about-page__stat-number">4</span>
                            <span className="about-page__stat-label">Generasi Penerus</span>
                        </div>
                        <div className="about-page__stat fade-in" style={{ transitionDelay: '0.2s' }}>
                            <span className="about-page__stat-number">3+</span>
                            <span className="about-page__stat-label">Varian Produk</span>
                        </div>
                        <div className="about-page__stat fade-in" style={{ transitionDelay: '0.3s' }}>
                            <span className="about-page__stat-number">100%</span>
                            <span className="about-page__stat-label">Diaduk Manual</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sertifikasi */}
            <section className="about-page__certifications" ref={(el) => (sectionsRef.current[5] = el)}>
                <div className="container">
                    <h2 className="about-page__section-title section-title">LEGALITAS & SERTIFIKASI</h2>
                    <div className="about-page__cert-grid">
                        <div className="about-page__cert-card fade-in">
                            <div className="about-page__cert-icon">☪️</div>
                            <h4>Sertifikat Halal</h4>
                            <p>Produk kami telah tersertifikasi Halal resmi, menjamin kehalalan bahan dan proses produksi.</p>
                        </div>
                        <div className="about-page__cert-card fade-in" style={{ transitionDelay: '0.15s' }}>
                            <div className="about-page__cert-icon">🏛️</div>
                            <h4>Izin POM</h4>
                            <p>Memiliki izin resmi dari POM yang menjamin keamanan dan standar mutu produk pangan kami.</p>
                        </div>
                        <div className="about-page__cert-card fade-in" style={{ transitionDelay: '0.3s' }}>
                            <div className="about-page__cert-icon">📋</div>
                            <h4>UMKM Terdaftar</h4>
                            <p>Terdaftar sebagai usaha UMKM resmi di Perbaungan, Kabupaten Serdang Bedagai, Sumatera Utara.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Shipping Coverage */}
            <section className="about-page__shipping" ref={(el) => (sectionsRef.current[6] = el)}>
                <div className="container">
                    <h2 className="about-page__section-title section-title">JANGKAUAN PENGIRIMAN</h2>
                    <p className="about-page__shipping-desc">
                        Kami mengirimkan dodol Pasar Bengkel ke seluruh penjuru Indonesia dengan kemasan aman dan higienis.
                    </p>
                    <div className="about-page__shipping-tags">
                        {shippingAreas.map((area, index) => (
                            <span key={index} className="about-page__shipping-tag fade-in" style={{ transitionDelay: `${index * 0.05}s` }}>
                                📍 {area}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="about-page__cta-section">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 className="section-title">INGIN MENCOBA?</h2>
                    <p>Pesan sekarang dan rasakan manisnya tradisi dari Pasar Bengkel</p>
                    <div className="about-page__cta-actions">
                        <a 
                            href="https://wa.me/6282361119915?text=Halo%20Toko%20Dodol%20Anugerah,%20saya%20tertarik%20dengan%20produk%20dodol%20Pasar%20Bengkel." 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="about-page__cta-btn about-page__cta-btn--wa"
                        >
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                            PESAN VIA WHATSAPP
                        </a>
                        <Link to="/kontak" className="about-page__cta-btn about-page__cta-btn--secondary">HUBUNGI KAMI</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default AboutPage;
