export default function sitemap() { return ['', '/features'].map(path => ({ url: `https://www.captionfrog.com${path || '/'}` })); }
