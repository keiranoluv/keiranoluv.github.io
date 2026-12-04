(() => {
    const toc = document.querySelector('.post-single > details.toc');
    if (!toc) return;

    const list = toc.querySelector('.inner');
    const sections = Array.from(list.querySelectorAll('a[href^="#"]'), link => ({
        link,
        heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))
    })).filter(section => section.heading);
    if (!sections.length) return;

    const sidebar = window.matchMedia('(min-width: 64rem)');
    const header = toc.parentElement.querySelector('.post-header');
    const controls = document.getElementById('mobile-toc-controls')?.content;
    const sheet = controls?.querySelector('dialog');
    const inlineButton = controls?.querySelector('.toc-inline');
    const floatingButton = controls?.querySelector('.toc-float');
    const supportsSheet = typeof sheet?.showModal === 'function';
    let currentLink;
    let frame;

    function revealCurrentLink() {
        if (!currentLink || !(toc.open || sheet?.open)) return;
        const item = currentLink.getBoundingClientRect();
        const box = list.getBoundingClientRect();
        if (item.top < box.top) list.scrollTop += item.top - box.top;
        else if (item.bottom > box.bottom) list.scrollTop += item.bottom - box.bottom;
    }

    function update() {
        frame = 0;
        if (supportsSheet && !sidebar.matches) {
            floatingButton.hidden = header.getBoundingClientRect().bottom > 0;
        }
        // Headings are in reading order. Find the last one past the reading line.
        const readingLine = Math.min(64, window.innerHeight * 0.12);
        let start = 0;
        let end = sections.length;
        while (start < end) {
            const mid = Math.floor((start + end) / 2);
            if (sections[mid].heading.getBoundingClientRect().top <= readingLine) start = mid + 1;
            else end = mid;
        }
        const atBottom = window.scrollY > 0 &&
            window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        const nextLink = sections[atBottom ? sections.length - 1 : Math.max(0, start - 1)].link;
        if (nextLink === currentLink) return;
        currentLink?.removeAttribute('aria-current');
        currentLink = nextLink;
        currentLink.setAttribute('aria-current', 'location');
        revealCurrentLink();
    }

    function scheduleUpdate() {
        if (!frame) frame = requestAnimationFrame(update);
    }

    function setLayout() {
        if (supportsSheet) {
            const mobile = !sidebar.matches;
            if (sheet.open) sheet.close();
            // Move the existing links so scroll tracking, numbering and anchors stay in sync.
            (mobile ? sheet : toc).append(list);
            toc.hidden = mobile;
            inlineButton.hidden = !mobile;
            floatingButton.hidden = true;
        }
        toc.open = sidebar.matches;
        scheduleUpdate();
    }

    if (supportsSheet) {
        (header.querySelector('.post-meta') || header).append(inlineButton);
        document.body.append(floatingButton, sheet);
        function openSheet() {
            sheet.showModal();
            revealCurrentLink();
        }
        inlineButton.addEventListener('click', openSheet);
        floatingButton.addEventListener('click', openSheet);
        sheet.addEventListener('click', event => {
            if (event.target === sheet) sheet.close();
        });
        // Dismiss before PaperMod's anchor handler scrolls to and focuses the heading.
        list.addEventListener('click', event => {
            if (sheet.open && event.target.closest('a[href^="#"]')) sheet.close();
        }, true);
    }

    setLayout();
    sidebar.addEventListener('change', setLayout);
    toc.addEventListener('toggle', () => {
        scheduleUpdate();
        revealCurrentLink();
    });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    new ResizeObserver(scheduleUpdate).observe(document.querySelector('.post-content'));
})();
