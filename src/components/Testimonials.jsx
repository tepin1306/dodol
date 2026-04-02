import { useEffect, useRef, useState } from 'react';
import './Testimonials.css';

const testimonials = [
    {
        text: 'Setiap lewat jalan lintas Sumatera pasti wajib mampir ke Pasar Bengkel buat beli dodolnya! Rasanya otentik, manisnya pas dan tidak bikin eneg. Wajib coba yang durian!',
        author: 'Budi Susanto',
        role: 'Pelanggan Tetap — Jakarta',
    },
    {
        text: 'Saya kru kapal yang sering melintas. Dodol Anugerah selalu jadi oleh-oleh andalan untuk keluarga di rumah. Kualitasnya konsisten dari dulu sampai sekarang.',
        author: 'Ahmad Rizky',
        role: 'Kru Kapal — Batam',
    },
    {
        text: 'Pesan online lewat WhatsApp, dikemas rapi dan sampai ke Bekasi dengan aman. Dodol pandannya enak banget, anak-anak suka. Pasti repeat order!',
        author: 'Siti Nurhaliza',
        role: 'Pelanggan Online — Bekasi',
    },
];

function Testimonials() {
    const sectionRef = useRef(null);
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="testimonials" id="testimonials">
            <div className="testimonials__container container fade-in" ref={sectionRef}>
                <h2 className="testimonials__title section-title">APA KATA PELANGGAN</h2>
                <p className="testimonials__subtitle">Dipercaya pelanggan dari seluruh Indonesia</p>
                <div className="testimonials__slider">
                    {testimonials.map((t, index) => (
                        <blockquote 
                            key={index} 
                            className={`testimonials__quote ${current === index ? 'testimonials__quote--active' : ''}`}
                        >
                            <p>"{t.text}"</p>
                        </blockquote>
                    ))}
                </div>
                <div className="testimonials__author-info">
                    <cite className="testimonials__author">— {testimonials[current].author}</cite>
                    <span className="testimonials__role">{testimonials[current].role}</span>
                </div>
                <div className="testimonials__dots">
                    {testimonials.map((_, index) => (
                        <button 
                            key={index} 
                            className={`testimonials__dot ${current === index ? 'testimonials__dot--active' : ''}`}
                            onClick={() => setCurrent(index)}
                            aria-label={`Testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
