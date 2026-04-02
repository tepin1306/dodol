import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer" id="footer">
            <div className="footer__container container">
                <div className="footer__top">
                    <div className="footer__brand">
                        <Link to="/" className="footer__logo">
                            <img src="/logo.png" alt="Dodol Anugerah Logo" className="footer__logo-img" />
                            <div>
                                <span className="footer__logo-name">DODOL ANUGERAH</span>
                                <span className="footer__logo-tagline">Pasar Bengkel • Sejak 1980-an</span>
                            </div>
                        </Link>
                        <p className="footer__desc">
                            Dodol Hias Pasar Bengkel — Toko Dodol Anugerah. Oleh-oleh khas Sumatera Utara 
                            berkualitas premium. Bersertifikat Halal & izin POM.
                        </p>
                        <div className="footer__badges">
                            <span className="footer__badge">✓ Halal</span>
                            <span className="footer__badge">✓ Izin POM</span>
                        </div>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__col-title">Navigasi</h4>
                        <nav className="footer__nav">
                            <Link to="/" className="footer__link">Beranda</Link>
                            <Link to="/produk" className="footer__link">Produk & Harga</Link>
                            <Link to="/tentang-kami" className="footer__link">Tentang Kami</Link>
                            <Link to="/kontak" className="footer__link">Kontak</Link>
                        </nav>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__col-title">Varian</h4>
                        <nav className="footer__nav">
                            <Link to="/varian/durian" className="footer__link">🟡 Dodol Durian</Link>
                            <Link to="/varian/pandan" className="footer__link">🟢 Dodol Pandan</Link>
                            <Link to="/varian/original" className="footer__link">🟤 Dodol Original</Link>
                        </nav>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__col-title">Hubungi Kami</h4>
                        <div className="footer__contact">
                            <p>📍 Pasar Bengkel, Perbaungan<br />Serdang Bedagai, Sumatera Utara</p>
                            <a href="https://wa.me/6282361119915" target="_blank" rel="noopener noreferrer" className="footer__wa-link">
                                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                </svg>
                                +62 823-6111-9915
                            </a>
                        </div>
                        <div className="footer__socials">
                            <a href="https://instagram.com/dodolpasarbengkel" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer__social-link">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                                </svg>
                            </a>
                            <a href="https://facebook.com/dodolpasarbengkel" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer__social-link">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                                    <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>© 2026 Toko Dodol Anugerah — Pasar Bengkel, Perbaungan. Semua hak dilindungi.</p>
                    <p className="footer__credit">Dibuat oleh Mahasiswa IT Del</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
