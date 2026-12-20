export default function sitemap() { return ['', '/features', '/about'].map(path => ({ url: `https://www.captionfrog.com${path || '/'}` })); }
