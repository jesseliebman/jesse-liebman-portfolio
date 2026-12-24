// Without this script every step shows, and each link opens that screen of the demo on its own page.
const $ = (id) => document.getElementById(id);
const steps = [...$("steps").children], start = $("start"), end = $("tour-end");
let at = 0;
const screen = () => steps[at].querySelector(".go a").href;
const show = (focus) => {
  steps.forEach((s, i) => { s.hidden = i !== at; });
  $("tour-count").textContent = `Step ${at + 1} of ${steps.length}`;
  $("tour-back").hidden = at === 0;
  $("tour-next").hidden = end.hidden = false;
  if (at === steps.length - 1) $("tour-next").hidden = true; else end.hidden = true;
  if (focus) { const h = steps[at].querySelector("h2"); h.tabIndex = -1; h.focus({ preventScroll: true }); }
};
// The demo lives at its own address, so nothing is asked of it until somebody presses a button.
// Every step puts the phone on its own screen, so nobody has to find the way there.
const open = () => {
  // A new frame each time, so the screen starts at its top. The demo remembers what was pressed.
  const frame = document.createElement("iframe");
  frame.title = "Family Quest demo";
  frame.allow = "autoplay";
  frame.referrerPolicy = "no-referrer";
  frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads");
  frame.src = screen();
  $("device").classList.add("on");
  $("device").replaceChildren(frame);
  return frame;
};
const go = (by) => { at += by; show(true); open(); };
$("tour-next").addEventListener("click", () => go(1));
$("tour-back").addEventListener("click", () => go(-1));
for (const a of [start, ...document.querySelectorAll(".go a")]) a.addEventListener("click", (e) => { e.preventDefault(); open().focus(); });
$("tour").classList.add("live");
$("tour-nav").hidden = false;
show(false);
