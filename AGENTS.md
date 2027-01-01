# StartWeb7 repository instructions

## Repository security and file protection

These instructions apply throughout this repository, including development tools,
verification folders and audit folders. Preserve all other project instructions.

- Never commit browser profiles or user-data directories, browser cookies, saved
  login databases, authentication snapshots, or sensitive browser session files.
- Create disposable browser profiles and testing output in system temporary
  directories outside Git repositories. Do not reuse personal or saved sessions.
  Preserve existing persistent browser workflows; flag their dependencies and
  obtain approval before migrating or changing them.
- Do not commit unnecessary generated screenshots, temporary testing logs, caches,
  temporary downloads, or other disposable testing artifacts. Retain approved
  reports, source snapshots and documentation; review uncertain files with the owner.
- Preserve legitimate website/application files, required development tools,
  images, icons, business data, translations, SEO/AEO content, configuration,
  sitemaps, forms, integrations and approved project reports.
- Respect existing .gitignore rules and pre-commit security hooks. Do not bypass
  or weaken them to stage suspicious files. Enable the repository's .githooks in
  each checkout where available; local hook activation does not follow a clone.
- Before every commit, inspect the complete staged file list, statuses and diff.
  Verify that only the explicitly approved changes are included and that required
  assets remain tracked. Run the staged-file protection check where available.
- Flag suspicious or sensitive files before committing. Report paths and exposure
  types only; never print or expose actual password, credential, token, cookie,
  private-key or session values in reports, logs or chat.
- Never rewrite Git history, force push, or change repository visibility without
  the owner's explicit approval.
- Never commit, push, deploy or publish without the owner's explicit approval.
  Approval for one action does not authorize a subsequent push or deployment.
- Never modify unrelated website content or application functionality.
- Do not delete local files or remove approved documentation/assets as incidental
  cleanup. Keep requested changes local and reviewable until approved.

## Mandatory photography production standards

These requirements apply to every photograph, blog, service page and website assignment, including recurring batches.

1. Read the specific article or page and identify what the photograph must communicate. Make the main subject and activity specific to that assignment.
2. Review the existing collection and compare candidates side by side. Vary the main subject, activity, perspective, composition, objects and visual story. Changing people, clothing or backgrounds does not create a different concept.
3. Position documents, devices and equipment toward the people using them. Use observational camera angles and let naturally obscured information stay obscured.
4. Verify all visible words, numbers, charts and professional identification. Use meaningful sample figures with checked calculations and fictional records. Reject nonsense, mislabeled graphs, blank active displays, unnecessary logos, watermarks and confidential information.
5. Match the work, attire, identification, equipment and setting to the profession. Use correctly spelled SECURITY identification and, when the subject is armed security, realistic safely holstered duty equipment. Clearly distinguish police where relevant. Match cleaning tools and protective equipment to the specific service. Use subject-specific financial and marketing activities. Real property listings use actual property photography only.
6. Check anatomy, hands, posture, activity and the physical setting. Avoid hands resting on faces or heads and repeated staged conversations. Represent White, Black, Asian, Middle Eastern and Mexican people naturally across the collection.
7. Open and visually inspect the actual candidate. Compare it with the relevant published and new images, reject failures, optimize the accepted photograph as WebP, write accurate alt text and inspect the image in the rendered page and archive at all required viewports.
8. Research authentic professional document formats before generating any image containing invoices, payroll statements, financial reports, marketing reports, real estate documents or similar materials. Use realistic document structure, appropriate fields, restrained professional typography, meaningful fictional information and checked calculations. Review the rendered document against the reference format and make sure it naturally faces the user of the document or screen.

## Mandatory photography standard for professional screens and charts

Apply this standard to every photograph on every blog and service page. Research authentic examples of the relevant professional software, report, or document before preparing a photograph. Use meaningful, realistic, topic-specific information on every visible screen, tablet, laptop, document, chart, and graph.

Where applicable, give charts a descriptive title, readable category labels, accurate values, labeled axes and units, a reporting period, and a legend explaining the colors. Check that totals reconcile, percentages use the correct denominator, and graphics encode the actual values. Use professional typography and layout. Omit decorative graphs, unlabeled charts, arbitrary lines, and placeholder dashboard components. Create a separate verified sample dashboard when needed and integrate it into the scene.

Position screens and documents toward the people using them. Inspect every generated photograph at full resolution before integrating it. Reject and correct any visible interface, chart, or document with unrealistic content, incorrect figures, or misleading presentation. All existing photography standards also apply.

## StartWeb7 blog categories and publishing

Read each article before assigning it to the most appropriate approved category in
`_blog-source/assignments.json`. The approved categories are Website Design,
SEO, AI Search & AEO, Digital Marketing, Lead Generation,
Google Business Profile, and Business Ownership. Ask the owner before adding
another category. Add the approved article card to `_blog-source/cards.html` with
its publication date, existing card markup, destination, description, and image.
Run `node tools/build-blog-categories.cjs` to rebuild the landing page, category
pages, numbered pagination, and sitemap. Keep every article accessible by its
existing URL. Keep the existing Blog heading and article card design.

Center a single article card or any incomplete final row as a group on
category and pagination pages. Keep the card dimensions and gaps used
in full rows, and verify the alignment at each responsive breakpoint.

Verify newest-first ordering with at most four articles on phones below 600px and
six articles on tablets, laptops, and desktops. Verify that each article appears once across
the applicable pagination sequence, Previous and Next work, category routes and
article links are present in the generated HTML, and the Back to Blog Categories
link appears on category pages only. Keep exactly 30 CSS px of rendered space
between the last card row and pagination, between pagination or the last card
row and the start of the existing black call-to-action section. Keep clear
space below its buttons before the footer. Check actual positions at phone, tablet, laptop, desktop, and large
monitor widths. Check page titles, descriptions, canonical URLs, and sitemap
entries after each build. Category tiles retain the approved chrome and blue
icon family. Preserve the current icons, spacing, and centered final card.

For future photography, use original, visually distinct scenes that vary the
subject, activity, setting, equipment, composition, and camera angle. Do not
reuse third-party examples or change only the people or background. Keep the
subject prominent and compose for the destination aspect ratio. Represent White,
Black, Middle Eastern, Mexican, and Asian people naturally throughout the
collection. Reject hands on faces, anatomical errors, staged gestures,
watermarks, logos, and unnecessary overlays. Use fictional records and realistic
written text in every visible document and screen. Verify invoice line items,
quantities, rates and totals, payroll dates and gross-to-net figures, and
reconciling financial statements and spreadsheet calculations. Charts must
convey accurate values with relevant labels, periods, axes, units, and legends.
Orient materials toward the user and inspect each candidate at full resolution
before implementation. Follow the other photography standards above.

## Permanent layout spacing and publication checks

Leave at least 30 CSS px of clear space between major content sections unless
an existing approved design intentionally joins them. Space headings,
subheadings, paragraphs, images, icons, navigation links, cards, and buttons
comfortably. Keep card and row gaps consistent. Give cards, forms, and dialogs
balanced interior padding. Keep the final content element and standalone buttons
clear of the next section and footer. Do not let unrelated elements touch.
Use readable type and natural content heights without oversizing containers
or creating unnecessary empty areas.

On every applicable blog page, measure exactly 30 CSS px of rendered clear
space from the last article card row to numbered pagination, from pagination
to the next existing button or section, or from the last article card row
directly to that button or section when there is no pagination. Measure the
gap from the bottom of the last category card to the next section and from
the bottom of any existing standalone contact button to the start of the
footer. When a full-width section follows, measure to its visible top edge.
Maintain balanced spacing on main Blog, category, pagination, and article
pages whenever new articles or routes are published.

Before requesting approval, visually inspect the rendered result and measure
element edges at phone, tablet, smaller laptop, desktop, and large-monitor
widths in all applicable languages. Check how margins, padding, container
dimensions, and breakpoints interact. Verify the intended spacing and
readability in screenshots and in the browser, and correct discrepancies
before presenting the work.

## StartWeb7 navigation and article resources

Use https://startweb7.com/ as the reference for navigation appearance and
behavior. Preserve the approved navigation during unrelated updates. After
each update, verify the first rendered navigation frame and click through
representative pages using both local file URLs and a local HTTP server.
Check desktop, laptop, tablet, reduced windows, and mobile widths.

For individual articles with Resources, use the shared .blog-sources styling.
Use descriptive, underlined link titles, preserve the original destinations,
and verify the centered heading, blue divider, and centered links without
bullets. Leave at least 15 CSS px between links and at least 30 CSS px of
clear space above and below the section.

## Professional activity and storefront photography

Check that the tools, equipment, posture, technique, and work surface match
actual professional practice. Show commercial equipment for commercial
cleaning. Inspect the whole frame, including furnishings, lighting, and
background objects. Legal books should vary naturally in size and placement.
For commercial scenes, use legible, correctly spelled business signs in
realistic positions. Verify names and surroundings for identifiable locations.
Use plausible fictional names for generic scenes. Reject blank storefronts.
Show people engaged in a natural activity that belongs in the setting.
Avoid posed onlookers in empty streets or parking lots. For residential
property, yard, and construction photos, use lawns or turf where suitable,
ordinary shrubs, shade trees, and fruit trees. Exclude cacti, agave, yucca,
and other spiky or prickly landscaping.
For operating businesses, show maintained exteriors, appropriately occupied
parking, and normal customer activity. Reserve vacant or deteriorated settings
for topics that specifically call for them.

## Informational articles
Check for repeated prose before implementation. Similar topics are acceptable.
Request rewrite approval immediately if substantial duplication requires a rewrite.
Preserve the approved title. Keep sales pitches and contact actions out of article
bodies and endings. Preserve navigation, footers, Resources and event actions.
Keep external links out of ordinary narrative in new copy. In numbered lists of
named offerings use each name followed by a hyphen and a verified clickable URL.
Preserve existing approved links. Keep new work in English until instructed otherwise.

On phones, align numbered offerings at one shared left edge, retaining the existing vertical gaps. Format each entry as number, name, hyphen and clickable website address. Shorten long visible URLs to their domains while preserving the complete href, readable font size and desktop layout. Avoid horizontal scrolling.

Bold only the offering name on every screen. Keep the number, separator and URL regular weight. Never center individual entries independently.

## Blog paragraph spacing
Preserve the supplied article's paragraph boundaries in individual HTML paragraphs.
Distinguish PDF line wraps and page breaks from true paragraph breaks. Keep
sentences within a paragraph together. Use the existing article paragraph spacing
and verify the rendered gaps on phones and larger screens. Do not use empty
paragraphs or repeated line breaks for spacing.


## Permanent loading and navigation protection — 2027-01-01

The owner approved this site's current implementation. Before any assignment, including routine publishing, preserve the following source and all equivalent inline sections. Do not replace, rewrite, restructure, refactor, optimize or override any of this behavior. If protected behavior must change, explain the specific change and obtain explicit owner permission for that functionality before editing it.

### StartWeb7 source

`shared-first-paint.css`, `universal-nav-fix.js`, `contact-layout.css`, `responsive-preview-corrections.css`, `requested-corrections.css`, `readable-heroes.css`, `hero-screen-fit.css`, `hero-screen-fit.js`, `homepage-hero-fit.css`, `site-hero-audit.css`, `site-hero-audit.js`, `startweb7-redesign.js`, `mobile-hero-buttons.js`, `mobile-title-fit.js`, `industry-hero-unified.css`, `industry-hero-unified.js`, `industry-hero-viewport.js`, `assets/translations/display.js`.

Use the existing data-sw7-static-header markup, embedded data-loading-source rules, contact controls, Back bar, sw7-responsive-header and sw7-clean-nav. Preserve the first-paint stylesheet order, compact drawer through 640px, horizontal row from 641px, wider 1400px grid and 1641px header. Preserve place, setOpen, refitOpenMenu, viewport bounds below the header, touch scrolling and focus handling. Keep the homepage intro, home-video-frame, industry frames and file-preview base resolution. Blog output from tools/build-blog-categories.cjs uses this same shell.

### Rules for every page and language

- Use this site's matching approved page template and its exact shared imports, ordering, header and initialization. This applies to articles, archives, categories, services, industries, locations, resources, landing pages, translations and new sections. Preserve relative paths and file preview behavior. Do not introduce per-page loading systems, parallel navigation, competing styles or late markup replacement.
- Preserve initial paint, transitions, font loading, logo and header geometry, dropdown position and sizing, hamburger and submenu behavior, hover, focus, opening and closing, media preloads, dimensions, poster and playback, hero layout, responsive breakpoints, viewport and scroll handling and content positioning. Prevent flashes, blank screens, delayed rendering, resizing, jumps and extra animations.
- Ordinary copy, metadata, dates, destinations, approved photographs and page additions remain editable. Add links within the existing structure without changing geometry or behavior. Preserve intrinsic dimensions and responsive media attributes. Never lock whole pages. Sitemap and SEO work must leave protected code intact.
- Before staging, compare protected files and inline head, header, styles, scripts and media attributes with the private local baseline at refs/local/rendering-20270101 and the inventory in .git/rendering-20270101. Review both existing and newly generated pages. On another clone use the release commit introducing this section as the reference. Use git show to recover only approved sections, preserving unrelated edits. Never publish the local records, push the private ref, silently update the baseline or bypass hooks. Keep AGENTS.md tracked and outside the published site.
