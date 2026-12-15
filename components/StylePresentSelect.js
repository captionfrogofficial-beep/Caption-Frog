'use client';
import { STYLES, STYLE_GROUPS } from '../lib/styles';

// Every caption style, grouped by category, so word and timeline editors offer the same styles as the main Style tab.
const LABELS = Object.fromEntries(STYLE_GROUPS);
const GROUPS = (() => {
    const order = [...new Set([...STYLE_GROUPS.map(([id]) => id), ...STYLES.map(s => s.group)])];
    return order.map(id => [id, LABELS[id] || id, STYLES.filter(s => s.group === id)]).filter(([, , list]) => list.length);
})();

export default function StylePresetSelect({ onPick, label = 'Apply a caption style' }) {
    return (
        <label style={{ gridColumn: '1 / -1' }}>{label} <small>({STYLES.length} styles)</small>
            <select className="capin" value="" aria-label={label} onChange={e => { const s = STYLES.find(x => x.id === e.target.value); if (s) onPick(s); }}>
                <option value="">Choose a style…</option>
                {GROUPS.map(([id, name, list]) => <optgroup key={id} label={`${name} (${list.length})`}>{list.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</optgroup>)}
            </select>
        </label>
    );
}
