import Link from 'next/link';
import { BASE_PATH } from '@/content/site';

export function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-grid">
    <div><Link className="brand" href="/"><span className="brand-mark">MD</span> MetroDevice.</Link><p>In-depth, research-level guides on computer science and technology — AI, programming, the web, cybersecurity, databases and systems. Written for curious readers everywhere.</p><div className="socials"><a href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon.com — 400+ free tools ↗</a></div></div>
    <div><h4>Explore</h4><Link href="/#stories">Latest articles</Link><Link href="/#topics">Topics</Link><Link href="/archive/">Archive</Link><Link href="/search/">Search</Link><Link href="/about/">About</Link></div>
    <div><h4>Topics</h4><Link href="/topics/artificial-intelligence/">Artificial Intelligence</Link><Link href="/topics/programming/">Programming</Link><Link href="/topics/web-development/">Web Development</Link><Link href="/topics/cybersecurity/">Cybersecurity</Link><Link href="/topics/data-and-databases/">Data &amp; Databases</Link><Link href="/topics/systems-and-hardware/">Systems &amp; Hardware</Link></div>
    <div><h4>The details</h4><Link href="/contact/">Contact</Link><Link href="/privacy-policy/">Privacy policy</Link><Link href="/disclaimer/">Disclaimer</Link><Link href="/terms/">Terms of use</Link><a href={`${BASE_PATH}/rss.xml`}>RSS feed</a><a href="https://meridianparagon.com" target="_blank" rel="noopener">Free online tools ↗</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} MetroDevice. All rights reserved.</span><span>Part of the <a href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon</a> family of free tools.</span></div></div></footer>;
}
