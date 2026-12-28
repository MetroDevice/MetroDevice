import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { PostCard } from '@/components/PostCard';
import { posts } from '@/content/posts';
import { breadcrumbs, itemList, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = 'Every MetroDevice article in one place — in-depth guides on AI, programming, the web, cybersecurity, databases and systems.';
export const metadata = pageMetadata({ title: 'Archive', description, path: '/archive/' });

export default function ArchivePage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: 'Article archive', description, url: absoluteUrl('/archive/') },
    itemList(sorted.map((post) => `/posts/${post.slug}/`)),
    breadcrumbs([['Home', '/'], ['Archive', '/archive/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Archive</span></div>
    <header className="article-header"><span className="tag">All articles</span><h1>Archive</h1><p>{description}</p></header>
    <div className="post-grid">{sorted.map(({ Content: _, ...post }) => <PostCard key={post.slug} post={post}/>)}</div>
    <p>Every guide ends with free tools to try at <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon.com</a>.</p>
  </div></main>;
}
