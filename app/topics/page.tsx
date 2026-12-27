import Link from 'next/link';
import { posts } from '@/content/posts';
import { pageMetadata } from '@/content/seo';
import { topics, topicPath } from '@/content/taxonomy';

const description = 'Browse MetroDevice by topic: artificial intelligence, programming, web development, cybersecurity, databases, and systems & hardware.';
export const metadata = pageMetadata({ title: 'Topics', description, path: '/topics/' });

export default function TopicsPage() {
  return <main className="article-page"><div className="wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Topics</span></div>
    <header className="article-header"><span className="tag">Explore</span><h1>Topics</h1><p>{description}</p></header>
    <div className="topic-strip">{topics.map((topic) => <Link className="topic" href={topicPath(topic.name)} key={topic.slug}>{topic.name}<span>{String(posts.filter((post) => post.category === topic.name).length).padStart(2, '0')} ↗</span></Link>)}</div>
  </div></main>;
}
