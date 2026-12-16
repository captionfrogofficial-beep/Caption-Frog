import CaptionFrogStudio from './CaptionFrogStudio';
const title = 'CaptionFrog – Free AI Video Caption & Subtitle Generator';
const description = 'Generate free AI captions for videos online. Edit animated subtitles in Hindi, English and Hinglish for Reels and Shorts. Export MP4 or SRT.';
export const metadata = { alternates: { canonical: '/' }, openGraph: { title, description, url: '/' }, twitter: { title, description } };
const schema = {
  '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': 'https://www.captionfrog.com/#organization', name: 'CaptionFrog', alternateName: 'Caption Frog', url: 'https://www.captionfrog.com/', logo: 'https://www.captionfrog.com/captionfrog-logo.png' },
    { '@type': 'WebSite', '@id': 'https://www.captionfrog.com/#website', name: 'CaptionFrog', alternateName: 'Caption Frog', url: 'https://www.captionfrog.com/', publisher: { '@id': 'https://www.captionfrog.com/#organization' } },
    { '@type': 'WebApplication', '@id': 'https://www.captionfrog.com/#application', publisher: { '@id': 'https://www.captionfrog.com/#organization' }, name: 'CaptionFrog', url: 'https://www.captionfrog.com/', applicationCategory: 'MultimediaApplication', operatingSystem: 'Web browser', description, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }
  ]
};
export default function Page() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><CaptionFrogStudio /></>;
}
