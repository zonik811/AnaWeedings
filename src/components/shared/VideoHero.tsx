import styles from './VideoHero.module.css';

interface VideoHeroProps {
    title: string;
    subtitle?: string;
    description?: string;
}

export default function VideoHero({ title, subtitle, description }: VideoHeroProps) {
    return (
        <section className={styles.hero}>
            <video
                className={styles.videoBg}
                autoPlay
                loop
                muted
                playsInline
            >
                <source src="/bg.mp4" type="video/mp4" />
            </video>
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
                <h1 className={styles.title}>{title}</h1>
                <div className="gold-line"></div>
                {description && <p className={styles.description}>{description}</p>}
            </div>
        </section>
    );
}
