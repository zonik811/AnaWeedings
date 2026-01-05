import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Galería de Bodas y Eventos | Portafolio",
    description: "Explora nuestra galería de bodas y eventos exclusivos en Bogotá. Decoración, ceremonias, recepciones y más. Inspírate para tu gran día.",
    keywords: "galería de bodas, fotos de bodas, portafolio wedding planner, decoración de bodas, eventos elegantes Bogotá",
    alternates: {
        canonical: "https://thelane.co/galeria",
    },
};

export default function GaleriaLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
