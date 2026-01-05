'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.css';
import { getVendors, Vendor } from '@/lib/appwrite/vendors';
import { VideoHero } from '@/components/shared';

const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'florista', label: 'Floristas' },
    { id: 'fotografo', label: 'Fotografía' },
    { id: 'catering', label: 'Catering' },
    { id: 'musica', label: 'Música' },
    { id: 'decoracion', label: 'Decoración' },
];

// Placeholder vendors
const placeholderVendors: Vendor[] = [
    { $id: '1', name: 'Flores del Valle', category: 'florista', description: 'Arreglos florales exclusivos para bodas y eventos', featured: true, $createdAt: '' },
    { $id: '2', name: 'Studio Moments', category: 'fotografo', description: 'Fotografía y video de alta calidad', featured: true, $createdAt: '' },
    { $id: '3', name: 'Delicias Gourmet', category: 'catering', description: 'Menús personalizados para todo tipo de eventos', featured: false, $createdAt: '' },
    { $id: '4', name: 'Melodías Live', category: 'musica', description: 'Banda y DJ para bodas y celebraciones', featured: true, $createdAt: '' },
    { $id: '5', name: 'Espacios Mágicos', category: 'decoracion', description: 'Diseño y montaje de eventos', featured: false, $createdAt: '' },
    { $id: '6', name: 'Dulce Tentación', category: 'catering', description: 'Pasteles y mesas de postres artesanales', featured: true, $createdAt: '' },
];

export default function ProveedoresPage() {
    const [vendors, setVendors] = useState<Vendor[]>(placeholderVendors);
    const [filteredVendors, setFilteredVendors] = useState<Vendor[]>(placeholderVendors);
    const [activeCategory, setActiveCategory] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadVendors() {
            try {
                const data = await getVendors();
                if (data.length > 0) {
                    setVendors(data);
                    setFilteredVendors(data);
                }
            } catch (error) {
                console.error('Error loading vendors:', error);
            } finally {
                setLoading(false);
            }
        }
        loadVendors();
    }, []);

    useEffect(() => {
        if (activeCategory === 'all') {
            setFilteredVendors(vendors);
        } else {
            setFilteredVendors(vendors.filter(v => v.category === activeCategory));
        }
    }, [activeCategory, vendors]);

    return (
        <>
            <VideoHero
                title="Proveedores"
                subtitle="Nuestros Aliados"
                description="Trabajamos con los mejores profesionales para hacer tu evento perfecto."
            />

            <section className={`section ${styles.vendors}`}>
                <div className="container">
                    <div className={styles.filters}>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.active : ''}`}
                                onClick={() => setActiveCategory(cat.id)}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    <div className={styles.grid}>
                        {filteredVendors.map((vendor) => (
                            <div key={vendor.$id} className={styles.card}>
                                <div className={styles.cardImage}>
                                    <div className={styles.imagePlaceholder}>
                                        {vendor.category === 'florista' && '💐'}
                                        {vendor.category === 'fotografo' && '📸'}
                                        {vendor.category === 'catering' && '🍽️'}
                                        {vendor.category === 'musica' && '🎵'}
                                        {vendor.category === 'decoracion' && '✨'}
                                    </div>
                                    {vendor.featured && <span className={styles.badge}>Destacado</span>}
                                </div>
                                <div className={styles.cardContent}>
                                    <span className={styles.category}>{vendor.category}</span>
                                    <h3 className={styles.cardTitle}>{vendor.name}</h3>
                                    <p className={styles.cardDescription}>{vendor.description}</p>
                                    <div className={styles.cardActions}>
                                        {vendor.website && (
                                            <a href={vendor.website} target="_blank" rel="noopener noreferrer" className={styles.link}>
                                                Sitio Web
                                            </a>
                                        )}
                                        {vendor.phone && (
                                            <a href={`tel:${vendor.phone}`} className={styles.link}>
                                                Llamar
                                            </a>
                                        )}
                                        {vendor.email && (
                                            <a href={`mailto:${vendor.email}`} className={styles.link}>
                                                Email
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredVendors.length === 0 && (
                        <div className={styles.empty}>
                            <p>No hay proveedores en esta categoría.</p>
                        </div>
                    )}
                </div>
            </section>

            <section className={styles.cta}>
                <div className="container">
                    <h2 className={styles.ctaTitle}>¿Eres un proveedor?</h2>
                    <p className={styles.ctaText}>
                        Si ofreces servicios para eventos y te gustaría formar parte de nuestra red de aliados, contáctanos.
                    </p>
                    <a href="/contacto" className="btn btn-primary">
                        Únete a Nosotros
                    </a>
                </div>
            </section>
        </>
    );
}
