// Only the signed-in dashboard renders these tags. The hidden watcher never installs this observer.
export function observeRequests() {
  const bridge = window.AdminAlerts;
  if (!bridge?.viewed) return;
  const root = document.getElementById("root");
  const tracked = new Set();
  const timers = new Map();
  let target = new URLSearchParams(location.search).get("request");

  function clear(card) {
    clearTimeout(timers.get(card));
    timers.delete(card);
  }
  function visible(card) {
    if (!card.isConnected || document.hidden || root.querySelector(".apk-shade")) return false;
    const rect = card.getBoundingClientRect();
    const height = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 134);
    return height >= Math.min(64, rect.height * 0.5);
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const card = entry.target;
      clear(card);
      if (!entry.isIntersecting || !visible(card)) continue;
      timers.set(card, setTimeout(() => {
        timers.delete(card);
        if (visible(card)) bridge.viewed(card.dataset.alert);
      }, 400));
    }
  }, { rootMargin: "-134px 0px 0px", threshold: [0, 0.05, 0.1, 0.25, 0.5, 1] });

  function sync() {
    const paused = document.hidden || root.querySelector(".apk-shade");
    for (const card of tracked) {
      if (paused || !card.isConnected) {
        clear(card);
        observer.unobserve(card);
        tracked.delete(card);
      }
    }
    if (paused) return;
    for (const card of root.querySelectorAll(".desk-body article[data-alert]")) {
      if (target && card.dataset.alert === target) {
        target = null;
        window.scrollTo({ top: window.scrollY + card.getBoundingClientRect().top - 145, behavior: "instant" });
      }
      if (!tracked.has(card)) {
        observer.observe(card);
        tracked.add(card);
      }
    }
  }
  new MutationObserver(sync).observe(root, { childList: true, subtree: true });
  document.addEventListener("visibilitychange", sync);
  sync();
}
