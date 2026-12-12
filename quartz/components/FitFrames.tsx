// @ts-ignore
import fitScript from "./scripts/fitframes.inline"
import { QuartzComponent, QuartzComponentConstructor } from "./types"

// An iframe marked data-fit grows to its page's full height, so an embedded app has no scrollbar of its own
const FitFrames: QuartzComponent = () => null

FitFrames.css = `iframe[data-fit] {
  display: block;
  width: 100%;
  max-width: none;
  aspect-ratio: auto;
  border: 0;
  border-radius: 0;
  margin: 1rem 0 2rem;
  overflow: hidden;
}`
FitFrames.afterDOMLoaded = fitScript

export default (() => FitFrames) satisfies QuartzComponentConstructor
