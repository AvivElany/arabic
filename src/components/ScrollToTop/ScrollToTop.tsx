import { useEffect, useState } from 'react';
import './ScrollToTop.css';

interface ScrollToTopButtonProps {
    showBelow?: number;
}

export default function ScrollToTopButton({ showBelow = 300 }: ScrollToTopButtonProps) {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => setShow(window.scrollY > showBelow);

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [showBelow]);

    const handleClick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (!show) {
        return null;
    }

    return (
        <button
            className="scroll-to-top-btn"
            onClick={handleClick}
            aria-label="חזרה לראש העמוד"
        >
            <span aria-hidden="true">↑</span>
        </button>
    );
}
