(() => {
  function hasPreviousPage() {
    if (window.navigation && typeof navigation.canGoBack === "boolean") {
      return navigation.canGoBack; // counts only pages from this site
    }
    try {
      return history.length > 1 &&
        new URL(document.referrer).origin === location.origin;
    } catch {
      return false; // opened directly
    }
  }

  // Capture phase: runs before page-transition.js can treat this as a normal link
  document.addEventListener("click", (e) => {
    const button = e.target.closest(".back-btn");
    if (!button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

    // No previous page: let the link open its href (the fallback) as usual
    if (!hasPreviousPage()) return;

    e.preventDefault();
    e.stopPropagation();
    history.back();
  }, true);

  // Lets the pressed style show on iOS Safari
  document.addEventListener("touchstart", () => {}, { passive: true });
})();