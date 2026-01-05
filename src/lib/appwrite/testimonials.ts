import { databases, DATABASE_ID, COLLECTIONS } from './config';
import { Query } from 'appwrite';

export interface Testimonial {
    $id: string;
    clientName: string;
    eventType: string;
    rating: number;
    testimonial: string;
    eventImageUrl?: string;
    eventImageId?: string;
    featured: boolean;
    $createdAt: string;
}

export async function getTestimonials(): Promise<Testimonial[]> {
    try {
        const response = await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.TESTIMONIALS,
            [Query.orderDesc('$createdAt')]
        );

        return response.documents as unknown as Testimonial[];
    } catch (error) {
        console.error('Error fetching testimonials:', error);
        return [];
    }
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
    try {
        const response = await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.TESTIMONIALS,
            [
                Query.equal('featured', true),
                Query.orderDesc('$createdAt'),
                Query.limit(4)
            ]
        );

        return response.documents as unknown as Testimonial[];
    } catch (error) {
        console.error('Error fetching featured testimonials:', error);
        return [];
    }
}
