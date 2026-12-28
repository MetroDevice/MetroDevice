import Link from 'next/link';
import { SearchClient } from '@/components/SearchClient';
import { pageMetadata } from '@/content/seo';

const description = 'Search every MetroDevice guide by title, topic or keyword.';
export const metadata = pageMetadata({ title: 'Search', description, path: '/search/' });

export default function SearchPage() {
  return <main className="article-page"><div className="wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Search</span></div>
    <header className="article-header"><span className="tag">Find a guide</span><h1>Search</h1><p>{description}</p></header>
    <SearchClient/>
    <p>Cannot find a tool here? Try the free online tools at <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon.com</a>.</p>
  </div></main>;
}
