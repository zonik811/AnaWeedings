import { Client, Databases, Account } from 'appwrite';

// Client-side Appwrite configuration
const client = new Client();

client
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
    .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!);

export const databases = new Databases(client);
export const account = new Account(client);

export const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
export const COLLECTIONS = {
    CONTACTS: process.env.NEXT_PUBLIC_APPWRITE_CONTACTS_COLLECTION_ID!,
    GALLERY: process.env.NEXT_PUBLIC_APPWRITE_GALLERY_COLLECTION_ID!,
    TESTIMONIALS: process.env.NEXT_PUBLIC_APPWRITE_TESTIMONIALS_COLLECTION_ID!,
    VENDORS: process.env.NEXT_PUBLIC_APPWRITE_VENDORS_COLLECTION_ID!,
};

export { client };
