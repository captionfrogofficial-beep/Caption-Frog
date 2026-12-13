export default function sitemap() { return ['', '/features'].map(path => ({ url: `https://captionfrog.com${path || '/'}` })); }
