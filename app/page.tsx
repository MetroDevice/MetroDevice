import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, photo, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from '@/content/site';
import { pageMetadata } from '@/content/seo';
import { topics, topicPath } from '@/content/taxonomy';
import { posts } from '@/content/posts';
import { StoryExplorer } from '@/components/StoryExplorer';
import { Newsletter } from '@/components/Newsletter';

const featured = posts.find((post) => post.featured)!;
const sideStories = posts.filter((post) => post.slug !== featured.slug).slice(0, 2);

export const metadata = pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: '/', absoluteTitle: true });

export default function HomePage() {
  return <main id="home">
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: SITE_NAME, url: absoluteUrl('/'), logo: absoluteUrl('/icons/icon-512.png'), sameAs: ['https://meridianparagon.com'] },
      { '@type': 'Blog', '@id': absoluteUrl('/#blog'), name: SITE_NAME, url: absoluteUrl('/'), description: SITE_DESCRIPTION, publisher: { '@id': absoluteUrl('/#organization') }, inLanguage: 'en' },
      { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE_NAME, url: absoluteUrl('/'), description: SITE_DESCRIPTION, publisher: { '@id': absoluteUrl('/#organization') }, inLanguage: 'en', potentialAction: { '@type': 'SearchAction', target: absoluteUrl('/search/?q={search_term_string}'), 'query-input': 'required name=search_term_string' } },
    ] }}/>
    <section className="wrap hero"><div><div className="eyebrow">Computer science &amp; technology · In depth</div><h1>Computing,<br/>explained <em>properly.</em></h1><p className="hero-copy">Research-level guides on artificial intelligence, programming, the web, cybersecurity, databases and systems — written clearly, without the fluff, for readers everywhere.</p><div className="hero-meta"><div className="avatar-stack"><span className="avatar">AI</span><span className="avatar">CS</span><span className="avatar">MD</span></div><small><strong>Made for the curious.</strong><br/>Long-form guides, published regularly.</small></div></div>
      <div className="hero-visual"><img src={photo(featured.image)} width={1200} height={860} fetchPriority="high" alt={featured.title}/><span className="hero-stamp">Featured guide</span><div className="hero-caption"><span>Featured · {featured.readTime} min read</span><h3>{featured.title}</h3><Link href={`/posts/${featured.slug}/`}>Read the feature ↗</Link></div><div className="floating-note"><strong>400+</strong>Free tools</div></div>
    </section>
    <div className="ticker"><div className="wrap ticker-inner"><span className="ticker-label">ON OUR RADAR</span><div className="ticker-topics"><span>Artificial Intelligence</span><span>Programming</span><span>Cybersecurity</span><span>Databases</span><span>Operating Systems</span><span>Web Development</span></div></div></div>
    <section className="wrap" id="stories"><div className="section-head"><div><div className="eyebrow">A considered collection</div><h2>Guides worth your time.</h2></div><p>Deep, practical and carefully researched.</p></div>
      <div className="feature-row"><article className="feature-card"><Link className="feature-image" href={`/posts/${featured.slug}/`}><img loading="lazy" width={900} height={600} src={photo(featured.image)} alt={featured.title}/></Link><div className="feature-content"><span className="tag">{featured.category} · Featured</span><h3><Link href={`/posts/${featured.slug}/`}>{featured.title}</Link></h3><p>{featured.description}</p><div className="byline"><span className="mini">{featured.authorInitials}</span><span>{featured.author} · {featured.readTime} min read</span></div></div></article>
        <div className="feature-side">{sideStories.map((post) => <article className="mini-feature" key={post.slug}><Link href={`/posts/${post.slug}/`}><img loading="lazy" width={112} height={112} src={photo(post.image)} alt={post.title}/></Link><div><span className="tag">{post.category}</span><h3><Link href={`/posts/${post.slug}/`}>{post.title}</Link></h3><small>{post.readTime} min read · {post.date}</small></div></article>)}</div>
      </div>
      <StoryExplorer/>
    </section>
    <section className="wrap split-section"><Newsletter/><div className="editor-card" id="about"><div><div className="eyebrow">A note from the editors</div><div className="editor-top" style={{marginTop:22}}><div className="editor-avatar">MD</div><div><strong className="editor-name">MetroDevice Editorial</strong><div className="editor-sub">Independent by nature. Curious by default.</div></div></div><h3>We believe hard topics deserve clear explanations.</h3><p>MetroDevice publishes long-form, research-level articles on computer science and technology, and every guide ends with free tools you can try right away at <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon.com</a>.</p></div><Link className="editor-link" href="/about/">A little more about us ↗</Link></div></section>
    <section className="wrap" id="topics"><div className="section-head"><div><div className="eyebrow">Find your next rabbit hole</div><h2>Explore by topic.</h2></div><p>Follow what makes you curious.</p></div><div className="topic-strip">{topics.map((topic) => <Link className="topic" href={topicPath(topic.name)} key={topic.slug}>{topic.name}<span>{String(posts.filter((post) => post.category === topic.name).length).padStart(2, '0')} ↗</span></Link>)}</div></section>
  </main>;
}
