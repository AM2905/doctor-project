const PAGE = import.meta.env.BASE_URL;
const TRIED = "tried-version"; // remembers the version, so the page never reloads in a loop

const findScript = (text) => text.match(/assets\/index-[\w-]+\.js/)?.[0];

// Browsers may keep an old copy of the page for some minutes after an update.
// This asks the server for the current page, and opens it if it is newer.
// Returns true when the page is about to reload.
export async function openNewVersion() {
  const running = findScript(document.documentElement.innerHTML);
  if (!running) return false; // while developing, there is no built file
  try {
    const response = await fetch(PAGE, { cache: "reload", signal: AbortSignal.timeout(4000) });
    const newest = response.ok && findScript(await response.text());
    if (!newest || newest === running || sessionStorage.getItem(TRIED) === newest) return false;
    sessionStorage.setItem(TRIED, newest);
    window.location.reload();
    return true;
  } catch {
    return false; // no connection: the copy that is already open still works
  }
}
