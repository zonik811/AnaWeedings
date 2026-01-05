import { Metadata } from 'next';
import styles from '../page.module.css';
import detailStyles from './page.module.css';
import Link from 'next/link';
import { VideoHero } from '@/components/shared';

export const metadata: Metadata = {
    title: "Paquete Esencial | Coordinación de Bodas desde $8M",
    description: "Paquete Esencial de coordinación de bodas en Bogotá desde $8.000.000 COP. Coordinador profesional el día del evento, timeline personalizado, gestión de proveedores.",
    keywords: "coordinación de bodas, paquete económico boda, día de la boda, coordinador de eventos, wedding planner económico Bogotá",
    alternates: {
        canonical: "https://thelane.co/servicios/esencial",
    },
};

const packageDetails = {
    name: 'Esencial',
    price: '$8.000.000 COP',
    tagline: 'Perfecto para bodas íntimas y celebraciones especiales',
    description: 'Nuestro paquete Esencial está diseñado para parejas que ya tienen todo organizado pero necesitan apoyo profesional el día de su evento. Nos encargamos de que cada detalle fluya perfectamente para que tú solo disfrutes.',
    features: [
        {
            title: 'Coordinación del Día',
            description: 'Un coordinador profesional estará presente 8 horas el día de tu evento para asegurar que todo salga perfecto.',
            icon: '📋'
        },
        {
            title: 'Timeline Personalizado',
            description: 'Creamos un cronograma detallado de tu evento, coordinando los tiempos de cada momento especial.',
            icon: '⏰'
        },
        {
            title: 'Gestión de Proveedores',
            description: 'Coordinamos con todos tus proveedores el día del evento para que lleguen a tiempo y cumplan con lo acordado.',
            icon: '🤝'
        },
        {
            title: 'Checklist Completo',
            description: 'Te proporcionamos una lista detallada de todo lo que necesitas tener listo antes del gran día.',
            icon: '✅'
        },
        {
            title: 'Soporte por WhatsApp',
            description: 'Comunicación directa con nuestro equipo durante el mes previo a tu evento.',
            icon: '💬'
        },
    ],
    includes: [
        'Reunión inicial de conocimiento',
        'Visita al venue 1 semana antes',
        'Coordinación el día del evento (8 horas)',
        'Asistente de apoyo',
        'Kit de emergencia para novias',
        'Supervisión del montaje',
    ],
    ideal: 'Parejas que ya tienen todo organizado y solo necesitan coordinación profesional el día del evento.',
};

export default function EsencialPage() {
    return (
        <>
            <VideoHero
                title={packageDetails.name}
                subtitle="Paquete de Servicios"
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
