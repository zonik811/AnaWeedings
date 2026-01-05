import { Metadata } from 'next';
import styles from '../page.module.css';
import detailStyles from '../esencial/page.module.css';
import Link from 'next/link';
import { VideoHero } from '@/components/shared';

export const metadata: Metadata = {
    title: "Paquete Premium | Planificación Completa de Bodas $18M",
    description: "Paquete Premium de wedding planning en Bogotá desde $18.000.000 COP. Planificación 6 meses, diseño visual, selección de proveedores, ensayo de ceremonia.",
    keywords: "planificación de bodas completa, paquete premium boda, wedding planner 6 meses, diseño de bodas, mejor wedding planner Bogotá",
    alternates: {
        canonical: "https://thelane.co/servicios/premium",
    },
};

const packageDetails = {
    name: 'Premium',
    price: '$18.000.000 COP',
    tagline: 'Nuestra opción más popular para bodas inolvidables',
    description: 'El paquete Premium es nuestra opción más solicitada. Ideal para parejas que desean una planificación completa sin el estrés de organizar cada detalle. Nos convertimos en tu aliado durante 6 meses para crear la boda de tus sueños.',
    features: [
        {
            title: 'Planificación Completa',
            description: 'Trabajamos contigo durante 6 meses para planificar cada aspecto de tu boda, desde el concepto hasta la ejecución.',
            icon: '📝'
        },
        {
            title: 'Diseño de Concepto Visual',
            description: 'Creamos un concepto visual único para tu boda: paleta de colores, estilo de decoración y elementos visuales.',
            icon: '🎨'
        },
        {
            title: 'Selección de Proveedores',
            description: 'Te presentamos a los mejores proveedores según tu presupuesto y estilo, y negociamos en tu nombre.',
            icon: '⭐'
        },
        {
            title: 'Ensayo de Ceremonia',
            description: 'Organizamos y dirigimos el ensayo de la ceremonia para que todos sepan qué hacer el gran día.',
            icon: '💒'
        },
        {
            title: 'Asistente Dedicado',
            description: 'Un asistente adicional el día del evento para cubrir todos los detalles simultáneamente.',
            icon: '👥'
        },
        {
            title: '2 Reuniones Presenciales',
            description: 'Reuniones presenciales para revisar avances, tomar decisiones y afinar detalles.',
            icon: '🤝'
        },
    ],
    includes: [
        'Todo lo del paquete Esencial',
        'Planificación de 6 meses',
        'Diseño de concepto visual personalizado',
        'Búsqueda y selección de 5 proveedores',
        'Negociación de contratos',
        'Ensayo de ceremonia',
        '2 asistentes el día del evento',
        '2 reuniones presenciales mensuales',
        'Gestión de invitaciones y RSVPs',
        'Coordinación de transporte',
    ],
    ideal: 'Parejas que quieren disfrutar del proceso de planificación sin el estrés de hacerlo solas.',
};

export default function PremiumPage() {
    return (
        <>
            <VideoHero
                title={packageDetails.name}
                subtitle="Paquete Más Popular"
                description={packageDetails.tagline}
            />

            <section className={`section ${detailStyles.overview}`}>
                <div className="container">
                    <div className={detailStyles.overviewGrid}>
                        <div className={detailStyles.overviewContent}>
                            <span className={detailStyles.price}>{packageDetails.price}</span>
                            <h2 className={detailStyles.overviewTitle}>¿Qué incluye este paquete?</h2>
                            <p className={detailStyles.overviewText}>{packageDetails.description}</p>
                            <Link href="/contacto" className="btn btn-primary">
                                Solicitar Cotización
                            </Link>
                        </div>
                        <div className={detailStyles.includesList}>
                            <h3>Lo que incluye:</h3>
                            <ul>
                                {packageDetails.includes.map((item, index) => (
                                    <li key={index}>
                                        <span className={detailStyles.checkIcon}>✓</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className={`section ${detailStyles.features}`}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Servicios Detallados</span>
                        <h2 className="section-title">Todo lo que hacemos por ti</h2>
                        <div className="gold-line"></div>
                    </div>
                    <div className={detailStyles.featuresGrid}>
                        {packageDetails.features.map((feature, index) => (
                            <div key={index} className={detailStyles.featureCard}>
                                <span className={detailStyles.featureIcon}>{feature.icon}</span>
                                <h3 className={detailStyles.featureTitle}>{feature.title}</h3>
                                <p className={detailStyles.featureDescription}>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={detailStyles.ideal}>
                <div className="container">
                    <h2 className={detailStyles.idealTitle}>¿Es este paquete para ti?</h2>
                    <p className={detailStyles.idealText}>{packageDetails.ideal}</p>
                </div>
            </section>

            <section className={detailStyles.cta}>
                <div className="container">
                    <h2 className={detailStyles.ctaTitle}>¿Listo para dar el siguiente paso?</h2>
                    <p className={detailStyles.ctaText}>
                        Contáctanos para una consulta gratuita y descubre cómo podemos ayudarte.
                    </p>
                    <div className={detailStyles.ctaButtons}>
                        <Link href="/contacto" className="btn btn-primary">
                            Solicitar Información
                        </Link>
                        <Link href="/servicios" className="btn btn-outline-gold">
                            Ver Otros Paquetes
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
