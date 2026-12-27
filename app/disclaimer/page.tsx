import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'The limits of our guides: educational content, no professional advice, external links, and how recommendations are made.';
export const metadata = pageMetadata({ title: 'Disclaimer', description, path: '/disclaimer/' });

export default function DisclaimerPage() {
  return <StaticPage title="Disclaimer" tag="Please read" description={description} path="/disclaimer/">
    <p><strong>Last updated: 27 December 2026.</strong> The content on MetroDevice is published for general educational and informational purposes.</p>
    <h2 className="article-h2">Educational content, not professional advice</h2>
    <p>Our guides explain how technology works and how to use it. They are not a substitute for professional advice in security, legal, financial or other regulated matters. Before making important decisions — especially security changes on production systems — verify details against official documentation and, where appropriate, consult a qualified professional.</p>
    <h2 className="article-h2">Accuracy and updates</h2>
    <p>We research carefully and update articles when technology changes, but software evolves quickly and we cannot guarantee that every command, price, limit or interface described is current at the moment you read it. Always test changes in a safe environment and keep backups before modifying systems or data.</p>
    <h2 className="article-h2">External links and tools</h2>
    <p>Every article links to free tools on <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon.com</a>, our sister site, and occasionally to other external resources. We link because we believe they are useful; we do not control third-party sites and are not responsible for their content, availability or policies.</p>
    <h2 className="article-h2">Recommendations</h2>
    <p>Product and service mentions reflect editorial judgement about usefulness for the reader’s task, including honest limits. If a future article contains sponsored content or affiliate links, it will be clearly labelled as such.</p>
    <h2 className="article-h2">Trademarks</h2>
    <p>Product names, logos and trademarks mentioned belong to their respective owners. Mentioning them for explanation or comparison does not imply endorsement by those owners.</p>
  </StaticPage>;
}
