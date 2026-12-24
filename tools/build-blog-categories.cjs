/* Run from any directory with Node.js after updating _blog-source. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const load = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/^\uFEFF/, '');
const save = (file, content) => fs.writeFileSync(path.join(root, file), content);
const categories = JSON.parse(load('_blog-source/categories.json'));
const assignments = JSON.parse(load('_blog-source/assignments.json'));
const cardPattern = /<article\b[^>]*class="[^"]*\bblog-card\b[^"]*"[^>]*>[\s\S]*?<\/article>/g;
const cards = [...load('_blog-source/cards.html').matchAll(cardPattern)].map(([markup]) => {
  const href = markup.match(/href="([^"]+)"/)?.[1];
  const date = markup.match(/<time\b[^>]*\bdatetime="([^"]+)"/)?.[1];
  if (!href || !date || !fs.existsSync(path.join(root, href))) {
    throw new Error('Every archive card needs an existing article and publication date: ' + href);
  }
  return { href, date, markup };
});
const seen = new Set(cards.map(card => card.href));
if (cards.length !== seen.size || cards.length !== Object.keys(assignments).length ||
    cards.some(card => !categories.some(category => category.slug === assignments[card.href]))) {
  throw new Error('Each article must be present once and assigned to an existing category.');
}
cards.sort((first, second) => second.date.localeCompare(first.date));

const origin = 'https://startweb7.com/';
const desktopSize = 6;
const mobileSize = 4;
const start = '<!-- sw7-blog-category-content -->';
const end = '<!-- /sw7-blog-category-content -->';
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const categoryFile = (slug, page = 1) => 'blog-category-' + slug + (page === 1 ? '' : '-page-' + page) + '.html';
const desktopRoute = slug => page => categoryFile(slug, page);
const mobileRoute = slug => page => categoryFile(slug) + (page === 1 ? '' : '?blog-page=' + page);

let shell = load('blog.html');
if (!shell.includes(start)) {
  const firstCard = shell.indexOf(cards[0].markup);
  const gridStart = shell.lastIndexOf('<div class="sw7-feature-inner blog-posts"', firstCard);
  const gridEnd = shell.lastIndexOf('</article>') + '</article></div>'.length;
  if (gridStart < 0 || gridEnd <= gridStart) throw new Error('Blog archive shell changed.');
  shell = shell.slice(0, gridStart) + start + end + shell.slice(gridEnd);
  shell = shell.replace('<html ', '<html data-sw7-blog-categories ');
  shell = shell.replace('</head>', '<link rel="stylesheet" href="blog-categories.css"></head>');
}
function withContent(content) {
  return shell.slice(0, shell.indexOf(start)) + start + '\n' + content + '\n' + shell.slice(shell.indexOf(end));
}
function metadata(category, page) {
  const label = page > 1 ? ' · Page ' + page : '';
  const prefixes = ['Insights and Practical Resources', 'Insights and Resources', 'Practical Guides', 'Articles', 'Blog', 'Blog Guides', 'Business Blog'];
  const titles = prefixes.map(prefix => (category.metadataTitle || category.title) + ' ' + prefix + ' | StartWeb7' + label);
  const title = titles.find(value => value.length >= 50 && value.length <= 60);
  const nextPageDescriptions = [
    'Page ' + page + ' of StartWeb7’s ' + (category.metadataTitle || category.title).toLowerCase() + ' blog. Continue browsing practical articles, examples, and guidance for business owners and teams.',
    'Page ' + page + ' of StartWeb7’s ' + (category.metadataTitle || category.title).toLowerCase() + ' blog. Browse more articles with examples, clear explanations, and practical guidance for your business.',
    'Page ' + page + ' of StartWeb7’s ' + (category.metadataTitle || category.title).toLowerCase() + ' blog. Find more examples and practical advice for making informed decisions about your business.'
  ];
  const description = page === 1 ? category.description : nextPageDescriptions.find(value => value.length >= 140 && value.length <= 160);
  if (!title || !description || description.length < 140 || description.length > 160) {
    throw new Error('Metadata length is out of range for ' + category.title + ' page ' + page + ': ' + (description?.length ?? 'no valid candidate'));
  }
  return { title, description };
}
function decorate(page, category, number, posts) {
  const {title, description} = metadata(category, number);
  const url = origin + categoryFile(category.slug, number);
  const structured = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: title, description, url,
    mainEntity: { '@type': 'ItemList', itemListElement: posts.map((post, index) => ({
      '@type': 'ListItem', position: (number - 1) * desktopSize + index + 1, url: origin + post.href
    })) }
  });
  return page.replace(/<title>.*?<\/title>/s, '<title>' + escape(title) + '</title>')
    .replace(/<meta content="[^"]*" name="description"\/?\s*>/, '<meta name="description" content="' + escape(description) + '">')
    .replace(/<link href="[^"]*" rel="canonical"\/?\s*>/, '<link rel="canonical" href="' + url + '">')
    .replace(/<meta content="[^"]*" property="og:title"\/?\s*>/, '<meta property="og:title" content="' + escape(title) + '">')
    .replace(/<meta content="[^"]*" property="og:description"\/?\s*>/, '<meta property="og:description" content="' + escape(description) + '">')
    .replace(/<meta content="[^"]*" property="og:url"\/?\s*>/, '<meta property="og:url" content="' + url + '">')
    .replace(/(<script type="application\/ld\+json">)\{"@context": "https:\/\/schema\.org", "@type": "Blog"[\s\S]*?(<\/script>)/, '$1' + structured + '$2')
    .replace(/<meta content="[^"]*" name="twitter:title"\/?>/, '<meta content="' + escape(title) + '" name="twitter:title"/>')
    .replace(/<meta content="[^"]*" name="twitter:description"\/?>/, '<meta content="' + escape(description) + '" name="twitter:description"/>')
    .replace('</head>', '<script defer src="blog-category-pagination.js"></script></head>');
}
function pager(current, total, route) {
  if (total < 2) return '';
  const link = (page, label, rel = '') => '<a href="' + route(page) + '"' + rel + '>' + label + '</a>';
  const pages = Array.from({length: total}, (_, index) => {
    const page = index + 1;
    return page === current ? '<span aria-current="page">' + page + '</span>' : link(page, page);
  });
  if (current > 1) pages.unshift(link(current - 1, 'Previous', ' rel="prev"'));
  if (current < total) pages.push(link(current + 1, 'Next', ' rel="next"'));
  return '<nav class="sw7-category-pagination" aria-label="Blog pagination">' + pages.join('') + '</nav>';
}
const routes = [];
const pages = new Map();
for (const category of categories) {
  const posts = cards.filter(card => assignments[card.href] === category.slug);
  if (posts.length === 0) throw new Error('Empty category: ' + category.slug);
  const desktopCount = Math.ceil(posts.length / desktopSize);
  const mobileCount = Math.ceil(posts.length / mobileSize);
  for (let index = 0; index < desktopCount; index++) {
    const segment = posts.slice(index * desktopSize, (index + 1) * desktopSize);
    const number = index + 1;
    const file = categoryFile(category.slug, number);
    const firstMobile = Math.floor(index * desktopSize / mobileSize) + 1;
    const mobileNumbers = number === 1 ? Array.from({length: mobileCount}, (_, i) => i + 1) : [firstMobile];
    const templates = mobileNumbers.map(mobile => {
      const offset = (mobile - 1) * mobileSize;
      const mobileCards = posts.slice(offset, offset + mobileSize).map(post => post.markup).join('\n');
      return '<template data-page="' + mobile + '">' +
        '<div class="sw7-feature-inner blog-posts" data-sw7-preserved="">' + mobileCards + '</div>' +
        pager(mobile, mobileCount, mobileRoute(category.slug)) + '</template>';
    });
    const content = '<div class="sw7-category-back"><a href="blog.html">Back to Blog Categories</a>' +
      '<img src="assets/resources/' + category.icon + '" alt="" width="500" height="500" decoding="async">' +
      '<h2>' + escape(category.title) + '</h2></div>\n' +
      '<div class="sw7-feature-inner blog-posts" data-sw7-preserved="">\n' + segment.map(post => post.markup).join('\n') + '\n</div>\n' +
      pager(number, desktopCount, desktopRoute(category.slug)) +
      '<div class="blog-category-mobile-pages" hidden>' + templates.join('') + '</div>';
    pages.set(file, decorate(withContent(content), category, number, segment));
    routes.push(file);
  }
}
const landing = '<nav class="sw7-category-index" aria-label="Blog categories">\n' + categories.map(category =>
  '<article class="sw7-category-card">' +
  '<img src="assets/resources/' + category.icon + '" alt="" width="500" height="500" decoding="async">' +
  '<h2>' + escape(category.title) + '</h2><a class="sw7-category-button" href="' + categoryFile(category.slug) +
  '" aria-label="View Blogs: ' + escape(category.title) + '">View Blogs</a></article>'
).join('\n') + '\n</nav>';
pages.set('blog.html', withContent(landing));
for (const [file, html] of pages) save(file, html);
const previousSitemap = load('sitemap.xml');
const lastModified = new Map(
  [...previousSitemap.matchAll(/<loc>([^<]+)<\/loc>\s*(<lastmod>[^<]+<\/lastmod>)/g)]
    .map(([, url, date]) => [url, date])
);
const sitemap = previousSitemap.replace(/\s*<!--[ ]sw7-blog-categories[ ]-->[\s\S]*?<!--[ ]\/sw7-blog-categories[ ]-->/, '');
const entries = routes.map(file => '  <url><loc>' + origin + file + '</loc>' + (lastModified.get(origin + file) || '') + '</url>').join('\n');
save('sitemap.xml', sitemap.replace(/\s*<\/urlset>/, '\n  <!-- sw7-blog-categories -->\n' + entries + '\n  <!-- /sw7-blog-categories -->\n</urlset>'));
console.log('Built ' + routes.length + ' category pages for ' + cards.length + ' existing articles.');
