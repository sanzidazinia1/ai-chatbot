const SUGGESTIONS = ['Admission Information', 'Courses', 'Departments', 'Contact'];

export default function QuickReplies({ onSelect }) {
    return (
        <div className="quick-replies" aria-label="Quick reply suggestions">
            {SUGGESTIONS.map(s => (
                <button key={s} className="quick-pill" onClick={() => onSelect(s)} aria-label={`Quick reply: ${s}`}>
                    {s}
                </button>
            ))}
        </div>
    );
}
