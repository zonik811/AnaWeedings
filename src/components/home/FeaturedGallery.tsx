'use client';

import { useEffect, useState } from 'react';
import styles from './FeaturedGallery.module.css';
import Link from 'next/link';
import { getFeaturedImages, GalleryImage } from '@/lib/appwrite/gallery';

// Placeholder images for when Appwrite has no data
const placeholderImages: GalleryImage[] = [
    { $id: '1', title: 'Boda Elegante', description: 'Ceremonia en jardín', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/700ee89e-e166-4f50-82e1-6926185508d9/The+Lane+Lunar+Mare+Bridal+Editorial20.jpeg', imageId: '', category: 'bodas', featured: true, order: 1, $createdAt: '' },
    { $id: '2', title: 'Decoración Floral', description: 'Arreglos exclusivos', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/50f58b24-5feb-46cb-9f24-d8b93f14b493/wildflower-aisle.jpg', imageId: '', category: 'decoracion', featured: true, order: 2, $createdAt: '' },
    { $id: '3', title: 'Recepción', description: 'Espacios únicos', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/babdc8b7-c2b8-4b6a-a10d-a03e6c313c7c/ANightofRevelry_CastellodiCelsa_0015+copy.jpg', imageId: '', category: 'recepciones', featured: true, order: 3, $createdAt: '' },
    { $id: '4', title: 'Mesa de Postres', description: 'Dulces momentos', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/dcba35b3-a01b-4c19-993a-06232c075490/Royal-mansour-marrakech.jpg', imageId: '', category: 'catering', featured: true, order: 4, $createdAt: '' },
    { $id: '5', title: 'Iluminación', description: 'Ambientes mágicos', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/117cb646-6d96-41a1-ae91-f2798c480a16/ANightofRevelry_CastellodiCelsa_0050.jpg', imageId: '', category: 'decoracion', featured: true, order: 5, $createdAt: '' },
    { $id: '6', title: 'Flores', description: 'Diseños únicos', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/c0683fc1-e42a-4b37-9b91-c1b9f18c57b6/The+Lane+Editorial+2023-070.jpg', imageId: '', category: 'decoracion', featured: true, order: 6, $createdAt: '' },
];

export default function FeaturedGallery() {
    const [images, setImages] = useState<GalleryImage[]>(placeholderImages);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadImages() {
            try {
                const data = await getFeaturedImages();
                if (data.length > 0) {
                    setImages(data);
                }
            } catch (error) {
                console.error('Error loading gallery:', error);
            } finally {
                setLoading(false);
            }
        }
        loadImages();
    }, []);

    return (
        <section className={`section ${styles.gallery}`}>
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Nuestro Trabajo</span>
                    <h2 className="section-title">Galería</h2>
                    <div className="gold-line"></div>
                    <p className="section-description">
                        Cada evento es una historia única. Descubre algunos de nuestros momentos favoritos.
                    </p>
                </div>

                <div className={styles.grid}>
                    {images.slice(0, 6).map((image, index) => (
                        <div
                            key={image.$id}
                            className={`${styles.item} ${index === 0 ? styles.large : ''}`}
                        >
                            <div className={styles.imageWrapper}>
                                {image.imageUrl ? (
                                    <img
                                        src={image.imageUrl}
                                        alt={image.title}
                                        className={styles.image}
                                    />
                                ) : (
                                    <div className={styles.placeholder}>
                                        <span className={styles.placeholderIcon}>📷</span>
                                    </div>
                                )}
                                <div className={styles.overlay}>
                                    <h3 className={styles.itemTitle}>{image.title}</h3>
                                    <p className={styles.itemCategory}>{image.category}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.cta}>
                    <Link href="/galeria" className="btn btn-secondary">
                        Ver Galería Completa
                    </Link>
                </div>
            </div>
        </section>
    );
}
