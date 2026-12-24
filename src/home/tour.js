// Without this script the page lists every step, and the button opens the demo at its own address.
const $ = (id) => document.getElementById(id);
const start = $("start"), demo = $("demo");
let steps = [], at = 0;
const show = (to) => {
  at = to;
  steps.forEach((s, i) => { s.hidden = i !== at; });
  $("tour-count").textContent = `Step ${at + 1} of ${steps.length}`;
  $("tour-back").hidden = at === 0;
  $("tour-next").hidden = at === steps.length - 1;
  $("tour-end").hidden = !$("tour-next").hidden;
  // Each step opens its own screen, so nobody has to find it. A new frame each time starts it at the top.
  // The demo remembers what was pressed, and the browser's Back button stays with this page.
  const frame = document.createElement("iframe");
  frame.title = "Family Quest demo";
  frame.allow = "autoplay";
  frame.referrerPolicy = "no-referrer";
  frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads");
  frame.src = `${start.href}#/${steps[at].dataset.go}`;
  $("screen").replaceChildren(frame);
  const h = steps[at].querySelector("h2");
  h.tabIndex = -1;
  h.focus({ preventScroll: true });
};
$("tour-next").addEventListener("click", () => show(at + 1));
$("tour-back").addEventListener("click", () => show(at - 1));
$("tour-close").addEventListener("click", () => demo.close());
// Closing takes the app away, so a song can't keep playing behind the page.
demo.addEventListener("close", () => $("screen").replaceChildren());
// The demo lives at its own address, so nothing is asked of it until somebody presses the button.
start.addEventListener("click", (e) => {
  e.preventDefault();
  $("steps").replaceChildren(...$("list").cloneNode(true).children);
  steps = [...$("steps").children];
  demo.showModal();
  show(0);
});
