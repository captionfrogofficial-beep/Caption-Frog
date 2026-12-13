import CaptionFrogStudio from './CaptionFrogStudio';
const title = 'CaptionFrog – Free AI Video Caption & Subtitle Generator';
const description = 'Generate free AI captions for videos online. Edit animated subtitles in Hindi, English and Hinglish for Reels and Shorts. Export MP4 or SRT.';
export const metadata = { alternates: { canonical: '/' }, openGraph: { title, description, url: '/' }, twitter: { title, description } };
const schema = {
  '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': 'https://captionfrog.com/#website', name: 'CaptionFrog', alternateName: 'Caption Frog', url: 'https://captionfrog.com/' },
    { '@type': 'WebApplication', name: 'CaptionFrog', url: 'https://captionfrog.com/', applicationCategory: 'MultimediaApplication', operatingSystem: 'Web browser', description, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }
  ]
};
export default function Page() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><CaptionFrogStudio /></>;
}
