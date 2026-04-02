import { useState, useEffect, useRef } from 'react';
import './ContactPage.css';

function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        variant: '',
        weight: '',
        quantity: '1',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);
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

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const phoneNumber = "6282361119915";
        const waMessage = `Halo Toko Dodol Anugerah,\n\nSaya ingin memesan dodol:\n\n👤 Nama: ${formData.name}\n📱 No. HP/WA: ${formData.phone || '-'}\n📦 Varian: ${formData.variant || '-'}\n⚖️ Ukuran: ${formData.weight || '-'}\n🔢 Jumlah: ${formData.quantity || '1'}\n💬 Pesan: ${formData.message || '-'}\n\nMohon informasi ketersediaan dan total biaya. Terima kasih!`;
        const encodedMessage = encodeURIComponent(waMessage);
        const waUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        
        window.open(waUrl, '_blank');

        setSubmitted(true);
        setFormData({ name: '', phone: '', variant: '', weight: '', quantity: '1', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <div className="contact-page">
            {/* Hero */}
            <section className="contact-page__hero">
                <div className="contact-page__hero-overlay"></div>
                <div className="contact-page__hero-content">
                    <h1 className="contact-page__hero-title section-title">HUBUNGI & PESAN</h1>
                    <p className="contact-page__hero-subtitle">Pesan dodol Pasar Bengkel dengan mudah via WhatsApp</p>
                </div>
            </section>

            {/* Quick Order */}
            <section className="contact-page__quick" ref={(el) => (sectionsRef.current[0] = el)}>
                <div className="contact-page__container container">
                    <div className="contact-page__info fade-in-left">
                        <h2 className="section-title" style={{ fontSize: '2rem', color: 'var(--color-primary-dark)', marginBottom: '24px' }}>
                            PEMESANAN CEPAT
                        </h2>
                        <p className="contact-page__intro">
                            Cara termudah untuk memesan dodol kami adalah langsung via WhatsApp. 
                            Isi form di samping, dan Anda akan otomatis diarahkan ke WhatsApp kami 
                            dengan detail pesanan yang sudah terformat.
                        </p>

                        <div className="contact-page__details">
                            <div className="contact-page__detail">
                                <div className="contact-page__detail-icon">📍</div>
                                <div>
                                    <h4>Lokasi Toko</h4>
                                    <p>Pasar Bengkel, Perbaungan<br />Serdang Bedagai, Sumatera Utara</p>
                                </div>
                            </div>

                            <div className="contact-page__detail">
                                <div className="contact-page__detail-icon">📱</div>
                                <div>
                                    <h4>WhatsApp</h4>
                                    <p>
                                        <a href="https://wa.me/6282361119915" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-whatsapp)', fontWeight: 600 }}>
                                            +62 823-6111-9915
                                        </a>
                                    </p>
                                </div>
                            </div>

                            <div className="contact-page__detail">
                                <div className="contact-page__detail-icon">🕐</div>
                                <div>
                                    <h4>Jam Operasional</h4>
                                    <p>Setiap Hari: 07:00 – 22:00 WIB</p>
                                </div>
                            </div>

                            <div className="contact-page__detail">
                                <div className="contact-page__detail-icon">🚚</div>
                                <div>
                                    <h4>Pengiriman</h4>
                                    <p>Melayani pengiriman ke seluruh Indonesia</p>
                                </div>
                            </div>
                        </div>

                        {/* Direct WhatsApp Button */}
                        <a 
                            href="https://wa.me/6282361119915?text=Halo%20Toko%20Dodol%20Anugerah,%20saya%20ingin%20memesan%20dodol%20Pasar%20Bengkel."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-page__wa-direct"
                        >
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                            LANGSUNG CHAT WHATSAPP
                        </a>
                    </div>

                    {/* Form */}
                    <form className="contact-page__form fade-in-right" onSubmit={handleSubmit} id="contact-page-form">
                        <h3 className="contact-page__form-title">Form Pemesanan</h3>
                        {submitted && (
                            <div className="contact-page__success">
                                ✓ Mengalihkan ke WhatsApp... Pesanan Anda siap dikirim!
                            </div>
                        )}
                        <div className="contact-page__form-group">
                            <label htmlFor="cp-name">Nama Lengkap *</label>
                            <input type="text" id="cp-name" name="name" placeholder="Nama lengkap Anda" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="contact-page__form-group">
                            <label htmlFor="cp-phone">Nomor WhatsApp *</label>
                            <input type="tel" id="cp-phone" name="phone" placeholder="+62 xxx xxxx xxxx" value={formData.phone} onChange={handleChange} required />
                        </div>
                        <div className="contact-page__form-row">
                            <div className="contact-page__form-group">
                                <label htmlFor="cp-variant">Varian Dodol *</label>
                                <select id="cp-variant" name="variant" value={formData.variant} onChange={handleChange} required>
                                    <option value="">Pilih varian...</option>
                                    <option value="Dodol Durian">🟡 Dodol Durian (Unggulan)</option>
                                    <option value="Dodol Pandan">🟢 Dodol Pandan</option>
                                    <option value="Dodol Original">🟤 Dodol Original</option>
                                    <option value="Roti Kacang">🥜 Roti Kacang</option>
                                    <option value="Dodol Upik">🎀 Dodol Upik (Gantungan)</option>
                                    <option value="Dodol Kecil">🍬 Dodol Kecil</option>
                                </select>
                            </div>
                            <div className="contact-page__form-group">
                                <label htmlFor="cp-weight">Ukuran</label>
                                <select id="cp-weight" name="weight" value={formData.weight} onChange={handleChange}>
                                    <option value="">Pilih ukuran...</option>
                                    <option value="150 gram">150 gram</option>
                                    <option value="250 gram">250 gram</option>
                                    <option value="500 gram">500 gram</option>
                                    <option value="1 kg">1 kg</option>
                                </select>
                            </div>
                        </div>
                        <div className="contact-page__form-group">
                            <label htmlFor="cp-quantity">Jumlah</label>
                            <input type="number" id="cp-quantity" name="quantity" min="1" placeholder="1" value={formData.quantity} onChange={handleChange} />
                        </div>
                        <div className="contact-page__form-group">
                            <label htmlFor="cp-message">Pesan Tambahan</label>
                            <textarea id="cp-message" name="message" rows="4" placeholder="Alamat pengiriman, catatan khusus, dll..." value={formData.message} onChange={handleChange}></textarea>
                        </div>
                        <button type="submit" className="contact-page__submit" id="contact-page-submit">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                            KIRIM PESANAN VIA WHATSAPP
                        </button>
                    </form>
                </div>
            </section>

            {/* Map */}
            <section className="contact-page__map" ref={(el) => (sectionsRef.current[1] = el)}>
                <div className="contact-page__map-frame">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15931.298282361131!2d98.9839498!3d3.5599818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30313a213e4b3e6d%3A0x6b1edbb2fd33230a!2sPasar%20Bengkel%2C%20Perbaungan%2C%20Serdang%20Bedagai%20Regency%2C%20North%20Sumatra!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Lokasi Toko Dodol Anugerah - Pasar Bengkel"
                    ></iframe>
                </div>
            </section>
        </div>
    );
}

export default ContactPage;
