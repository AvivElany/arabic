import './Title.css'

interface ITitleProps {
    title: string;
    /** heading level: 1 for a page title (default), 2 when used as a section inside a page */
    level?: 1 | 2;
}

export default function Title(props: ITitleProps) {
    const Heading = props.level === 2 ? 'h2' : 'h1';

    return (
        <div className='Title'>
            <Heading className="title-text">{props.title}</Heading>
            <span className="title-underline" aria-hidden="true"></span>
        </div>
    )
}
