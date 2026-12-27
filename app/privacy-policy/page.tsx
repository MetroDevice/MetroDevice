import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';

const description = 'How MetroDevice handles data: what is collected, what is not, cookies, analytics, advertising and your choices.';
export const metadata = pageMetadata({ title: 'Privacy Policy', description, path: '/privacy-policy/' });

export default function PrivacyPage() {
  return <StaticPage title="Privacy Policy" tag="Your data" description={description} path="/privacy-policy/">
    <p><strong>Last updated: 27 December 2026.</strong> MetroDevice is a static website. We aim to collect as little personal data as possible while still understanding which articles help readers.</p>
    <h2 className="article-h2">What we collect</h2>
    <ul>
      <li><strong>Reading preferences:</strong> your theme choice and bookmarked articles are stored locally in your own browser (local storage). They never leave your device.</li>
      <li><strong>Analytics:</strong> if analytics is enabled, we receive aggregated, anonymised statistics such as page views, approximate country, device type and referring site. We do not use analytics to identify individual readers.</li>
      <li><strong>Server logs:</strong> our hosting provider may record standard technical logs (IP address, browser type, requested page, timestamp) for security and reliability.</li>
    </ul>
    <h2 className="article-h2">What we do not collect</h2>
    <p>We do not ask for your name, address or payment details to read articles. We do not sell personal data. We do not publish contact details of readers.</p>
    <h2 className="article-h2">Cookies</h2>
    <p>Essential storage keeps your theme and bookmarks working. Analytics or advertising partners, if enabled in future, may set their own cookies; where required, consent will be requested first and this policy updated before such services go live.</p>
    <h2 className="article-h2">Advertising</h2>
    <p>MetroDevice may display advertising (for example Google AdSense) to support free content. Ad providers may use cookies to show relevant ads and measure performance. You can control personalised advertising in your Google account settings and through your browser’s cookie controls.</p>
    <h2 className="article-h2">External links</h2>
    <p>Articles link to external sites, including our sister site <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon.com</a>. Those sites have their own privacy policies; we are not responsible for their practices.</p>
    <h2 className="article-h2">Your choices</h2>
    <p>You can clear local storage and cookies in your browser at any time, use private browsing, or block analytics scripts — articles remain fully readable. For privacy questions, reach us via the <a className="article-link" href="/contact/">contact page</a>.</p>
    <h2 className="article-h2">Changes</h2>
    <p>Material changes to this policy will be reflected here with a new “last updated” date.</p>
  </StaticPage>;
}
