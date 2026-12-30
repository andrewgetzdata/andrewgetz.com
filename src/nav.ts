/** The page that lists every post. Posts under /content belong to it. */
export const postsPage = { href: '/stuff-i-made', label: 'stuff I made' };

/** Site pages, in menu order. */
export const navLinks = [
  { href: '/', label: 'what I do' },
  { href: '/who-i-am', label: 'who I am' },
  postsPage,
  { href: '/jobs-i-had', label: 'jobs I had' },
  { href: '/how-i-connect', label: 'how I connect' },
];
