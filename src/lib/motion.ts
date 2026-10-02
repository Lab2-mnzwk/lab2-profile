export const MOTION_STORAGE_KEY = "lab2-motion";

/** サイト側の「動きを止める」、または端末の「視差効果を減らす」。 */
export function isMotionStopped(): boolean {
  return (
    document.documentElement.dataset.motion === "off" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** 端末の設定と data-motion の、どちらかが変わったら callback を呼ぶ。 */
export function subscribeMotion(callback: () => void): () => void {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onChange = () => callback();
  media.addEventListener("change", onChange);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-motion"],
  });
  return () => {
    media.removeEventListener("change", onChange);
    observer.disconnect();
  };
}
