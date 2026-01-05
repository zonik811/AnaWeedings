'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.css';
import { getGalleryImages, GalleryImage } from '@/lib/appwrite/gallery';
import { VideoHero } from '@/components/shared';

const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'bodas', label: 'Bodas' },
    { id: 'decoracion', label: 'Decoración' },
    { id: 'recepciones', label: 'Recepciones' },
    { id: 'catering', label: 'Catering' },
];

// Placeholder images
const placeholderImages: GalleryImage[] = [
    { $id: '1', title: 'Ceremonia al Atardecer', description: 'Boda íntima en jardín', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/700ee89e-e166-4f50-82e1-6926185508d9/The+Lane+Lunar+Mare+Bridal+Editorial20.jpeg', imageId: '', category: 'bodas', featured: true, order: 1, $createdAt: '' },
    { $id: '2', title: 'Mesa Principal', description: 'Decoración floral elegante', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/50f58b24-5feb-46cb-9f24-d8b93f14b493/wildflower-aisle.jpg', imageId: '', category: 'decoracion', featured: false, order: 2, $createdAt: '' },
    { $id: '3', title: 'Salón de Recepción', description: 'Iluminación ambiental', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/babdc8b7-c2b8-4b6a-a10d-a03e6c313c7c/ANightofRevelry_CastellodiCelsa_0015+copy.jpg', imageId: '', category: 'recepciones', featured: true, order: 3, $createdAt: '' },
    { $id: '4', title: 'Mesa de Postres', description: 'Diseño personalizado', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/dcba35b3-a01b-4c19-993a-06232c075490/Royal-mansour-marrakech.jpg', imageId: '', category: 'catering', featured: false, order: 4, $createdAt: '' },
    { $id: '5', title: 'Arco de Flores', description: 'Rosas y peonías', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/117cb646-6d96-41a1-ae91-f2798c480a16/ANightofRevelry_CastellodiCelsa_0050.jpg', imageId: '', category: 'decoracion', featured: true, order: 5, $createdAt: '' },
    { $id: '6', title: 'Primer Baile', description: 'Momento romántico', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/21e3b0e2-35ac-4351-9301-5dc9d9869f8d/The+Lane+Lunar+Mare+Bridal+Editorial20.jpg', imageId: '', category: 'bodas', featured: false, order: 6, $createdAt: '' },
    { $id: '7', title: 'Centro de Mesa', description: 'Detalles florales', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/c0683fc1-e42a-4b37-9b91-c1b9f18c57b6/The+Lane+Editorial+2023-070.jpg', imageId: '', category: 'decoracion', featured: false, order: 7, $createdAt: '' },
    { $id: '8', title: 'Pastel de Bodas', description: 'Diseño artístico', imageUrl: 'https://images.squarespace-cdn.com/content/v1/66d147390955270ac50e16ae/501593ea-77bd-489a-b8e2-bf983f881787/The+Lane+Editorial+2023-061.jpg', imageId: '', category: 'catering', featured: true, order: 8, $createdAt: '' },
];

export default function GaleriaPage() {
    const [images, setImages] = useState<GalleryImage[]>(placeholderImages);
    const [filteredImages, setFilteredImages] = useState<GalleryImage[]>(placeholderImages);
    const [activeCategory, setActiveCategory] = useState('all');
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

    useEffect(() => {
        async function loadImages() {
            try {
                const data = await getGalleryImages();
                if (data.length > 0) {
                    setImages(data);
                    setFilteredImages(data);
                }
            } catch (error) {
                console.error('Error loading gallery:', error);
            } finally {
                setLoading(false);
            }
        }
        loadImages();
    }, []);

    useEffect(() => {
        if (activeCategory === 'all') {
            setFilteredImages(images);
        } else {
            setFilteredImages(images.filter(img => img.category === activeCategory));
        }
    }, [activeCategory, images]);

    return (
        <>
            <VideoHero
                title="Galería"
                subtitle="Nuestro Portafolio"
                description="Explora nuestros eventos y descubre la magia detrás de cada celebración."
            />

            <section className={`section ${styles.gallery}`}>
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
                        {filteredImages.map((image) => (
                            <div
                                key={image.$id}
                                className={styles.item}
                                onClick={() => setSelectedImage(image)}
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
                                        <p className={styles.itemDescription}>{image.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className={styles.lightbox} onClick={() => setSelectedImage(null)}>
                    <button className={styles.closeBtn} aria-label="Cerrar">×</button>
                    <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
                        {selectedImage.imageUrl ? (
                            <img
                                src={selectedImage.imageUrl}
                                alt={selectedImage.title}
                                className={styles.lightboxImage}
                            />
                        ) : (
                            <div className={styles.lightboxPlaceholder}>
                                <span>📷</span>
                                <p>Imagen no disponible</p>
                            </div>
                        )}
                        <div className={styles.lightboxInfo}>
                            <h3>{selectedImage.title}</h3>
                            <p>{selectedImage.description}</p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
