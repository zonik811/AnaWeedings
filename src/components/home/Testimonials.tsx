'use client';

import { useEffect, useState } from 'react';
import styles from './Testimonials.module.css';
import { getFeaturedTestimonials, Testimonial } from '@/lib/appwrite/testimonials';

// Placeholder testimonials
const placeholderTestimonials: Testimonial[] = [
    {
        $id: '1',
        clientName: 'María & Carlos',
        eventType: 'Boda',
        rating: 5,
        testimonial: 'Nuestra boda fue absolutamente perfecta. Cada detalle fue cuidado con amor y profesionalismo. ¡No podríamos estar más felices!',
        eventImageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/f127af9e-801b-483e-a200-57b03a6a3380/The_Lane_Creative_Agency_Website_Testimonial_Tiles.jpg',
        featured: true,
        $createdAt: '',
    },
    {
        $id: '2',
        clientName: 'Ana García',
        eventType: 'Quinceañera',
        rating: 5,
        testimonial: 'La quinceañera de mi hija superó todas nuestras expectativas. El equipo de The Lane hizo magia.',
        eventImageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/d017ad51-df98-4d38-8d0e-d1c57f6da04d/The_Lane_Creative_Agency_Website_Testimonial_Tiles2.jpg',
        featured: true,
        $createdAt: '',
    },
    {
        $id: '3',
        clientName: 'Roberto Hernández',
        eventType: 'Evento Corporativo',
        rating: 5,
        testimonial: 'Profesionalismo impecable. Nuestro evento de gala fue un éxito total gracias a su dedicación.',
        eventImageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/06a47264-d2ca-4907-af34-12325c595ef4/The_Lane_Creative_Agency_Website_Testimonial_Tiles3.jpg',
        featured: true,
        $createdAt: '',
    },
];

function StarRating({ rating }: { rating: number }) {
    return (
        <div className={styles.stars}>
            {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={star <= rating ? styles.starFilled : styles.starEmpty}>
                    ★
                </span>
            ))}
        </div>
    );
}

export default function Testimonials() {
    const [testimonials, setTestimonials] = useState<Testimonial[]>(placeholderTestimonials);
    const [loading, setLoading] = useState(true);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        async function loadTestimonials() {
            try {
                const data = await getFeaturedTestimonials();
                if (data.length > 0) {
                    setTestimonials(data);
                }
            } catch (error) {
                console.error('Error loading testimonials:', error);
            } finally {
                setLoading(false);
            }
        }
        loadTestimonials();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    return (
        <section className={`section ${styles.testimonials}`}>
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Testimonios</span>
                    <h2 className="section-title">Lo Que Dicen Nuestros Clientes</h2>
                    <div className="gold-line"></div>
                </div>

                <div className={styles.carousel}>
                    <div className={styles.carouselInner}>
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={testimonial.$id}
                                className={`${styles.slide} ${index === activeIndex ? styles.active : ''}`}
                            >
                                <div className={styles.quoteIcon}>"</div>
                                <p className={styles.quote}>{testimonial.testimonial}</p>
                                <StarRating rating={testimonial.rating} />
                                <div className={styles.author}>
                                    <span className={styles.authorName}>{testimonial.clientName}</span>
                                    <span className={styles.eventType}>{testimonial.eventType}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.dots}>
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                className={`${styles.dot} ${index === activeIndex ? styles.activeDot : ''}`}
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Ver testimonio ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
