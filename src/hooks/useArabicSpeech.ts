import { useCallback, useSyncExternalStore } from 'react'

/*
 * Reading Arabic aloud with the browser's own speech engine (Web Speech API).
 * Works offline on iPhone (Safari) and on most Android phones (Chrome), as long as the
 * device has an Arabic voice. When it has none, `supported` stays false and the play
 * buttons are simply not shown, instead of playing Arabic text with a non-Arabic voice.
 */

let arabicVoice: SpeechSynthesisVoice | null = null
const listeners = new Set<() => void>()

function findArabicVoice() {
    const voices = window.speechSynthesis.getVoices()
    const found =
        voices.find(v => v.lang.toLowerCase().startsWith('ar') && v.localService) ??
        voices.find(v => v.lang.toLowerCase().startsWith('ar')) ??
        null
    if (found !== arabicVoice) {
        arabicVoice = found
        listeners.forEach(notify => notify())
    }
}

const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

if (hasSpeech) {
    findArabicVoice()
    // voices load asynchronously on Chrome / Android
    window.speechSynthesis.addEventListener?.('voiceschanged', findArabicVoice)
}

function subscribe(notify: () => void) {
    listeners.add(notify)
    return () => listeners.delete(notify)
}

const getSnapshot = () => arabicVoice !== null

export function useArabicSpeech() {
    const supported = useSyncExternalStore(subscribe, getSnapshot, () => false)

    const speak = useCallback((text: string) => {
        if (!hasSpeech || !arabicVoice) return
        const synth = window.speechSynthesis
        synth.cancel()
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.voice = arabicVoice
        utterance.lang = arabicVoice.lang
        utterance.rate = 0.8 // a little slower than normal, easier to repeat
        synth.speak(utterance)
    }, [])

    return { supported, speak }
}
