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
