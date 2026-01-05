import styles from './Services.module.css';
import Link from 'next/link';

const services = [
    {
        id: 1,
        icon: '💍',
        title: 'Bodas',
        description: 'Desde íntimas ceremonias hasta grandes celebraciones. Nos encargamos de cada detalle para que tu día sea perfecto.',
    },
    {
        id: 2,
        icon: '🏢',
        title: 'Eventos Corporativos',
        description: 'Conferencias, lanzamientos y galas empresariales. Profesionalismo y elegancia en cada evento.',
    },
    {
        id: 3,
        icon: '👑',
        title: 'Quinceañeras',
        description: 'Celebra esta etapa especial con un evento que refleje la personalidad única de la quinceañera.',
    },
    {
        id: 4,
        icon: '✨',
        title: 'Eventos Especiales',
        description: 'Aniversarios, baby showers, despedidas y cualquier ocasión que merezca una celebración memorable.',
    },
];

export default function Services() {
    return (
        <section className={`section ${styles.services}`}>
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Lo Que Hacemos</span>
                    <h2 className="section-title">Nuestros Servicios</h2>
                    <div className="gold-line"></div>
                    <p className="section-description">
                        Cada evento es único y merece una atención personalizada.
                        Descubre cómo podemos hacer realidad tu visión.
                    </p>
                </div>

                <div className={styles.grid}>
                    {services.map((service) => (
                        <div key={service.id} className={styles.card}>
                            <span className={styles.icon}>{service.icon}</span>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDescription}>{service.description}</p>
                        </div>
                    ))}
                </div>

                <div className={styles.cta}>
                    <Link href="/servicios" className="btn btn-primary">
                        Ver Todos los Servicios
                    </Link>
                </div>
            </div>
        </section>
    );
}
