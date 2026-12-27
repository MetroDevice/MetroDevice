import Link from 'next/link';
import { posts } from '@/content/posts';
import { pageMetadata } from '@/content/seo';
import { authors, authorPath } from '@/content/taxonomy';

const description = 'The MetroDevice editorial team: who researches and writes our computer science and technology guides.';
export const metadata = pageMetadata({ title: 'Authors', description, path: '/authors/' });

export default function AuthorsPage() {
  return <main className="article-page"><div className="wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Authors</span></div>
    <header className="article-header"><span className="tag">The team</span><h1>Authors</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      {authors.map((author) => <p key={author.slug}><Link className="article-link" href={authorPath(author.name)}>{author.name}</Link> — {posts.filter((post) => post.author === author.name).length} articles. Research-level guides on AI, programming, the web, cybersecurity, databases and systems, reviewed for accuracy before publication.</p>)}
    </div></div>
  </div></main>;
}
