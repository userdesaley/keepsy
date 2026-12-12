// Counts visits to this website with Cloudflare Web Analytics: no cookies, nothing stored in the visitor's browser.
// The Keepsy app itself has no analytics. Visitors can read about this counter in privacy.html and he/privacy.html.
(function () {
  // The site token from Cloudflare (Web Analytics, Manage site). It is public, not a password. Empty: nothing is counted.
  var TOKEN = "913415e0adaa479fbeaa169f5580aca0";
  // Count the real website only, not previews on our own PC.
  if (!TOKEN || location.hostname !== "userdesaley.github.io") return;
  // A Paddle payment link has a transaction number in its address. The counter sends the address, so skip those visits.
  if (/[?&]_ptxn=/.test(location.search)) return;
  var s = document.createElement("script");
  s.type = "module";
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: TOKEN }));
  document.body.appendChild(s);
})();
