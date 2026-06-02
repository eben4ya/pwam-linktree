/* =========================================================
   Checkpoint 06 — JavaScript interactivity
   Two ideas to teach here:
   1. Build the buttons from DATA instead of hard-coding them.
   2. React to user CLICKS (a little ripple animation).
   ========================================================= */

// 1. The data: a list of links. To add/change a button,
//    you only edit this array — not the HTML.
const myLinks = [
  { label: "Github", url: "https://github.com/eben4ya" },
  { label: "Blog", url: "#" },
  { label: "Portfolio", url: "#" },
  { label: "My Resume", url: "#", primary: true },
];

// Grab the empty container we left in index.html.
const linksContainer = document.getElementById("links");

// 2. Render: turn each data item into a real <a> button.
myLinks.forEach((item) => {
  const a = document.createElement("a");
  a.className = "link" + (item.primary ? " link--primary" : "");
  a.href = item.url;
  a.textContent = item.label;

  // 3. Click feedback: spawn a ripple where the user clicked.
  a.addEventListener("click", (event) => {
    createRipple(event, a);
  });

  linksContainer.appendChild(a);
});

// Creates a small circle that grows and fades out on click.
function createRipple(event, button) {
  const ripple = document.createElement("span");
  ripple.className = "ripple";

  // Position the ripple under the cursor, relative to the button.
  const rect = button.getBoundingClientRect();
  ripple.style.left = event.clientX - rect.left + "px";
  ripple.style.top = event.clientY - rect.top + "px";

  button.appendChild(ripple);

  // Clean up the element once the animation finishes.
  ripple.addEventListener("animationend", () => ripple.remove());
}
