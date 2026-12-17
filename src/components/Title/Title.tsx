import './Title.css'
import { motion } from 'motion/react'

interface ITitleProps {
    title: string;
    /** heading level: 1 for a page title (default), 2 when used as a section inside a page */
    level?: 1 | 2;
}

export default function Title(props: ITitleProps) {
    const Heading = props.level === 2 ? 'h2' : 'h1';

    return (
        <motion.div 
            className='Title'
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="title-container">
                <div className="title-accent" aria-hidden="true"></div>
                <Heading className="title-text">{props.title}</Heading>
                <div className="title-underline" aria-hidden="true"></div>
            </div>
        </motion.div>
    )
}
