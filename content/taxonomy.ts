import type { Category } from './posts';

export const topics: { name: Category; slug: string; description: string }[] = [
  { name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'How modern AI really works — language models, machine learning, neural networks, prompts, agents and the limits every user should understand.' },
  { name: 'Programming', slug: 'programming', description: 'Learn to code properly: languages, algorithms, data structures, Git, debugging, clean code and building real software step by step.' },
  { name: 'Web Development', slug: 'web-development', description: 'How the web works under the hood — browsers, DNS, HTTP, HTML, CSS, JavaScript, frameworks, performance and search engines.' },
  { name: 'Cybersecurity', slug: 'cybersecurity', description: 'Protect your accounts, devices and data: passwords, phishing, encryption, privacy and practical security habits that actually work.' },
  { name: 'Data & Databases', slug: 'data-and-databases', description: 'SQL, NoSQL, data modeling, indexing, caching and how applications store, query and scale information reliably.' },
  { name: 'Systems & Hardware', slug: 'systems-and-hardware', description: 'Operating systems, memory, CPUs, storage, networks and the hardware ideas that decide how fast your computer feels.' },
];

export const authors = [
  { name: 'MetroDevice Editorial', slug: 'metrodevice-editorial', initials: 'MD' },
];

export const topicPath = (name: string) => `/topics/${topics.find((topic) => topic.name === name)!.slug}/`;
export const authorPath = (name: string) => `/authors/${authors.find((author) => author.name === name)!.slug}/`;
