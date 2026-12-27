'use client';

import { FormEvent, useState } from 'react';

export function Newsletter() {
  const [message, setMessage] = useState('Join curious readers. Unsubscribe whenever.');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('Thanks for your interest! Connect a newsletter provider to collect subscriptions.');
  }
  return <section className="newsletter" id="newsletter"><div className="eyebrow">The MetroDevice dispatch</div><h2>Deep tech guides.<br/>Delivered thoughtfully.</h2><p>New research-level articles on AI, programming, security and systems — plus useful free tools from MeridianParagon. No noise, ever.</p><form className="email-form" onSubmit={submit}><input type="email" placeholder="Your email address" required aria-label="Your email address"/><button type="submit">I’m in ↗</button></form><div className="newsletter-msg" aria-live="polite">{message}</div></section>;
}
