import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'Terms for using MetroDevice: acceptable use, intellectual property, liability and changes to these terms.';
export const metadata = pageMetadata({ title: 'Terms of Use', description, path: '/terms/' });

export default function TermsPage() {
  return <StaticPage title="Terms of Use" tag="The rules" description={description} path="/terms/">
    <p><strong>Last updated: 27 December 2026.</strong> By using MetroDevice you agree to these terms. If you do not agree, please do not use the site.</p>
    <h2 className="article-h2">Using the site</h2>
    <p>You may read, bookmark and share links to our articles for personal and educational use. You agree not to misuse the site — including attempting to disrupt it, scrape it at abusive rates, or use its content to mislead others.</p>
    <h2 className="article-h2">Intellectual property</h2>
    <p>Articles, original images and site design are the property of MetroDevice unless stated otherwise. Short quotations with clear attribution and a link back are welcome. Republishing full articles, or using our images commercially, requires prior written permission. Code snippets in articles may be reused in your own projects.</p>
    <h2 className="article-h2">No warranty</h2>
    <p>The site is provided “as is”. We work hard on accuracy but make no warranty that content is complete, current or fit for a particular purpose. See the <a className="article-link" href="/disclaimer/">disclaimer</a>.</p>
    <h2 className="article-h2">Limitation of liability</h2>
    <p>To the fullest extent permitted by law, MetroDevice is not liable for losses arising from use of, or inability to use, the site or its content, including actions taken based on a guide. Keep backups and test changes safely.</p>
    <h2 className="article-h2">External services</h2>
    <p>Links to <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon.com</a> and other sites are provided for convenience; those services are governed by their own terms.</p>
    <h2 className="article-h2">Changes</h2>
    <p>We may update these terms as the site grows. The current version always lives on this page with its update date.</p>
  </StaticPage>;
}
