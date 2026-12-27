import HowLargeLanguageModelsWork from './posts/how-large-language-models-work.mdx';
import HowToLearnProgramming from './posts/how-to-learn-programming-in-2026.mdx';
import HowTheInternetWorks from './posts/how-the-internet-works.mdx';
import CreateStrongPasswords from './posts/create-strong-passwords-protect-accounts.mdx';
import SqlVsNosql from './posts/sql-vs-nosql-databases.mdx';
import OperatingSystemsMemory from './posts/how-operating-systems-manage-memory.mdx';
import GitGithubWorkflow from './posts/git-and-github-workflow-guide.mdx';
import HowSearchEnginesRank from './posts/how-search-engines-rank-pages.mdx';

export type Category =
  | 'Artificial Intelligence'
  | 'Programming'
  | 'Web Development'
  | 'Cybersecurity'
  | 'Data & Databases'
  | 'Systems & Hardware';

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  date: string;
  updated?: string;
  tags: string[];
  readTime: number;
  author: string;
  authorInitials: string;
  image: string;
  featured?: boolean;
  popular: number;
  Content: React.ComponentType;
};

const AUTHOR = 'MetroDevice Editorial';
const INITIALS = 'MD';

export const posts: Post[] = [
  {
    slug: 'how-large-language-models-work',
    tags: ['large language models', 'transformers', 'machine learning', 'ChatGPT'],
    title: 'How Large Language Models Work: Tokens, Transformers and Training Explained',
    description: 'What really happens inside ChatGPT-style AI: tokens, embeddings, attention, training, fine-tuning and why these models sometimes hallucinate.',
    category: 'Artificial Intelligence', date: '2026-12-27', readTime: 11, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-large-language-models-work.jpg', featured: true, popular: 100, Content: HowLargeLanguageModelsWork,
  },
  {
    slug: 'how-to-learn-programming-in-2026',
    tags: ['learn programming', 'coding roadmap', 'beginners', 'computer science'],
    title: 'How to Learn Programming in 2026: A Practical Roadmap From Zero to Your First Real Project',
    description: 'A realistic, step-by-step path to learning programming: what to learn first, which language to pick, how to practice and how to build projects that teach you.',
    category: 'Programming', date: '2026-12-27', readTime: 11, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-to-learn-programming-in-2026.jpg', popular: 96, Content: HowToLearnProgramming,
  },
  {
    slug: 'how-the-internet-works',
    tags: ['internet', 'DNS', 'TCP/IP', 'HTTP', 'how websites work'],
    title: 'How the Internet Actually Works: DNS, TCP/IP, HTTP and What Happens When You Open a Website',
    description: 'Follow a single web request from your keyboard to a server on another continent: DNS lookups, TCP handshakes, TLS, HTTP and rendering explained clearly.',
    category: 'Web Development', date: '2026-12-27', readTime: 11, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-the-internet-works.jpg', popular: 94, Content: HowTheInternetWorks,
  },
  {
    slug: 'create-strong-passwords-protect-accounts',
    tags: ['passwords', 'account security', 'two-factor authentication', 'password manager'],
    title: 'How to Create Strong Passwords and Protect Your Accounts in 2026',
    description: 'Passphrases, password managers, two-factor authentication and passkeys: a complete, practical system for keeping every account safe.',
    category: 'Cybersecurity', date: '2026-12-27', readTime: 10, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/create-strong-passwords-protect-accounts.jpg', popular: 92, Content: CreateStrongPasswords,
  },
  {
    slug: 'sql-vs-nosql-databases',
    tags: ['SQL', 'NoSQL', 'databases', 'PostgreSQL', 'MongoDB'],
    title: 'SQL vs NoSQL Databases: How to Choose the Right Database for Your Application',
    description: 'Relational tables or documents? ACID, scaling, schemas and real-world trade-offs explained so you can pick a database with confidence.',
    category: 'Data & Databases', date: '2026-12-27', readTime: 11, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/sql-vs-nosql-databases.jpg', popular: 88, Content: SqlVsNosql,
  },
  {
    slug: 'how-operating-systems-manage-memory',
    tags: ['operating systems', 'virtual memory', 'RAM', 'paging'],
    title: 'How Operating Systems Manage Memory: Virtual Memory, Paging and Why Your Computer Slows Down',
    description: 'Virtual address spaces, page tables, swapping and caches: the invisible machinery that lets dozens of programs share your RAM safely.',
    category: 'Systems & Hardware', date: '2026-12-27', readTime: 11, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-operating-systems-manage-memory.jpg', popular: 86, Content: OperatingSystemsMemory,
  },
  {
    slug: 'git-and-github-workflow-guide',
    tags: ['Git', 'GitHub', 'version control', 'pull requests'],
    title: 'Git and GitHub Workflow Guide: Branches, Commits, Pull Requests and Undoing Mistakes Safely',
    description: 'The everyday Git workflow professionals actually use, explained from first commit to pull request — including how to undo almost any mistake.',
    category: 'Programming', date: '2026-12-27', readTime: 11, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/git-and-github-workflow-guide.jpg', popular: 90, Content: GitGithubWorkflow,
  },
  {
    slug: 'how-search-engines-rank-pages',
    tags: ['SEO', 'search engines', 'Google ranking', 'indexing'],
    title: 'How Search Engines Rank Pages: Crawling, Indexing, Ranking Signals and What Actually Matters for SEO',
    description: 'From crawler to results page: how search engines discover, understand and rank content, and which SEO practices genuinely move the needle.',
    category: 'Web Development', date: '2026-12-27', readTime: 11, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-search-engines-rank-pages.jpg', popular: 89, Content: HowSearchEnginesRank,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(current: Post, limit = 3) {
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.popular - a.popular)
    .slice(0, limit);
}
