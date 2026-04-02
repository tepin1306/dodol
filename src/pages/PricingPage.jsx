import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './PricingPage.css';

const products = [
    {
        id: 'durian',
        name: 'Dodol Durian',
        label: 'UNGGULAN',
        emoji: '🟡',
        image: '/images/dodol-durian.png',
        description: 'Perpaduan mewah dodol tradisional dengan durian asli Medan. Aroma kuat, rasa legit, dan tekstur yang lembut di lidah. Produk paling laris kami!',
        prices: [
            { weight: '150 gram', price: 'Rp20.000' },
            { weight: '250 gram', price: 'Rp35.000' },
            { weight: '500 gram', price: 'Rp55.000' },
            { weight: '1 kg', price: 'Rp80.000' },
        ],
        highlight: true,
        color: '#E6B422',
    },
    {
        id: 'pandan',
        name: 'Dodol Pandan',
        emoji: '🟢',
        image: '/images/dodol-pandan.png',
        description: 'Aroma pandan wangi alami yang menggugah selera, memadukan tradisi dengan sentuhan kesegaran. Warna hijau alami tanpa pewarna buatan.',
        prices: [
            { weight: '150 gram', price: 'Rp17.000' },
            { weight: '250 gram', price: 'Rp30.000' },
            { weight: '500 gram', price: 'Rp50.000' },
            { weight: '1 kg', price: 'Rp75.000' },
        ],
        highlight: false,
        color: '#4A7C59',
    },
    {
        id: 'original',
        name: 'Dodol Original',
        emoji: '🟤',
        image: '/images/dodol-original.png',
        description: 'Varian klasik yang selalu menjadi favorit. Rasa manis gula aren pilihan dengan tekstur kenyal sempurna — resep asli sejak 1980-an.',
        prices: [
            { weight: '150 gram', price: 'Rp17.000' },
            { weight: '250 gram', price: 'Rp30.000' },
            { weight: '500 gram', price: 'Rp50.000' },
            { weight: '1 kg', price: 'Rp75.000' },
        ],
        highlight: false,
        color: '#8B6914',
    },
];

const otherProducts = [
    { name: 'Roti Kacang', description: 'Camilan renyah khas Pasar Bengkel', icon: '🥜' },
    { name: 'Dodol Upik (Gantungan)', description: 'Dodol mungil dalam kemasan gantungan unik', icon: '🎀' },
    { name: 'Dodol Kecil', description: 'Ukuran praktis untuk jajan sehari-hari', icon: '🍬' },
];

const faqs = [
    {
        question: 'Apakah dodol ini sudah bersertifikat Halal?',
        answer: 'Ya, semua produk kami telah bersertifikat Halal dan memiliki izin POM resmi. Kepercayaan dan keamanan konsumen adalah prioritas utama kami.',
    },
    {
        question: 'Apakah bisa dikirim ke luar kota?',
        answer: 'Tentu bisa! Kami melayani pengiriman ke seluruh Indonesia — Medan, Jakarta, Bekasi, Depok, Kalimantan, Papua, Batam, Aceh, dan kota lainnya. Kemasan kami dirancang aman untuk pengiriman jarak jauh.',
    },
    {
        question: 'Bagaimana cara memesan?',
        answer: 'Anda bisa memesan langsung via WhatsApp kami di 0823-6111-9915. Cukup pilih varian dan ukuran, lalu kami akan memproses pesanan Anda dengan cepat.',
    },
    {
        question: 'Apakah menggunakan bahan pengawet?',
        answer: 'Tidak sama sekali. Dodol kami diaduk manual secara tradisional selama berjam-jam, yang membuatnya awet secara alami tanpa bahan pengawet.',
    },
    {
        question: 'Apakah ada minimal order?',
        answer: 'Tidak ada minimal order untuk pembelian satuan. Untuk pembelian grosir atau event, silakan hubungi kami untuk harga spesial.',
    },
];

function PricingPage() {
    const cardsRef = useRef([]);
    const faqsRef = useRef([]);
    const [selectedWeights, setSelectedWeights] = useState({});

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        [...cardsRef.current, ...faqsRef.current].forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const handleWeightSelect = (productId, priceIndex) => {
        setSelectedWeights(prev => ({ ...prev, [productId]: priceIndex }));
    };

    const getWhatsAppLink = (product) => {
        const idx = selectedWeights[product.id] || 0;
        const selected = product.prices[idx];
        const msg = `Halo Toko Dodol Anugerah, saya ingin memesan:\n\n📦 Produk: ${product.name}\n⚖️ Ukuran: ${selected.weight}\n💰 Harga: ${selected.price}\n\nMohon informasi ketersediaan dan cara pembayaran. Terima kasih!`;
        return `https://wa.me/6282361119915?text=${encodeURIComponent(msg)}`;
    };

    return (
        <div className="pricing-page">
            {/* Hero Banner */}
            <section className="pricing-page__hero">
                <div className="pricing-page__hero-overlay"></div>
                <div className="pricing-page__hero-content">
                    <div className="pricing-page__hero-badges">
                        <span className="pricing-page__hero-badge">✓ Halal</span>
                        <span className="pricing-page__hero-badge">✓ Izin POM</span>
                    </div>
                    <h1 className="pricing-page__hero-title section-title">KATALOG PRODUK & HARGA</h1>
                    <p className="pricing-page__hero-subtitle">
                        Update Harga 2026 — Toko Dodol Anugerah, Pasar Bengkel
                    </p>
                </div>
            </section>

            {/* Price Comparison Table */}
            <section className="pricing-page__table-section">
                <div className="container">
                    <h2 className="pricing-page__section-title section-title">DAFTAR HARGA LENGKAP</h2>
                    <p className="pricing-page__section-desc">Harga berlaku per Maret 2026. Harga dapat berubah sewaktu-waktu.</p>
                    <div className="pricing-page__table-wrapper">
                        <table className="pricing-page__table">
                            <thead>
                                <tr>
                                    <th>Varian Produk</th>
                                    <th>150 gram</th>
                                    <th>250 gram</th>
                                    <th>500 gram</th>
                                    <th>1 kg</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="pricing-page__table-highlight">
                                    <td>
                                        <span className="pricing-page__table-product">
                                            🟡 Dodol Durian <span className="pricing-page__table-badge">Unggulan</span>
                                        </span>
                                    </td>
                                    <td>Rp20.000</td>
                                    <td>Rp35.000</td>
                                    <td>Rp55.000</td>
                                    <td><strong>Rp80.000</strong></td>
                                </tr>
                                <tr>
                                    <td><span className="pricing-page__table-product">🟢 Dodol Pandan</span></td>
                                    <td>Rp17.000</td>
                                    <td>Rp30.000</td>
                                    <td>Rp50.000</td>
                                    <td><strong>Rp75.000</strong></td>
                                </tr>
                                <tr>
                                    <td><span className="pricing-page__table-product">🟤 Dodol Original</span></td>
                                    <td>Rp17.000</td>
                                    <td>Rp30.000</td>
                                    <td>Rp50.000</td>
                                    <td><strong>Rp75.000</strong></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Product Cards */}
            <section className="pricing-page__cards">
                <div className="pricing-page__container container">
                    <h2 className="pricing-page__section-title section-title">PILIH VARIAN FAVORIT ANDA</h2>
                    <div className="pricing-page__grid">
                        {products.map((product, index) => {
                            const selectedIdx = selectedWeights[product.id] || 0;
                            return (
                                <div
                                    key={product.id}
                                    className={`pricing-page__card fade-in ${product.highlight ? 'pricing-page__card--highlight' : ''}`}
                                    ref={(el) => (cardsRef.current[index] = el)}
                                    style={{ transitionDelay: `${index * 0.15}s` }}
                                >
                                    {product.label && <span className="pricing-page__badge">{product.label}</span>}
                                    <div className="pricing-page__card-image">
                                        <img src={product.image} alt={product.name} loading="lazy" />
                                    </div>
                                    <h3 className="pricing-page__plan-name">
                                        <span>{product.emoji}</span> {product.name}
                                    </h3>
                                    <p className="pricing-page__description">{product.description}</p>
                                    
                                    {/* Weight selector */}
                                    <div className="pricing-page__weights">
                                        {product.prices.map((p, i) => (
                                            <button
                                                key={i}
                                                className={`pricing-page__weight-btn ${selectedIdx === i ? 'pricing-page__weight-btn--active' : ''}`}
                                                onClick={() => handleWeightSelect(product.id, i)}
                                                style={selectedIdx === i ? { borderColor: product.color, color: product.color } : {}}
                                            >
                                                {p.weight}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="pricing-page__price" style={{ color: product.color }}>
                                        {product.prices[selectedIdx].price}
                                    </div>
                                    <p className="pricing-page__duration">{product.prices[selectedIdx].weight}</p>

                                    <a 
                                        href={getWhatsAppLink(product)} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="pricing-page__cta"
                                    >
                                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                        </svg>
                                        PESAN VIA WHATSAPP
                                    </a>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Other Products */}
            <section className="pricing-page__others">
                <div className="container">
                    <h2 className="pricing-page__section-title section-title">PRODUK LAINNYA</h2>
                    <div className="pricing-page__others-grid">
                        {otherProducts.map((item, index) => (
                            <div 
                                key={index} 
                                className="pricing-page__other-card fade-in"
                                ref={(el) => (cardsRef.current[products.length + index] = el)}
                                style={{ transitionDelay: `${index * 0.1}s` }}
                            >
                                <span className="pricing-page__other-icon">{item.icon}</span>
                                <h4>{item.name}</h4>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What's Included */}
            <section className="pricing-page__included">
                <div className="container">
                    <h2 className="pricing-page__section-title section-title">KEUNGGULAN DODOL KAMI</h2>
                    <div className="pricing-page__perks">
                        <div className="pricing-page__perk fade-in" ref={(el) => (cardsRef.current[10] = el)}>
                            <div className="pricing-page__perk-icon">🍯</div>
                            <h4>Bahan Alami</h4>
                            <p>Gula aren asli dan santan kelapa segar dari petani lokal</p>
                        </div>
                        <div className="pricing-page__perk fade-in" ref={(el) => (cardsRef.current[11] = el)} style={{ transitionDelay: '0.15s' }}>
                            <div className="pricing-page__perk-icon">🔥</div>
                            <h4>Diaduk Manual</h4>
                            <p>Masih diaduk tangan selama berjam-jam menggunakan kuali besar</p>
                        </div>
                        <div className="pricing-page__perk fade-in" ref={(el) => (cardsRef.current[12] = el)} style={{ transitionDelay: '0.3s' }}>
                            <div className="pricing-page__perk-icon">✅</div>
                            <h4>Halal & Izin POM</h4>
                            <p>Produk bersertifikat resmi untuk keamanan dan kepercayaan Anda</p>
                        </div>
                        <div className="pricing-page__perk fade-in" ref={(el) => (cardsRef.current[13] = el)} style={{ transitionDelay: '0.45s' }}>
                            <div className="pricing-page__perk-icon">🚚</div>
                            <h4>Kirim Seluruh Indonesia</h4>
                            <p>Pengiriman aman ke Medan, Jakarta, Kalimantan, Papua, dan lainnya</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="pricing-page__faq">
                <div className="container">
                    <h2 className="pricing-page__section-title section-title">PERTANYAAN UMUM</h2>
                    <div className="pricing-page__faq-list">
                        {faqs.map((faq, index) => (
                            <details
                                key={index}
                                className="pricing-page__faq-item fade-in"
                                ref={(el) => (faqsRef.current[index] = el)}
                                style={{ transitionDelay: `${index * 0.1}s` }}
                            >
                                <summary className="pricing-page__faq-question">{faq.question}</summary>
                                <p className="pricing-page__faq-answer">{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="pricing-page__cta-section">
                <div className="container">
                    <h2 className="section-title">SIAP UNTUK MEMESAN?</h2>
                    <p>Hubungi WhatsApp kami untuk pemesanan cepat dan mudah.</p>
                    <div className="pricing-page__cta-actions">
                        <a 
                            href="https://wa.me/6282361119915?text=Halo%20Toko%20Dodol%20Anugerah,%20saya%20ingin%20memesan%20dodol.%20Mohon%20info%20ketersediaan%20dan%20harga."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pricing-page__cta-btn pricing-page__cta-btn--wa"
                        >
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                            PESAN VIA WHATSAPP
                        </a>
                        <Link to="/kontak" className="pricing-page__cta-btn pricing-page__cta-btn--secondary">HUBUNGI KAMI</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default PricingPage;
