import './BrandMark.css'

interface IBrandMarkProps {
    /** edge length in px */
    size?: number;
    className?: string;
}

/** The site's neutral mark: the Arabic letter س (the first letter of سلام) on an amber tile */
export default function BrandMark({ size = 42, className = '' }: IBrandMarkProps) {
    return (
        <span
            className={`brand-mark ${className}`}
            style={{ width: size, height: size, fontSize: size * 0.58, borderRadius: size * 0.24 }}
            aria-hidden="true"
            lang="ar"
        >
            س
        </span>
    )
}
