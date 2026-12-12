// Same-origin frames only: the height is read straight from the frame's document.
function fitFrame(frame: HTMLIFrameElement) {
  const doc = frame.contentDocument
  if (!doc?.body) return
  const size = () => {
    frame.style.height = doc.documentElement.scrollHeight + "px"
  }
  const watch = new ResizeObserver(size)
  watch.observe(doc.body)
  size()
  window.addCleanup(() => watch.disconnect())
}

document.addEventListener("nav", () => {
  for (const frame of document.querySelectorAll<HTMLIFrameElement>("iframe[data-fit]")) {
    const loaded = () => fitFrame(frame)
    const doc = frame.contentDocument
    if (doc?.readyState === "complete" && doc.URL !== "about:blank") loaded()
    frame.addEventListener("load", loaded)
    window.addCleanup(() => frame.removeEventListener("load", loaded))
  }
})
