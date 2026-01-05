import { databases, DATABASE_ID, COLLECTIONS } from './config';
import { ID } from 'appwrite';

export interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    eventType: string;
    eventDate?: string;
    message: string;
}

export async function submitContactForm(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
    try {
        await databases.createDocument(
            DATABASE_ID,
            COLLECTIONS.CONTACTS,
            ID.unique(),
            {
                name: data.name,
                email: data.email,
                phone: data.phone,
                eventType: data.eventType,
                eventDate: data.eventDate ? new Date(data.eventDate).toISOString() : null,
                message: data.message,
                status: 'new'
            }
        );

        return { success: true };
    } catch (error) {
        console.error('Error submitting contact form:', error);
        return { success: false, error: 'Error al enviar el mensaje. Por favor intenta de nuevo.' };
    }
}
