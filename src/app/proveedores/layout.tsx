import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Proveedores de Bodas | Directorio de Aliados",
    description: "Descubre nuestra red de proveedores de bodas verificados en Bogotá: fotografía, catering, música, decoración, flores y más. Colaboradores de confianza.",
    keywords: "proveedores de bodas Bogotá, directorio de bodas, fotógrafos de bodas, catering matrimonios, floristería bodas Colombia",
    alternates: {
        canonical: "https://thelane.co/proveedores",
    },
};

export default function ProveedoresLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
