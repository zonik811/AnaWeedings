import styles from './CallToAction.module.css';
import Link from 'next/link';

export default function CallToAction() {
    return (
        <section className={styles.cta}>
            <div className={styles.overlay}></div>
            <div className={`container ${styles.content}`}>
                <span className={styles.subtitle}>¿Listo para empezar?</span>
                <h2 className={styles.title}>Hagamos Realidad Tu Evento Soñado</h2>
                <p className={styles.description}>
                    Cuéntanos tu visión y juntos crearemos una experiencia inolvidable.
                    Cada detalle será cuidado con pasión y dedicación.
                </p>
                <div className={styles.buttons}>
                    <Link href="/contacto" className="btn btn-white">
                        Solicitar Consulta
                    </Link>
                    <Link href="/servicios" className="btn btn-outline-gold">
                        Ver Servicios
                    </Link>
                </div>
            </div>
        </section>
    );
}
