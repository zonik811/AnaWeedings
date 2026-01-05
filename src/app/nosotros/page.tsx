import { Metadata } from 'next';
import styles from './page.module.css';
import Link from 'next/link';
import { VideoHero } from '@/components/shared';

export const metadata: Metadata = {
    title: "Sobre Nosotros | +10 Años de Experiencia en Bodas",
    description: "Conoce a The Lane: el equipo de wedding planners con más de 10 años de experiencia en Bogotá. 500+ eventos realizados, 98% de satisfacción. Tu boda perfecta.",
    keywords: "equipo wedding planner, sobre nosotros, experiencia en bodas, organizadores de eventos Bogotá, historia The Lane",
    alternates: {
        canonical: "https://thelane.co/nosotros",
    },
};

const stats = [
    { number: '10+', label: 'Años de Experiencia' },
    { number: '500+', label: 'Eventos Realizados' },
    { number: '98%', label: 'Clientes Satisfechos' },
    { number: '50+', label: 'Proveedores Aliados' },
];

const values = [
    {
        icon: '✨',
        title: 'Excelencia',
        description: 'Nos esforzamos por superar las expectativas en cada detalle.',
    },
    {
        icon: '💝',
        title: 'Pasión',
        description: 'Amamos lo que hacemos y eso se refleja en nuestro trabajo.',
    },
    {
        icon: '🤝',
        title: 'Compromiso',
        description: 'Tu visión es nuestra misión. Estamos contigo en cada paso.',
    },
    {
        icon: '🎨',
        title: 'Creatividad',
        description: 'Cada evento es único, diseñado especialmente para ti.',
    },
];

export default function NosotrosPage() {
    return (
        <>
            <VideoHero
                title="Nosotros"
                subtitle="Nuestra Historia"
            />

            {/* Story Section */}
            <section className={`section ${styles.story}`}>
                <div className="container">
                    <div className={styles.storyGrid}>
                        <div className={styles.storyImage}>
                            <div className={styles.imagePlaceholder}>
                                <span>📸</span>
                                <p>Nuestro Equipo</p>
                            </div>
                        </div>
                        <div className={styles.storyContent}>
                            <span className={styles.storySubtitle}>Quiénes Somos</span>
                            <h2 className={styles.storyTitle}>Creando Momentos Inolvidables</h2>
                            <p className={styles.storyText}>
                                The Lane nació de la pasión por crear experiencias extraordinarias.
                                Fundada en 2014, nuestra misión siempre ha sido transformar los sueños
                                de nuestros clientes en celebraciones memorables.
                            </p>
                            <p className={styles.storyText}>
                                Con más de una década de experiencia, hemos tenido el privilegio de
                                ser parte de cientos de historias de amor y celebraciones especiales.
                                Cada evento que organizamos lleva nuestra firma: atención al detalle,
                                creatividad sin límites y un compromiso inquebrantable con la excelencia.
                            </p>
                            <p className={styles.storyText}>
                                Nuestro equipo está formado por profesionales apasionados que entienden
                                que cada boda y cada evento es único. Trabajamos codo a codo contigo
                                para asegurarnos de que tu celebración sea exactamente como la imaginaste.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className={styles.stats}>
                <div className="container">
                    <div className={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <div key={index} className={styles.statItem}>
                                <span className={styles.statNumber}>{stat.number}</span>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className={`section ${styles.values}`}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Lo Que Nos Define</span>
                        <h2 className="section-title">Nuestros Valores</h2>
                        <div className="gold-line"></div>
                    </div>

                    <div className={styles.valuesGrid}>
                        {values.map((value, index) => (
                            <div key={index} className={styles.valueCard}>
                                <span className={styles.valueIcon}>{value.icon}</span>
                                <h3 className={styles.valueTitle}>{value.title}</h3>
                                <p className={styles.valueDescription}>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <div className="container">
                    <h2 className={styles.ctaTitle}>¿Listo para crear tu momento perfecto?</h2>
                    <p className={styles.ctaText}>
                        Nos encantaría conocer tu historia y ser parte de tu celebración.
                    </p>
                    <Link href="/contacto" className="btn btn-primary">
                        Hablemos
                    </Link>
                </div>
            </section>
        </>
    );
}
