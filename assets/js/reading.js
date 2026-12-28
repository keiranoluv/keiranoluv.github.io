(() => {
    const content = document.querySelector('.post-single > .post-content');
    const progress = document.querySelector('.reading-progress');
    if (!content || !progress) return;

    // PaperMod's default heading links are hidden until mouse hover.
    for (const link of content.querySelectorAll('a.anchor')) {
        link.hidden = false;
        link.removeAttribute('aria-hidden');
        link.setAttribute('aria-label', 'Link to ' + link.parentElement.textContent.slice(0, -1).trim());
    }

    function updateProgress() {
        const end = content.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
        progress.style.transform = 'scaleX(' + (end > 0 ? Math.min(1, Math.max(0, window.scrollY / end)) : 0) + ')';
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    new ResizeObserver(updateProgress).observe(content);
    updateProgress();
})();
