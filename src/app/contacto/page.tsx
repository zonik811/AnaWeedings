'use client';

import { useState } from 'react';
import styles from './page.module.css';
import { submitContactForm, ContactFormData } from '@/lib/appwrite/contacts';
import { VideoHero } from '@/components/shared';

const eventTypes = [
    { value: 'boda', label: 'Boda' },
    { value: 'corporativo', label: 'Evento Corporativo' },
    { value: 'quinceanera', label: 'Quinceañera' },
    { value: 'aniversario', label: 'Aniversario' },
    { value: 'otro', label: 'Otro' },
];

export default function ContactoPage() {
    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        email: '',
        phone: '',
        eventType: 'boda',
        eventDate: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        const result = await submitContactForm(formData);

        if (result.success) {
            setSubmitStatus('success');
            setFormData({
                name: '',
                email: '',
                phone: '',
                eventType: 'boda',
                eventDate: '',
                message: '',
            });
        } else {
            setSubmitStatus('error');
        }

        setIsSubmitting(false);
    };

    return (
        <>
            <VideoHero
                title="Contacto"
                subtitle="Hablemos"
                description="Cuéntanos sobre tu evento soñado. Estamos aquí para hacer realidad tu visión."
            />

            <section className={`section ${styles.contact}`}>
                <div className="container">
                    <div className={styles.grid}>
                        {/* Contact Form */}
                        <div className={styles.formSection}>
                            <h2 className={styles.formTitle}>Envíanos un Mensaje</h2>
                            <p className={styles.formSubtitle}>
                                Completa el formulario y nos pondremos en contacto contigo en menos de 24 horas.
                            </p>

                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label htmlFor="name" className="form-label">Nombre Completo *</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            className="form-input"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email" className="form-label">Email *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            className="form-input"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label htmlFor="phone" className="form-label">Teléfono *</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            className="form-input"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="eventType" className="form-label">Tipo de Evento *</label>
                                        <select
                                            id="eventType"
                                            name="eventType"
                                            className="form-select"
                                            value={formData.eventType}
                                            onChange={handleChange}
                                            required
                                        >
                                            {eventTypes.map(type => (
                                                <option key={type.value} value={type.value}>
                                                    {type.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="eventDate" className="form-label">Fecha Tentativa del Evento</label>
                                    <input
                                        type="date"
                                        id="eventDate"
                                        name="eventDate"
                                        className="form-input"
                                        value={formData.eventDate}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message" className="form-label">Cuéntanos sobre tu evento *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        className="form-textarea"
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Describe tu visión, número de invitados, ubicación deseada..."
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className={`btn btn-primary ${styles.submitBtn}`}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                                </button>

                                {submitStatus === 'success' && (
                                    <div className={styles.successMessage}>
                                        ✓ ¡Mensaje enviado con éxito! Te contactaremos pronto.
                                    </div>
                                )}

                                {submitStatus === 'error' && (
                                    <div className={styles.errorMessage}>
                                        ✗ Error al enviar el mensaje. Por favor intenta de nuevo.
                                    </div>
                                )}
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className={styles.infoSection}>
                            <div className={styles.infoCard}>
                                <h3 className={styles.infoTitle}>Información de Contacto</h3>

                                <div className={styles.infoItem}>
                                    <span className={styles.infoIcon}>📍</span>
                                    <div>
                                        <strong>Ubicación</strong>
                                        <p>Bogotá, Colombia</p>
                                    </div>
                                </div>

                                <div className={styles.infoItem}>
                                    <span className={styles.infoIcon}>📞</span>
                                    <div>
                                        <strong>Teléfono</strong>
                                        <p>+57 (601) 123-4567</p>
                                    </div>
                                </div>

                                <div className={styles.infoItem}>
                                    <span className={styles.infoIcon}>💬</span>
                                    <div>
                                        <strong>WhatsApp</strong>
                                        <p>+57 300 123 4567</p>
                                    </div>
                                </div>

                                <div className={styles.infoItem}>
                                    <span className={styles.infoIcon}>✉️</span>
                                    <div>
                                        <strong>Email</strong>
                                        <p>info@thelane.co</p>
                                    </div>
                                </div>

                                <div className={styles.infoItem}>
                                    <span className={styles.infoIcon}>🕐</span>
                                    <div>
                                        <strong>Horario</strong>
                                        <p>Lun - Vie: 9:00 AM - 6:00 PM</p>
                                        <p>Sáb: 10:00 AM - 2:00 PM</p>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.socialCard}>
                                <h3 className={styles.infoTitle}>Síguenos</h3>
                                <div className={styles.socialLinks}>
                                    <a href="#" className={styles.socialLink}>Instagram</a>
                                    <a href="#" className={styles.socialLink}>Facebook</a>
                                    <a href="#" className={styles.socialLink}>Pinterest</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
