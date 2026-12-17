import type { ReactNode } from 'react'

// Hebrew niqqud / cantillation, Arabic harakat / tatweel, and the geresh-like marks used in
// transliteration (ח' ע' ג') are ignored when matching, so "סלאם" finds "סַלַאם" and
// "مرحبا" finds "مَرْحَبا".
const IGNORED = /[֑-ׇً-ٰٟـ'׳`"״]/

function isIgnored(ch: string) {
    return IGNORED.test(ch)
}

/** Text reduced to what matters for search: no diacritics, lower-case */
export function normalizeForSearch(text: string): string {
    let out = ''
    for (const ch of text) if (!isIgnored(ch)) out += ch
    return out.toLowerCase().trim()
}

export function matchesSearch(text: string, query: string): boolean {
    const q = normalizeForSearch(query)
    return q === '' || normalizeForSearch(text).includes(q)
}

/** Wraps every match of `query` in <mark>, keeping the original diacritics in place */
export function highlightMatch(text: string, query: string): ReactNode {
    const q = normalizeForSearch(query)
    if (!q) return text

    // normalized string + map from each normalized char back to its index in `text`
    const chars = [...text]
    let norm = ''
    const map: number[] = []
    chars.forEach((ch, i) => {
        if (isIgnored(ch)) return
        norm += ch.toLowerCase()
        map.push(i)
    })

    const parts: ReactNode[] = []
    let cursor = 0
    let from = norm.indexOf(q)
    while (from !== -1) {
        const start = map[from]
        const endNorm = from + q.length - 1
        // extend the end over trailing diacritics so marks stay on their letter
        let end = map[endNorm] + 1
        while (end < chars.length && isIgnored(chars[end])) end++

        if (start > cursor) parts.push(chars.slice(cursor, start).join(''))
        parts.push(<mark key={start}>{chars.slice(start, end).join('')}</mark>)
        cursor = end
        from = norm.indexOf(q, from + q.length)
    }
    if (cursor < chars.length) parts.push(chars.slice(cursor).join(''))
    return parts
}
