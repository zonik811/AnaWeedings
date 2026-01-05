import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Contacto | Cotiza tu Boda Gratis",
    description: "Contáctanos para cotizar tu boda o evento en Bogotá. Respondemos en 24 horas. WhatsApp, email, formulario. ¡Haz tu sueño realidad con The Lane!",
    keywords: "cotización boda, contacto wedding planner, presupuesto boda Bogotá, consulta gratuita, contactar organizador de bodas",
    alternates: {
        canonical: "https://thelane.co/contacto",
    },
};

export default function ContactoLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
