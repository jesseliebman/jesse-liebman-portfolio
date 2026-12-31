// Without this script the button opens the video at its own address. Nothing is asked of the video site until somebody presses it.
const start = document.querySelector(".clip a"), host = "https://www.youtube-nocookie.com";
let frame;
start.addEventListener("click", (e) => {
  e.preventDefault();
  const at = new URL(start.href).searchParams, from = parseInt(at.get("t"), 10);
  frame = document.createElement("iframe");
  frame.title = "One minute of my talk";
  frame.allow = "autoplay; encrypted-media; fullscreen";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  // The player stops by itself when the minute is over.
  frame.src = `${host}/embed/${at.get("v")}?start=${from}&end=${from + 71}&autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${location.origin}`;
  // The player says what it's doing once it has been asked to.
  frame.addEventListener("load", ({ target }) => target.contentWindow.postMessage('{"event":"listening","id":1}', host));
  start.replaceWith(frame);
  frame.focus();
});
// When the minute is over the button comes back, ready to play it again. The player's word for "over" is 0.
addEventListener("message", ({ origin, source, data }) => {
  if (origin !== host || !frame?.isConnected || source !== frame.contentWindow || typeof data !== "string") return;
  if (JSON.parse(data).info?.playerState !== 0) return;
  const focused = document.activeElement === frame;
  if (document.fullscreenElement) document.exitFullscreen();
  frame.replaceWith(start);
  if (focused) start.focus({ preventScroll: true });
});
