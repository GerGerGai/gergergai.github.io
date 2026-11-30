# Qun (Jerry) Gai — Personal Website V5.2

A responsive academic portfolio built with plain HTML, CSS, and JavaScript. No dependencies, build process, external fonts, database, or server are required.

## Preview locally

1. Extract the archive into a new directory, separate from the IMPACT website.
2. Open `index.html` in a browser, keeping all seven source and asset files together.
3. Alternatively, open Terminal in the extracted directory and run `python3 -m http.server 8001`. Visit `http://127.0.0.1:8001/`.

The separately distributed standalone preview embeds the stylesheet, script, portrait, CV, and patient stratification report; it can be opened directly without extracting the archive.

## Navigation and content

Seven horizontal tabs: Home, Experience, Research Vision, Projects, Education, Leadership & Service, and Contact. On narrow screens, the tab strip scrolls horizontally. Each selected panel can scroll vertically when needed. The three-ellipse research map links to the corresponding direction within the Research Vision tab. If JavaScript is disabled, all panels are available as a traditional page.

The Projects page includes six selected projects and distinguishes personal contributions from collaborative work. Quantitative results are integrated into the descriptions rather than presented as separate large metrics. Project results are based on the resume and repository materials, not independently reproduced experiments. The patient stratification report is included as supplied; the website links to the PDF rather than the repository. The report discusses its own limitations. No publication status is claimed for BRIDGE. Confirm collaborator permission and data-sharing rights before promoting collaborative research publicly.

## IMPACT link

The local preview uses `http://127.0.0.1:8000/` when opened from a local file or a localhost server. Keep the independent IMPACT server running. For public hosting, replace the empty `IMPACT_URL` constant at the top of `script.js` with the verified public address. Until then, the hosted website shows a pending notice rather than an unusable localhost link. No changes were made to the separate IMPACT website.

## Source files and maintenance

- `index.html`: semantic page content, navigation, research map and project descriptions.
- `styles.css`: layout, typography, research map, responsive breakpoints and light/dark themes.
- `script.js`: navigation, browser history, theme controls, research direction links, and IMPACT configuration.
- `portrait.jpg`: the supplied outdoor portrait, unchanged.
- `Qun_Gai_CV.pdf`: the newly supplied resume, with the private phone number removed and contact links preserved.
- `Patient_Stratification.pdf`: supplied project report, available as a direct download.
- `README.md`: this guide.

All website content, documentation, and comments are in English. Every JavaScript function has a documentation comment containing `What it does`, `Inputs`, and `Outputs`.

To change the portrait, CV, or report, replace the corresponding file. The standalone HTML must be regenerated if those files or the source change.

## Publish

Upload the six website files (HTML, CSS, JavaScript, portrait, CV, and patient stratification report) to a static host such as GitHub Pages. For a GitHub user site, use `GerGerGai.github.io` and enable Pages from the root of the selected branch. Review existing repository contents before replacing files. Confirm the public IMPACT URL and collaborative project permissions before publishing. No hosting, repository, or DNS changes have been made.

## Validation

Chromium rendered the standalone HTML at ten viewport widths (320–1440 pixels), with all seven tabs checked at each width (70 checks). No horizontal document overflow or JavaScript errors were observed. Project headings, descriptions, contribution blocks, tags, and link rows aligned across both desktop columns at all tested two-column widths. The report download matched the supplied PDF byte for byte. Dark mode and Node.js syntax validation passed. Tests used HTML loaded into a blank document; local-server behaviour, external destinations and Safari/Firefox were not independently tested. The original report retains its repository URL; confirm repository access and public distribution permissions before publishing.
