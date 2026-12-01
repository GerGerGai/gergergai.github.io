// Replace with the verified public IMPACT URL before publishing both sites.
const IMPACT_URL = 'https://gergergai.github.io/IMPACT/';
const LOCAL_IMPACT_URL = 'http://127.0.0.1:8000/';
const root = document.documentElement;
const nav = document.getElementById('navigation');
const theme = document.getElementById('theme');
const links = Array.from(nav.querySelectorAll('a'));
const panels = Array.from(document.querySelectorAll('main > section'));
const main = document.getElementById('main');

/**
 * What it does: Applies the selected colour theme and saves the preference when possible.
 * Inputs: dark (boolean) — whether to enable dark mode.
 * Outputs: None (undefined). Updates the page, button and stored preference.
 */
function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.textContent = dark ? 'Light mode' : 'Dark mode';
    theme.setAttribute('aria-pressed', String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? '#121a29' : '#ffffff';
    try {
        localStorage.setItem('qg-portfolio-theme-v3', root.dataset.theme);
    } catch (error) {
        // The theme works even when browser storage is unavailable.
    }
}

/**
 * What it does: Reads the stored colour preference, defaulting to light mode.
 * Inputs: None.
 * Outputs: Boolean — true for dark mode, otherwise false.
 */
function getSavedTheme() {
    try {
        return localStorage.getItem('qg-portfolio-theme-v3') === 'dark';
    } catch (error) {
        return false;
    }
}

/**
 * What it does: Switches between the light and dark colour themes.
 * Inputs: None. The click event is ignored.
 * Outputs: None (undefined). Changes the active theme.
 */
function toggleTheme() {
    setTheme(root.dataset.theme !== 'dark');
}

/**
 * What it does: Displays one page panel and highlights its matching navigation tab.
 * Inputs: hash (string) — the requested section fragment; resetScroll (boolean) — whether to return to the top.
 * Outputs: None (undefined). Updates visibility, active navigation and horizontal tab position.
 */
function showPanel(hash, resetScroll = true) {
    let active = links[0];
    for (const link of links) {
        if (link.hash === hash) active = link;
    }
    for (const link of links) {
        if (link === active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    }
    for (const panel of panels) panel.hidden = '#' + panel.id !== active.hash;
    const navRect = nav.getBoundingClientRect();
    const tabRect = active.getBoundingClientRect();
    if (tabRect.left < navRect.left || tabRect.right > navRect.right) {
        nav.scrollLeft += tabRect.left - navRect.left - (nav.clientWidth - tabRect.width) / 2;
    }
    if (resetScroll) window.scrollTo(0, 0);
}

/**
 * What it does: Opens an internal page link without scrolling to a hidden section.
 * Inputs: event (MouseEvent) — a click on a page navigation or content link.
 * Outputs: None (undefined). Updates browser history, panel visibility and focus.
 */
function handlePageLink(event) {
    const link = event.currentTarget;
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    showPanel(link.hash);
    if (!nav.contains(link)) main.focus({ preventScroll: true });
}

/**
 * What it does: Restores the correct page when using browser history or changing the URL fragment.
 * Inputs: None. The browser event is not used.
 * Outputs: None (undefined). Displays the requested panel.
 */
function restorePanel() {
    if (location.hash === '#main') return;
    showPanel(location.hash);
}

/**
 * What it does: Connects the IMPACT link to a public URL or the local preview server.
 * Inputs: publicUrl (string) — the verified public address, or an empty string; pageLocation (Location) — current page location, defaulting to the browser location.
 * Outputs: Boolean — true if a valid link is configured; otherwise false.
 */
function setupImpactLink(publicUrl, pageLocation = location) {
    const local = pageLocation.protocol === 'file:' || ['127.0.0.1', 'localhost', '[::1]'].includes(pageLocation.hostname);
    const address = publicUrl || (local ? LOCAL_IMPACT_URL : '');
    if (!address) return false;
    try {
        const url = new URL(address);
        if (!['http:', 'https:'].includes(url.protocol)) return false;
        const link = document.getElementById('impact-link');
        const note = document.getElementById('impact-note');
        link.href = url.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.hidden = false;
        if (!publicUrl) note.textContent = 'Local preview · Requires the IMPACT server on port 8000.';
        else note.hidden = true;
        return true;
    } catch (error) {
        return false;
    }
}

/**
 * What it does: Moves to the selected research direction without changing the active tab.
 * Inputs: event (MouseEvent) — a click or keyboard activation of a research map link.
 * Outputs: None (undefined). Focuses and scrolls to the matching research direction.
 */
function exploreResearchDirection(event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(event.currentTarget.dataset.direction);
    if (!target) return;
    event.preventDefault();
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start', behavior: 'auto' });
}

/**
 * What it does: Initializes theme controls, page tabs, research map, IMPACT link and copyright year.
 * Inputs: None.
 * Outputs: None (undefined). Registers event handlers and prepares the interactive interface.
 */
function initializeWebsite() {
    root.classList.add('js');
    theme.hidden = false;
    setTheme(getSavedTheme());
    theme.addEventListener('click', toggleTheme);
    for (const link of document.querySelectorAll('a[href^="#"]')) {
        if (link.id === 'impact-link') continue;
        for (const tab of links) {
            if (link.hash === tab.hash) link.addEventListener('click', handlePageLink);
        }
    }
    for (const link of document.querySelectorAll('[data-direction]')) {
        link.addEventListener('click', exploreResearchDirection);
    }
    window.addEventListener('popstate', restorePanel);
    window.addEventListener('hashchange', restorePanel);
    setupImpactLink(IMPACT_URL);
    document.getElementById('year').textContent = new Date().getFullYear();
    showPanel(location.hash);
}

initializeWebsite();
