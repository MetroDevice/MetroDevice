import Link from 'next/link';
import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'How to reach the MetroDevice editorial team, suggest a topic, or report a correction.';
export const metadata = pageMetadata({ title: 'Contact', description, path: '/contact/' });

export default function ContactPage() {
  return <StaticPage title="Contact" tag="Get in touch" description={description} path="/contact/">
    <p>We read every message and we especially welcome corrections, topic suggestions and questions about our guides.</p>
    <h2 className="article-h2">The best way to reach us</h2>
    <p>MetroDevice is published alongside <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon.com</a>. Please use the contact options provided on MeridianParagon.com to reach the team behind both sites, and mention “MetroDevice” plus the article title if your message is about a specific guide.</p>
    <h2 className="article-h2">Corrections</h2>
    <p>Technology moves fast and mistakes happen. If you spot an error — a wrong command, an outdated screenshot description, a broken link — tell us which article and what should change. Verified corrections are applied promptly and the article’s updated date is revised.</p>
    <h2 className="article-h2">Topic suggestions</h2>
    <p>Our roadmap covers artificial intelligence, programming, web development, cybersecurity, databases and systems. If there is a computer science topic you wish someone would explain properly and in depth, suggest it — reader demand is how we prioritise the queue.</p>
    <p>Before writing, you may find the answer in our <Link className="article-link" href="/archive/">article archive</Link> or via <Link className="article-link" href="/search/">search</Link>.</p>
  </StaticPage>;
}
