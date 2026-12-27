'use client';

import { useMemo, useState } from 'react';
import { posts } from '@/content/posts';
import { PostCard } from './PostCard';

export function SearchClient() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter((post) =>
      [post.title, post.description, post.category, ...post.tags].join(' ').toLowerCase().includes(q));
  }, [query]);
  return <>
    <div className="search-page-box">
      <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
        placeholder="Search articles, topics and keywords…" aria-label="Search articles" autoFocus />
    </div>
    <p className="search-count">{results.length} {results.length === 1 ? 'article' : 'articles'} found</p>
    <div className="post-grid">{results.map((post) => <PostCard key={post.slug} post={post}/>)}</div>
    {results.length === 0 && <p className="search-empty">No article matches “{query}” yet. Try a broader term like “password”, “database” or “AI”.</p>}
  </>;
}
