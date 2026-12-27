import HowLargeLanguageModelsWork from './posts/how-large-language-models-work.mdx';
import HowToLearnProgramming from './posts/how-to-learn-programming-in-2026.mdx';
import HowTheInternetWorks from './posts/how-the-internet-works.mdx';
import CreateStrongPasswords from './posts/create-strong-passwords-protect-accounts.mdx';
import SqlVsNosql from './posts/sql-vs-nosql-databases.mdx';
import OperatingSystemsMemory from './posts/how-operating-systems-manage-memory.mdx';
import GitGithubWorkflow from './posts/git-and-github-workflow-guide.mdx';
import HowSearchEnginesRank from './posts/how-search-engines-rank-pages.mdx';
import HowNeuralNetworksLearn from './posts/how-neural-networks-learn.mdx';
import PythonVsJavascript from './posts/python-vs-javascript-for-beginners.mdx';
import HowBrowsersRender from './posts/how-browsers-render-web-pages.mdx';
import HowEncryptionWorks from './posts/how-encryption-works.mdx';
import HowDatabaseIndexesWork from './posts/how-database-indexes-work.mdx';
import HowCpusExecute from './posts/how-cpus-execute-instructions.mdx';
import DataStructuresExplained from './posts/data-structures-explained.mdx';
import HowApisWork from './posts/how-apis-work.mdx';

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
  {
    slug: 'how-neural-networks-learn',
    tags: ['neural networks', 'deep learning', 'backpropagation', 'gradient descent'],
    title: 'How Neural Networks Learn: Neurons, Backpropagation and Gradient Descent Explained',
    description: 'How neural networks actually learn — neurons, activation functions, loss, gradient descent and backpropagation, with a worked example and training-loop code.',
    category: 'Artificial Intelligence', date: '2026-12-28', readTime: 15, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-neural-networks-learn.jpg', popular: 95, Content: HowNeuralNetworksLearn,
  },
  {
    slug: 'python-vs-javascript-for-beginners',
    tags: ['Python', 'JavaScript', 'learn programming', 'beginners'],
    title: 'Python vs JavaScript for Beginners: Which Language Should You Learn First in 2026?',
    description: 'An honest comparison of Python and JavaScript for beginners — syntax, use cases, careers and learning curve, with a decision framework and starter plans.',
    category: 'Programming', date: '2026-12-28', readTime: 12, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/python-vs-javascript-for-beginners.jpg', popular: 93, Content: PythonVsJavascript,
  },
  {
    slug: 'how-browsers-render-web-pages',
    tags: ['browsers', 'rendering pipeline', 'DOM', 'CSS', 'web performance'],
    title: 'How Browsers Render Web Pages: From HTML and CSS to Pixels on Your Screen',
    description: 'The browser rendering pipeline step by step — DOM, CSSOM, layout, paint and compositing — and why some animations stay smooth while others jank.',
    category: 'Web Development', date: '2026-12-28', readTime: 12, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-browsers-render-web-pages.jpg', popular: 91, Content: HowBrowsersRender,
  },
  {
    slug: 'how-encryption-works',
    tags: ['encryption', 'public-key cryptography', 'hashing', 'HTTPS'],
    title: 'How Encryption Works: Symmetric Keys, Public Keys, Hashing and Digital Signatures Explained',
    description: 'Symmetric encryption, public-key cryptography, hashing and digital signatures — how they combine in HTTPS and encrypted messaging, and their limits.',
    category: 'Cybersecurity', date: '2026-12-28', readTime: 13, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-encryption-works.jpg', popular: 90, Content: HowEncryptionWorks,
  },
  {
    slug: 'how-database-indexes-work',
    tags: ['databases', 'indexes', 'B-trees', 'SQL', 'query performance'],
    title: 'How Database Indexes Work: B-Trees, Query Speed and Why Indexes Sometimes Slow You Down',
    description: 'How B-tree indexes make queries thousands of times faster, how composite and covering indexes work, and why too many indexes slow down writes.',
    category: 'Data & Databases', date: '2026-12-28', readTime: 16, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-database-indexes-work.jpg', popular: 87, Content: HowDatabaseIndexesWork,
  },
  {
    slug: 'how-cpus-execute-instructions',
    tags: ['CPU', 'computer architecture', 'pipelining', 'cache'],
    title: 'How CPUs Execute Instructions: Fetch, Decode, Execute, Pipelines and Clock Speed Explained',
    description: 'The fetch-decode-execute cycle, pipelining, branch prediction and caches — and why clock speed alone no longer measures CPU performance.',
    category: 'Systems & Hardware', date: '2026-12-28', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-cpus-execute-instructions.jpg', popular: 85, Content: HowCpusExecute,
  },
  {
    slug: 'data-structures-explained',
    tags: ['data structures', 'algorithms', 'Big O', 'hash tables'],
    title: 'Data Structures Explained: Arrays, Linked Lists, Stacks, Queues, Hash Tables and Trees',
    description: 'Arrays, linked lists, stacks, queues, hash tables, trees and heaps — how each works, its Big O costs, and how to choose the right one.',
    category: 'Programming', date: '2026-12-28', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/data-structures-explained.jpg', popular: 89, Content: DataStructuresExplained,
  },
  {
    slug: 'how-apis-work',
    tags: ['APIs', 'REST', 'JSON', 'HTTP', 'authentication'],
    title: 'How APIs Work: Requests, Responses, REST, JSON and Authentication Explained for Beginners',
    description: 'APIs from the ground up: HTTP requests and responses, REST, JSON, status codes, authentication, rate limits and your first real API call.',
    category: 'Web Development', date: '2026-12-28', readTime: 13, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-apis-work.jpg', popular: 92, Content: HowApisWork,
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
