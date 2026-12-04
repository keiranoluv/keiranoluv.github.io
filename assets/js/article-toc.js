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
    let currentLink;
    let frame;

    function revealCurrentLink() {
        if (!currentLink || !toc.open) return;
        const item = currentLink.getBoundingClientRect();
        const box = list.getBoundingClientRect();
        if (item.top < box.top) list.scrollTop += item.top - box.top;
        else if (item.bottom > box.bottom) list.scrollTop += item.bottom - box.bottom;
    }

    function update() {
        frame = 0;
        // Headings are in reading order. Find the last one past the reading line.
        const readingLine = sidebar.matches ? Math.min(64, window.innerHeight * 0.12) : toc.offsetHeight + 8;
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
        toc.open = sidebar.matches;
        scheduleUpdate();
    }

    setLayout();
    sidebar.addEventListener('change', setLayout);
    toc.addEventListener('toggle', () => {
        scheduleUpdate();
        revealCurrentLink();
    });
    document.addEventListener('click', event => {
        if (sidebar.matches || !toc.open) return;
        if (!toc.contains(event.target) || event.target.closest('.toc a[href^="#"]')) toc.open = false;
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !sidebar.matches && toc.open) {
            toc.open = false;
            toc.querySelector('summary').focus({ preventScroll: true });
        }
    });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    new ResizeObserver(scheduleUpdate).observe(document.querySelector('.post-content'));
})();
