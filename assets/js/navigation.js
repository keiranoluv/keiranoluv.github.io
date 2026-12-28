(() => {
    const search = document.querySelector('.search-icon')?.closest('a');
    if (!search) return;
    search.setAttribute('aria-keyshortcuts', '/');
    search.title = 'Search (/)';
    document.addEventListener('keydown', event => {
        if (event.key !== '/' || event.defaultPrevented || event.repeat || event.isComposing ||
            event.altKey || event.ctrlKey || event.metaKey || event.target.isContentEditable ||
            event.target.closest('input, textarea, select, dialog, [role="textbox"]')) return;
        event.preventDefault();
        const input = document.getElementById('searchInput');
        if (input) input.focus();
        else search.click();
    });
})();
