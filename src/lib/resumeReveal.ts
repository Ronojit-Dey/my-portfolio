// Shared by the server page (guard script) and the client overlay.
export const REVEAL_KEY = "resume_dossier_revealed";
export const REVEAL_ID = "resume-reveal";

/**
 * Runs while the HTML is still being parsed, before the first paint. If this browser session
 * has already seen the intro (or the visitor prefers reduced motion) the overlay is hidden
 * straight away, so a refresh never flashes it.
 */
export const REVEAL_GUARD_SCRIPT = `(function(){try{var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(r||sessionStorage.getItem("${REVEAL_KEY}")){var e=document.getElementById("${REVEAL_ID}");if(e)e.style.display="none";}}catch(_){}})();`;
