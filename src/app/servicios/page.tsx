import { Metadata } from 'next';
import styles from './page.module.css';
import Link from 'next/link';
import { VideoHero } from '@/components/shared';

export const metadata: Metadata = {
    title: "Servicios de Wedding Planning | Paquetes y Precios",
    description: "Descubre nuestros paquetes de wedding planning: Esencial ($8M), Premium ($18M) y Luxury ($35M). Coordinación de bodas y eventos en Bogotá con servicio personalizado.",
    keywords: "paquetes de boda Bogotá, precios wedding planner, servicios de boda, coordinación de eventos, planificación de bodas Colombia, cotización boda",
    alternates: {
        canonical: "https://thelane.co/servicios",
    },
};

const packages = [
    {
        id: 1,
        name: 'Esencial',
        slug: 'esencial',
        price: 'Desde $8.000.000 COP',
        description: 'Perfecto para bodas íntimas',
        features: [
            'Coordinación del día del evento',
            'Timeline personalizado',
            'Gestión de proveedores',
            'Checklist completo',
            'Soporte por WhatsApp',
        ],
        highlighted: false,
    },
    {
        id: 2,
        name: 'Premium',
        slug: 'premium',
        price: 'Desde $18.000.000 COP',
        description: 'Nuestra opción más popular',
        features: [
            'Todo lo de Esencial',
            'Planificación completa (6 meses)',
            'Diseño de concepto visual',
            'Selección de proveedores',
            'Ensayo de ceremonia',
            'Asistente el día del evento',
            '2 reuniones presenciales',
        ],
        highlighted: true,
    },
    {
        id: 3,
        name: 'Luxury',
        slug: 'luxury',
        price: 'Desde $35.000.000 COP',
        description: 'La experiencia completa',
        features: [
            'Todo lo de Premium',
            'Planificación desde 12 meses',
            'Diseño personalizado completo',
            'Destination wedding coordination',
            'Gestión de invitados VIP',
            'Wedding weekend planning',
            'Equipo dedicado de 3 personas',
            'Reuniones ilimitadas',
        ],
        highlighted: false,
    },
];

const additionalServices = [
    { icon: '💐', title: 'Diseño Floral', desc: 'Arreglos y decoración' },
    { icon: '📸', title: 'Fotografía & Video', desc: 'Captura de momentos' },
    { icon: '🎵', title: 'Entretenimiento', desc: 'DJ, banda en vivo' },
    { icon: '🍰', title: 'Catering & Pasteles', desc: 'Menús personalizados' },
    { icon: '✉️', title: 'Papelería', desc: 'Invitaciones y más' },
    { icon: '🚗', title: 'Transporte', desc: 'Logística de invitados' },
];

export default function ServiciosPage() {
    return (
        <>
            <VideoHero
                title="Nuestros Servicios"
                subtitle="Lo Que Ofrecemos"
                description="Paquetes diseñados para hacer realidad la boda de tus sueños."
            />

            <section className={`section ${styles.packages}`}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Paquetes</span>
                        <h2 className="section-title">Elige Tu Plan</h2>
                        <div className="gold-line"></div>
                    </div>

                    <div className={styles.packagesGrid}>
                        {packages.map((pkg) => (
                            <div
                                key={pkg.id}
                                className={`${styles.packageCard} ${pkg.highlighted ? styles.highlighted : ''}`}
                            >
                                {pkg.highlighted && <span className={styles.badge}>Más Popular</span>}
                                <h3 className={styles.packageName}>{pkg.name}</h3>
                                <p className={styles.packagePrice}>{pkg.price}</p>
                                <p className={styles.packageDesc}>{pkg.description}</p>
                                <ul className={styles.featureList}>
                                    {pkg.features.map((feature, index) => (
                                        <li key={index} className={styles.feature}>
                                            <span className={styles.checkmark}>✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <div className={styles.cardButtons}>
                                    <Link
                                        href={`/servicios/${pkg.slug}`}
                                        className={`btn ${pkg.highlighted ? 'btn-primary' : 'btn-secondary'}`}
                                    >
                                        Ver Detalles
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`section ${styles.additional}`}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Servicios Adicionales</span>
                        <h2 className="section-title">Complementa Tu Evento</h2>
                        <div className="gold-line"></div>
                        <p className="section-description">
                            Trabajamos con los mejores proveedores para ofrecerte servicios adicionales de primera calidad.
                        </p>
                    </div>

                    <div className={styles.servicesGrid}>
                        {additionalServices.map((service, index) => (
                            <div key={index} className={styles.serviceCard}>
                                <span className={styles.serviceIcon}>{service.icon}</span>
                                <h4 className={styles.serviceTitle}>{service.title}</h4>
                                <p className={styles.serviceDesc}>{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.cta}>
                <div className="container">
                    <h2 className={styles.ctaTitle}>¿No encuentras lo que buscas?</h2>
                    <p className={styles.ctaText}>
                        Creamos paquetes personalizados para adaptarnos a tus necesidades específicas.
                    </p>
                    <Link href="/contacto" className="btn btn-white">
                        Contáctanos
                    </Link>
                </div>
            </section>
        </>
    );
}
