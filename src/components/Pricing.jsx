import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Pricing.css';

const pricingPlans = [
    {
        name: 'DODOL ORIGINAL',
        emoji: '🟤',
        priceRange: 'Rp17.000 - Rp75.000',
        sizes: '150g / 250g / 500g / 1kg',
        description: 'Varian klasik favorit sepanjang masa. Rasa manis gula aren pilihan.',
        features: [
            'Rasa gula aren asli',
            'Tekstur kenyal sempurna',
            'Tanpa pengawet',
        ],
        highlight: false,
    },
    {
        name: 'DODOL DURIAN',
        emoji: '🟡',
        priceRange: 'Rp20.000 - Rp80.000',
        sizes: '150g / 250g / 500g / 1kg',
        description: 'Perpaduan mewah dodol tradisional dengan durian asli Medan!',
        features: [
            'Durian Medan asli',
            'Aroma kuat & khas',
            'Premium quality',
        ],
        highlight: true,
        badge: 'UNGGULAN',
    },
    {
        name: 'DODOL PANDAN',
        emoji: '🟢',
        priceRange: 'Rp17.000 - Rp75.000',
        sizes: '150g / 250g / 500g / 1kg',
        description: 'Aroma pandan wangi alami dengan warna hijau tanpa pewarna buatan.',
        features: [
            'Pandan wangi alami',
            'Warna hijau alami',
            'Favorit keluarga',
        ],
        highlight: false,
    },
];

function Pricing() {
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
            { threshold: 0.15 }
        );

        cardsRef.current.forEach((card) => {
            if (card) observer.observe(card);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className="pricing" id="pricing">
            <div className="pricing__container container">
                <h2 className="pricing__title section-title">HARGA MULAI DARI</h2>
                <p className="pricing__subtitle">Update harga 2026 — Tersedia 4 pilihan ukuran</p>
                <div className="pricing__grid">
                    {pricingPlans.map((plan, index) => (
                        <div
                            key={index}
                            className={`pricing__card fade-in ${plan.highlight ? 'pricing__card--highlight' : ''}`}
                            ref={(el) => (cardsRef.current[index] = el)}
                            style={{ transitionDelay: `${index * 0.15}s` }}
                        >
                            {plan.badge && <span className="pricing__badge">{plan.badge}</span>}
                            <h3 className="pricing__plan-name">{plan.emoji} {plan.name}</h3>
                            <div className="pricing__price">{plan.priceRange}</div>
                            <p className="pricing__sizes">{plan.sizes}</p>
                            <p className="pricing__description">{plan.description}</p>
                            <ul className="pricing__features">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="pricing__feature">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M13.5 4.5L6 12L2.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/produk" className="pricing__cta">
                                LIHAT DETAIL HARGA
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Pricing;
