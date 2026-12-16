'use client';
import { useEffect, useState } from 'react';

// Mounts a long list in small batches: the first batch shows at once, the rest load as the person scrolls near the end.
// Returns [how many items to render, ref callback for an empty marker element placed right after the list].
export default function useProgressive(total, resetKey, step = 30, first = 24) {
  const [n, setN] = useState(first);
  const [marker, setMarker] = useState(null);
  useEffect(() => { setN(first); }, [resetKey, first]);
  useEffect(() => {
    if (!marker || n >= total) return undefined;
    if (typeof IntersectionObserver === 'undefined') { setN(total); return undefined; }
    // A fresh observer after every batch reports again, so loading continues while the marker is still near the viewport.
    const io = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) setN(v => Math.min(total, v + step)); }, { rootMargin: '600px 0px' });
    io.observe(marker);
    return () => io.disconnect();
  }, [marker, n, total, step]);
  return [Math.min(n, total), setMarker];
}
