import { databases, DATABASE_ID, COLLECTIONS } from './config';
import { Query, ID } from 'appwrite';

export interface GalleryImage {
    $id: string;
    title: string;
    description: string;
    imageUrl: string;
    imageId: string;
    category: string;
    featured: boolean;
    order: number;
    $createdAt: string;
}

export async function getGalleryImages(category?: string): Promise<GalleryImage[]> {
    try {
        const queries = [Query.orderAsc('order')];

        if (category && category !== 'all') {
            queries.push(Query.equal('category', category));
        }

        const response = await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.GALLERY,
            queries
        );

        return response.documents as unknown as GalleryImage[];
    } catch (error) {
        console.error('Error fetching gallery images:', error);
        return [];
    }
}

export async function getFeaturedImages(): Promise<GalleryImage[]> {
    try {
        const response = await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.GALLERY,
            [
                Query.equal('featured', true),
                Query.orderAsc('order'),
                Query.limit(6)
            ]
        );

        return response.documents as unknown as GalleryImage[];
    } catch (error) {
        console.error('Error fetching featured images:', error);
        return [];
    }
}
