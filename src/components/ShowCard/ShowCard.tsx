import { useEffect, useRef } from 'react'
import { FaTimes } from 'react-icons/fa'
import SpeakButton from '../SpeakButton/SpeakButton'
import './ShowCard.css'

interface IShowCardProps {
    hebrew: string
    taatik: string
    arabic: string
    onClose: () => void
}

/*
 * "הראה לו": the sentence in large Arabic script over the whole screen,
 * so the phone can be turned towards the person when the pronunciation doesn't get through.
 * A native <dialog>: focus is trapped inside, Escape closes it, focus returns to the opening button.
 */
export default function ShowCard({ hebrew, taatik, arabic, onClose }: IShowCardProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return
        // no close() in a cleanup: removing the element already ends the modal state,
        // and close() would fire onClose again under React's double-run in development
        if (!dialog.open) dialog.showModal()
    }, [])

    // closing through the dialog itself returns focus to the button that opened it
    const close = () => dialogRef.current?.close()

    return (
        <dialog
            ref={dialogRef}
            className="show-card"
            aria-label={`הראה לו: ${hebrew}`}
            onClose={onClose}
            onClick={e => { if (e.target === e.currentTarget) close() }}
        >
            <div className="show-card__inner">
                <p className="show-card__arabic" lang="ar" dir="rtl">{arabic}</p>
                <p className="show-card__meta">
                    <span className="show-card__hebrew">{hebrew}</span>
                    <span className="show-card__taatik">{taatik}</span>
                </p>
                <div className="show-card__actions">
                    <SpeakButton text={arabic} label={hebrew} withText className="show-card__speak" />
                    <button type="button" className="show-card__close" onClick={close} autoFocus>
                        <FaTimes aria-hidden="true" />
                        <span>סגירה</span>
                    </button>
                </div>
            </div>
        </dialog>
    )
}
