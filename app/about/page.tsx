import Link from 'next/link';
import { StaticPage } from '@/components/StaticPage';
import { pageMetadata } from '@/content/seo';
import { topics, topicPath } from '@/content/taxonomy';

const description = 'MetroDevice is an independent publication of in-depth, research-level guides on computer science and technology, written for an international audience.';
export const metadata = pageMetadata({ title: 'About', description, path: '/about/' });

export default function AboutPage() {
  return <StaticPage title="About MetroDevice" tag="Who we are" description={description} path="/about/">
    <p>MetroDevice exists for one reason: most technology writing is either too shallow to be useful or too dense to enjoy. We publish long-form guides that treat readers as intelligent people — explaining not just <em>what</em> to click, but <em>how things actually work</em> underneath.</p>
    <h2 className="article-h2">What we cover</h2>
    <p>Every article on MetroDevice is about computer science or technology. Our six topic areas are:</p>
    <ul>{topics.map((topic) => <li key={topic.slug}><Link className="article-link" href={topicPath(topic.name)}>{topic.name}</Link> — {topic.description}</li>)}</ul>
    <h2 className="article-h2">How we write</h2>
    <p>Each guide is researched before it is written, structured with clear headings, comparison tables, worked examples and frequently asked questions, and reviewed for accuracy. We avoid thin, recycled content: if an article cannot teach you something concrete, we do not publish it. Articles are updated when the technology changes, and the update date is shown on the page.</p>
    <h2 className="article-h2">Free tools for readers</h2>
    <p>MetroDevice is part of the same family as <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon.com</a>, a library of around 400 free online tools — PDF utilities, image tools, text tools, generators and more. Every article ends with five related tools you can try immediately, free, in your browser.</p>
    <h2 className="article-h2">Editorial independence</h2>
    <p>Our recommendations are based on usefulness, not payment. Where an article mentions a product or service, we explain its real strengths and limits. See our <Link className="article-link" href="/disclaimer/">disclaimer</Link> for details.</p>
  </StaticPage>;
}
