import { FaVolumeUp } from 'react-icons/fa'
import { useArabicSpeech } from '../../hooks/useArabicSpeech'
import './SpeakButton.css'

interface ISpeakButtonProps {
    /** the Arabic text to read */
    text: string
    /** what the text means, for the screen-reader label */
    label: string
    /** show the word "השמעה" next to the icon */
    withText?: boolean
    className?: string
}

/** Plays Arabic text aloud. Renders nothing on devices without an Arabic voice. */
export default function SpeakButton({ text, label, withText = false, className = '' }: ISpeakButtonProps) {
    const { supported, speak } = useArabicSpeech()
    if (!supported || !text) return null

    return (
        <button
            type="button"
            className={`speak-btn ${withText ? 'speak-btn--text' : ''} ${className}`}
            onClick={() => speak(text)}
            aria-label={withText ? undefined : `השמעה בערבית: ${label}`}
        >
            <FaVolumeUp aria-hidden="true" />
            {withText && <span>השמעה</span>}
        </button>
    )
}
