import './Summary.css'
import { motion } from 'motion/react'

interface ISummaryProps {
    summary: string;
}

export default function Summary(props: ISummaryProps) {

    return (
        <motion.div 
            className='Summary'
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
        >
            <div className="summary-container">
                <div className="summary-icon" aria-hidden="true">🎯</div>
                <p className="summary-text">{props.summary}</p>
            </div>
        </motion.div>
    )
}
