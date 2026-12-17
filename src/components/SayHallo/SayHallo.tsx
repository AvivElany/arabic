import './SayHallo.css'
import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'motion/react'

const MAIN_TEXT = 'אַהְלַן וַסַהְלַן';

export default function SayHallo(/*props: ISayHalloProps*/) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, amount: 0.3 });
    const [displayedText, setDisplayedText] = useState('');

    useEffect(() => {
        if (isInView) {
            // Reset animation when component comes into view
            setDisplayedText('');

            let index = 0;
            const timer = setInterval(() => {
                setDisplayedText(MAIN_TEXT.slice(0, index));
                index++;
                if (index > MAIN_TEXT.length) clearInterval(timer);
            }, 150); // מהירות הקלדה - 150ms בין כל אות

            return () => clearInterval(timer);
        }
    }, [isInView]);

    return (
        <motion.div 
            className='SayHallo'
            ref={ref}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1 }}
        >
            <img 
                src="/picture/symbol_black.jpg" 
                className="symbol"
                alt='סמל הפק"ל'
            />
            <h1 className='typing-animation'>
                {displayedText}
            </h1>
        </motion.div>
    )
}
