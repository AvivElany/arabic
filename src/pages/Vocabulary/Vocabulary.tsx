import './Vocabulary.css'
import { vocabulary } from '../../data/vocabulary'
import WordTable from '../../components/WordTable/WordTable'
import SearchFilter from '../../components/SearchFilter/SearchFilter'
import { useMemo, useState } from 'react'
import Title from '../../components/Title/Title'
import { matchesSearch } from '../../utils/searchText'

type Filter = 'all' | 'essential' | string

const ALL = 'all'
const ESSENTIAL = 'essential'

// first-contact categories ("חיוני בשטח") come first, the rest keep their order
const categories = [...vocabulary.filter(c => c.essential), ...vocabulary.filter(c => !c.essential)]

const totalWords = vocabulary.reduce((sum, c) => sum + c.words.length, 0)

export default function Vocabulary() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState<Filter>(ALL);

    const searching = searchTerm.trim() !== '';

    const displayed = useMemo(() => {
        if (searching) {
            // search always runs over every category
            return categories
                .map(category => ({
                    ...category,
                    words: category.words.filter(word =>
                        [word.hebrew, word.taatik, word.arabic, word.english].some(t => matchesSearch(t, searchTerm))
                    ),
                }))
                .filter(category => category.words.length > 0);
        }
        if (filter === ESSENTIAL) return categories.filter(c => c.essential);
        if (filter !== ALL) return categories.filter(c => c.category === filter);
        return categories;
    }, [searching, searchTerm, filter]);

    const foundWords = displayed.reduce((sum, c) => sum + c.words.length, 0);

    const chips: { value: Filter; label: string }[] = [
        { value: ALL, label: 'הכל' },
        { value: ESSENTIAL, label: '★ חיוני בשטח' },
        ...categories.map(c => ({ value: c.category, label: c.category })),
    ];

    return (
        <div className='Vocabulary'>
            <div className="Vocabulary__intro">
                <Title title="אוצר מילים" />
                <p className="Vocabulary__lead">
                    {totalWords} מילים ב־{categories.length} קטגוריות. <strong>השורה המודגשת היא מה שאומרים בקול.</strong>
                </p>
            </div>

            {/* sticky toolbar: search stays reachable while scrolling the lists */}
            <div className="Vocabulary__toolbar">
                <SearchFilter
                    value={searchTerm}
                    onSearch={setSearchTerm}
                    label="חיפוש מילה בעברית, תעתיק, ערבית או אנגלית"
                    placeholder="חיפוש: עברית, תעתיק, ערבית או English"
                />

                {!searching && (
                    <div className="Vocabulary__chips" role="group" aria-label="סינון לפי קטגוריה">
                        {chips.map(chip => (
                            <button
                                key={chip.value}
                                type="button"
                                aria-pressed={filter === chip.value}
                                className={`Vocabulary__chip ${chip.value === ESSENTIAL ? 'Vocabulary__chip--essential' : ''}`}
                                onClick={() => setFilter(chip.value)}
                            >
                                {chip.label}
                            </button>
                        ))}
                    </div>
                )}

                <div className="Vocabulary__status" role="status" aria-live="polite">
                    {searching && (foundWords > 0
                        ? <>נמצאו <strong>{foundWords}</strong> מילים ב־{displayed.length} קטגוריות</>
                        : <>לא נמצאו מילים עבור "{searchTerm}"</>)}
                </div>
            </div>

            <div className="Vocabulary__content">
                {displayed.map(categoryData => (
                    <WordTable
                        key={categoryData.category}
                        category={categoryData.category}
                        words={categoryData.words}
                        essential={categoryData.essential}
                        highlight={searching ? searchTerm : ''}
                    />
                ))}

                {searching && displayed.length === 0 && (
                    <div className="Vocabulary__no-results">
                        <h2>לא נמצאו תוצאות</h2>
                        <p>נסו לחפש בלי ניקוד, במילה קצרה יותר, או בשפה אחרת.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
