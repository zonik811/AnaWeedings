import { Metadata } from 'next';
import styles from '../page.module.css';
import detailStyles from '../esencial/page.module.css';
import Link from 'next/link';
import { VideoHero } from '@/components/shared';

export const metadata: Metadata = {
    title: "Paquete Luxury | Bodas de Ensueño desde $35M",
    description: "Paquete Luxury de wedding planning exclusivo en Bogotá desde $35.000.000 COP. Planificación 12 meses, destination wedding, wedding weekend, equipo dedicado.",
    keywords: "bodas de lujo Bogotá, destination wedding Colombia, wedding planner exclusivo, bodas premium, bodas destino, paquete luxury boda",
    alternates: {
        canonical: "https://thelane.co/servicios/luxury",
    },
};

const packageDetails = {
    name: 'Luxury',
    price: '$35.000.000 COP',
    tagline: 'La experiencia completa para bodas extraordinarias',
    description: 'El paquete Luxury es nuestra experiencia más exclusiva. Diseñado para parejas que buscan una boda sin precedentes, donde cada detalle es cuidado con dedicación absoluta. Con 12 meses de planificación y un equipo dedicado, transformamos tu visión en una celebración legendaria.',
    features: [
        {
            title: 'Planificación 12 Meses',
            description: 'Un año completo de planificación para asegurar que cada detalle sea perfecto y cada proveedor sea el mejor.',
            icon: '📅'
        },
        {
            title: 'Diseño Personalizado',
            description: 'Creación de un concepto visual completamente único: desde invitaciones hasta la decoración final.',
            icon: '✨'
        },
        {
            title: 'Destination Wedding',
            description: 'Coordinamos bodas destino a nivel nacional e internacional. Nos encargamos de toda la logística.',
            icon: '✈️'
        },
        {
            title: 'Gestión VIP',
            description: 'Atención especial para invitados VIP: hospedaje, transporte y experiencias exclusivas.',
            icon: '👑'
        },
        {
            title: 'Wedding Weekend',
            description: 'Planificamos eventos complementarios: cena de ensayo, brunch post-boda, actividades para invitados.',
            icon: '🎉'
        },
        {
            title: 'Equipo de 3 Personas',
            description: 'Un equipo dedicado de 3 profesionales el día de tu evento para una cobertura total.',
            icon: '👥'
        },
    ],
    includes: [
        'Todo lo del paquete Premium',
        'Planificación desde 12 meses',
        'Diseño de concepto visual completo',
        'Búsqueda de proveedores ilimitada',
        'Coordinación de destination wedding',
        'Gestión de invitados VIP',
        'Planificación de wedding weekend',
        'Equipo de 3 personas el día del evento',
        'Reuniones presenciales ilimitadas',
        'Concierge 24/7 la semana del evento',
        'Diseño de papelería personalizada',
        'Gestión de regalos y agradecimientos',
    ],
    ideal: 'Parejas que buscan una experiencia de planificación exclusiva sin límites, con atención personalizada en cada detalle.',
};

export default function LuxuryPage() {
    return (
        <>
            <VideoHero
                title={packageDetails.name}
                subtitle="Experiencia Exclusiva"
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
