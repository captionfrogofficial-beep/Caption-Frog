'use client';
import { useState, useEffect } from 'react';

// Colour picker + editable hex box with Copy / Paste, so colours from other apps can be dropped in.
export const normHex = v => {
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(v ?? '').trim());
    if (!m) return null;
    let h = m[1].toLowerCase();
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    return '#' + h;
};

export default function ColorField({ value, onChange, label = 'Colour' }) {
    const [text, setText] = useState(normHex(value) || String(value || ''));
    const [bad, setBad] = useState(false), [note, setNote] = useState('');
    useEffect(() => { setText(normHex(value) || String(value || '')); setBad(false); }, [value]);
    const flash = m => { setNote(m); setTimeout(() => setNote(''), 1400); };
    const commit = raw => {
        const h = normHex(raw);
        if (!h) { setBad(true); return false; }
        setBad(false); setText(h);
        if (h !== normHex(value)) onChange(h);
        return true;
    };
    const copy = async () => {
        const h = normHex(value) || text;
        try { await navigator.clipboard.writeText(h); flash('Copied'); }
        catch { flash('Press Ctrl+C in the hex box'); }
    };
    const paste = async () => {
        try { const ok = commit(await navigator.clipboard.readText()); flash(ok ? 'Pasted' : 'Not a hex colour'); }
        catch { flash('Paste into the hex box'); }
    };
    return (
        <span className="cf-color-field" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', minWidth: 0 }}>
            <input type="color" value={normHex(value) || '#ffffff'} onChange={e => onChange(e.target.value)} aria-label={label} />
            <input type="text" className="capin" inputMode="text" autoComplete="off" spellCheck={false} maxLength={9}
                style={{ width: 86, minWidth: 0, ...(bad ? { borderColor: '#e5484d' } : {}) }}
                value={text} placeholder="#RRGGBB" aria-label={`${label} hex code`} aria-invalid={bad}
                onChange={e => { setText(e.target.value); setBad(false); if (normHex(e.target.value) && /^#?([0-9a-f]{6})$/i.test(e.target.value.trim())) commit(e.target.value); }}
                onPaste={e => { const t = e.clipboardData?.getData('text'); if (t) { e.preventDefault(); const ok = commit(t); flash(ok ? 'Pasted' : 'Not a hex colour'); } }}
                onBlur={() => { if (!commit(text)) { setText(normHex(value) || ''); setBad(false); } }}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); commit(text); } }} />
            <button type="button" className="btn ghost sm" onClick={copy} aria-label={`Copy ${label} hex code`}>Copy</button>
            <button type="button" className="btn ghost sm" onClick={paste} aria-label={`Paste ${label} hex code`}>Paste</button>
            {(note || bad) && <small role="status">{note || 'Use a hex code like #FF9900'}</small>}
        </span>
    );
}
