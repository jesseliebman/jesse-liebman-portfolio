// Without this script both numbers simply show. With it, you fix the report.
const report = document.getElementById("report");
const fix = document.getElementById("fix");
const result = document.getElementById("result");
const line = (cls, text) => { const p = document.createElement("p"); p.className = cls; p.textContent = text; return p; };
let fixed = false;
const show = () => {
  report.classList.toggle("fixed", fixed);
  fix.textContent = fixed ? "Show the 21 days again" : "See how I got it to 3 days";
  result.replaceChildren(line("big", fixed ? "3 days." : "21 days."), line("", fixed ? "One sheet. One formula." : "One square is one day of waiting."));
};
fix.hidden = false;
fix.addEventListener("click", () => { fixed = !fixed; show(); });
show();

// Firefox can leave a link you tab back to partly under the menu that stays on a phone. Bring all of it out, with room for its outline.
document.addEventListener("focusin", ({ target }) => {
  const bar = document.querySelector("header");
  if (bar.contains(target) || !target.matches(":focus-visible") || getComputedStyle(bar).position !== "sticky") return;
  const hidden = bar.getBoundingClientRect().bottom + 6 - target.getBoundingClientRect().top;
  if (hidden > 0) scrollBy({ top: -hidden, behavior: "instant" });
});
