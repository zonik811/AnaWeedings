import { databases, DATABASE_ID, COLLECTIONS } from './config';
import { Query } from 'appwrite';

export interface Vendor {
    $id: string;
    name: string;
    category: string;
    description: string;
    imageUrl?: string;
    website?: string;
    phone?: string;
    email?: string;
    featured: boolean;
    $createdAt: string;
}

export async function getVendors(category?: string): Promise<Vendor[]> {
    try {
        const queries = [Query.orderAsc('name')];

        if (category && category !== 'all') {
            queries.push(Query.equal('category', category));
        }

        const response = await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.VENDORS,
            queries
        );

        return response.documents as unknown as Vendor[];
    } catch (error) {
        console.error('Error fetching vendors:', error);
        return [];
    }
}

export async function getFeaturedVendors(): Promise<Vendor[]> {
    try {
        const response = await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.VENDORS,
            [
                Query.equal('featured', true),
                Query.limit(6)
            ]
        );

        return response.documents as unknown as Vendor[];
    } catch (error) {
        console.error('Error fetching featured vendors:', error);
        return [];
    }
}
