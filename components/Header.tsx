'use client';

import Link from 'next/link';
import { useStored, writeStored } from '@/lib/storage';
import { useEffect, useState } from 'react';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dark = useStored('metrodevice-theme', 'light') === 'dark';
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  function toggleTheme() {
    writeStored('metrodevice-theme', dark ? 'light' : 'dark');
  }

  return <>
    <div className="announcement">Computer science, explained in depth. <b>Free tools at <a href="https://meridianparagon.com" target="_blank" rel="noopener">MeridianParagon.com ↗</a></b></div>
    <header className="topbar"><div className="wrap nav">
      <Link className="brand" href="/"><span className="brand-mark">MD</span> MetroDevice<span className="brand-dot">.</span></Link>
      <nav className={`navlinks ${menuOpen ? 'open' : ''}`}>
        <Link className="active" href="/">Home</Link><Link href="/#stories">Articles</Link><Link href="/#topics">Topics</Link><Link href="/archive/">Archive</Link><Link href="/about/">About</Link><a href="https://meridianparagon.com" target="_blank" rel="noopener">Free Tools ↗</a>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}>⌕</button>
        <button className="icon-btn" aria-label="Toggle theme" onClick={toggleTheme}>{dark ? '☀' : '☾'}</button>
        <Link className="subscribe-btn" href="/#newsletter">Subscribe ↗</Link>
        <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </div>
    </div></header>
    {searchOpen && <div className="search-overlay" onClick={() => setSearchOpen(false)}><div className="search-box" onClick={(event) => event.stopPropagation()}><div className="search-top"><span className="search-placeholder">Search articles, topics and ideas…</span><button className="icon-btn" onClick={() => setSearchOpen(false)}>×</button></div><p className="search-hint">Search every article by title, topic or keyword.</p><Link className="read-link" href="/search/" onClick={() => setSearchOpen(false)}>Open search ↗</Link></div></div>}
  </>;
}
