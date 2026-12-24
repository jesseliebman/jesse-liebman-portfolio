// Without this script every step shows, and the button opens the demo on its own page.
const $ = (id) => document.getElementById(id);
const steps = [...$("steps").children], start = $("start"), end = $("tour-end");
let at = 0;
const show = (focus) => {
  steps.forEach((s, i) => { s.hidden = i !== at; });
  $("tour-count").textContent = `Step ${at + 1} of ${steps.length}`;
  $("tour-back").hidden = at === 0;
  $("tour-next").hidden = end.hidden = false;
  if (at === steps.length - 1) $("tour-next").hidden = true; else end.hidden = true;
  if (focus) { const h = steps[at].querySelector("h2"); h.tabIndex = -1; h.focus({ preventScroll: true }); }
};
$("tour-next").addEventListener("click", () => { at += 1; show(true); });
$("tour-back").addEventListener("click", () => { at -= 1; show(true); });
// The demo lives at its own address, so nothing is asked of it until somebody presses the button.
start.addEventListener("click", (e) => {
  e.preventDefault();
  const frame = document.createElement("iframe");
  frame.title = "Family Quest demo";
  frame.allow = "autoplay";
  frame.referrerPolicy = "no-referrer";
  frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads");
  frame.src = start.href;
  $("device").classList.add("on");
  $("device").replaceChildren(frame);
  frame.focus();
});
$("tour").classList.add("live");
$("tour-nav").hidden = false;
show(false);
