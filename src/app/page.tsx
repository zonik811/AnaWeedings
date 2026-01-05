import { Metadata } from 'next';
import { Hero, Services, FeaturedGallery, Testimonials, CallToAction } from '@/components/home';

export const metadata: Metadata = {
  title: "Wedding Planner en Bogotá | Bodas y Eventos Exclusivos",
  description: "The Lane es el wedding planner líder en Bogotá. Organizamos bodas de ensueño, eventos corporativos y celebraciones únicas. Cotización gratis. ¡Haz tu boda perfecta!",
  keywords: "wedding planner Bogotá, bodas exclusivas Colombia, planificador de bodas, eventos de lujo, coordinación de bodas, mejor wedding planner",
  alternates: {
    canonical: "https://thelane.co",
  },
};
export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedGallery />
      <Testimonials />
      <CallToAction />
    </>
  );
}
