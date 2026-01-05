import styles from './Hero.module.css';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <video
                className={styles.videoBg}
                autoPlay
                loop
                muted
                playsInline
                poster="/bg-poster.jpg"
            >
                <source src="/bg.mp4" type="video/mp4" />
            </video>
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                <span className={styles.subtitle}>Bienvenidos a</span>
                <h1 className={styles.title}>The Lane</h1>
                <p className={styles.tagline}>Weddings & Events</p>
                <div className={styles.divider}>
                    <span className={styles.ornament}>✦</span>
                </div>
                <p className={styles.description}>
                    Transformamos tus sueños en momentos inolvidables.<br />
                    Cada detalle cuenta, cada momento importa.
                </p>
                <div className={styles.buttons}>
                    <Link href="/galeria" className="btn btn-primary">
                        Ver Galería
                    </Link>
                    <Link href="/contacto" className="btn btn-outline-gold">
                        Contáctanos
                    </Link>
                </div>
            </div>
            <div className={styles.scrollIndicator}>
                <span>Descubre más</span>
                <div className={styles.scrollLine}></div>
            </div>
        </section>
    );
}

