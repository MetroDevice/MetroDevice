// Set NEXT_PUBLIC_SITE_URL to the real address before building, e.g. https://example.com
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/+$/, '');
export const SITE_NAME = 'MetroDevice';
export const SITE_TITLE = 'MetroDevice — Computer Science and Technology, Explained';
export const SITE_DESCRIPTION = 'In-depth, research-level guides on computer science and technology: AI, programming, the web, cybersecurity, databases and systems — written for curious readers everywhere.';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path}`;
export const DEFAULT_IMAGE = absoluteUrl('/og-default.png');
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');

// All images are our own generated files in public/ (e.g. /images/my-cover.jpg).
export const imageUrl = (image: string) => absoluteUrl(image);
export const photo = (image: string) => `${BASE_PATH}${image}`;
export const TOOLS_SITE = 'https://meridianparagon.com';
