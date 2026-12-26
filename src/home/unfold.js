// On a phone, supporting detail waits behind a button that names it. On a laptop, or without this script, it all shows.
document.addEventListener("click", ({ target }) => {
  const button = target.closest(".unfold");
  if (!button) return;
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  document.getElementById(button.getAttribute("aria-controls")).classList.toggle("open", open);
});
